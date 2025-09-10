import { Canvas } from "@react-three/fiber";
import { KeyboardControls } from "@react-three/drei";
import { useState, useEffect } from "react";
import Car from "./Car";
import Environment from "./Environment";
import Obstacles from "./Obstacles";
import Checkpoints from "./Checkpoints";
import GameUI from "./GameUI";
import { useAudio } from "../lib/stores/useAudio";
import { useGame } from "../lib/stores/useGame";
import * as THREE from "three";

// Define control keys for the car
enum Controls {
  forward = 'forward',
  backward = 'backward',
  left = 'left',
  right = 'right',
}

const keyMap = [
  { name: Controls.forward, keys: ['ArrowUp', 'KeyW'] },
  { name: Controls.backward, keys: ['ArrowDown', 'KeyS'] },
  { name: Controls.left, keys: ['ArrowLeft', 'KeyA'] },
  { name: Controls.right, keys: ['ArrowRight', 'KeyD'] },
];

// WebGL fallback component
function WebGLFallback() {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      fontFamily: 'Inter, sans-serif',
      textAlign: 'center'
    }}>
      <div style={{ maxWidth: '500px', padding: '40px' }}>
        <h1 style={{ fontSize: '32px', marginBottom: '20px' }}>🚗 Car Driving Simulator</h1>
        <div style={{ fontSize: '18px', lineHeight: '1.6', marginBottom: '30px' }}>
          <p>This 3D car simulator requires WebGL support to run properly.</p>
          <p>Your browser or environment doesn't currently support WebGL.</p>
        </div>
        
        <div style={{ 
          background: 'rgba(255,255,255,0.1)', 
          padding: '20px', 
          borderRadius: '10px',
          marginBottom: '20px'
        }}>
          <h3 style={{ margin: '0 0 15px 0' }}>Features Include:</h3>
          <ul style={{ textAlign: 'left', margin: 0, paddingLeft: '20px' }}>
            <li>3D car with realistic physics</li>
            <li>WASD/Arrow key controls</li>
            <li>Collision detection with obstacles</li>
            <li>Dynamic camera following</li>
            <li>Textured environment</li>
          </ul>
        </div>
        
        <div style={{ fontSize: '14px', color: '#cccccc' }}>
          <p>To enjoy the full experience:</p>
          <p>• Try using a different browser (Chrome, Firefox, Edge)</p>
          <p>• Enable hardware acceleration in your browser settings</p>
          <p>• Update your graphics drivers</p>
        </div>
      </div>
    </div>
  );
}

export default function CarSimulator() {
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);
  const [renderError, setRenderError] = useState<string | null>(null);
  const { setHitSound, setSuccessSound } = useAudio();
  const { collectedCheckpoints } = useGame();

  useEffect(() => {
    // Initialize audio system
    const hitAudio = new Audio('/sounds/hit.mp3');
    const successAudio = new Audio('/sounds/success.mp3');
    
    hitAudio.volume = 0.3;
    successAudio.volume = 0.4;
    
    setHitSound(hitAudio);
    setSuccessSound(successAudio);

    // Check WebGL support
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      console.log('WebGL context check:', gl ? 'supported' : 'not supported');
      setWebglSupported(!!gl);
    } catch (error) {
      console.error('WebGL check failed:', error);
      setWebglSupported(false);
    }
  }, [setHitSound, setSuccessSound]);

  const handleCanvasError = (error: any) => {
    console.error('Canvas rendering error:', error);
    setRenderError(error.message || 'Unknown rendering error');
    setWebglSupported(false);
  };

  // Show loading while checking WebGL
  if (webglSupported === null) {
    return (
      <div style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#1a1a1a',
        color: 'white',
        fontFamily: 'Inter, sans-serif'
      }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '24px', marginBottom: '10px' }}>🚗</div>
          <div>Loading Car Simulator...</div>
          <div style={{ fontSize: '14px', color: '#888', marginTop: '10px' }}>
            Checking 3D rendering support...
          </div>
        </div>
      </div>
    );
  }

  // Show fallback if WebGL is not supported or there was a render error
  if (!webglSupported || renderError) {
    return <WebGLFallback />;
  }

  // Render the full 3D simulator
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative' }}>
      <KeyboardControls map={keyMap}>
        <Canvas
          shadows
          camera={{
            position: [0, 8, 12],
            fov: 60,
            near: 0.1,
            far: 1000
          }}
          gl={{
            antialias: true,
            powerPreference: "high-performance",
            alpha: false,
            preserveDrawingBuffer: false
          }}
          onCreated={(state) => {
            console.log('Canvas created successfully - WebGL context initialized');
          }}
          onError={handleCanvasError}
        >
          {/* Background color */}
          <color attach="background" args={["#87CEEB"]} />
          
          {/* Lighting */}
          <ambientLight intensity={0.4} />
          <directionalLight 
            position={[10, 10, 5]} 
            intensity={1.5}
            castShadow
            shadow-mapSize={[2048, 2048]}
            shadow-camera-near={0.1}
            shadow-camera-far={50}
            shadow-camera-left={-25}
            shadow-camera-right={25}
            shadow-camera-top={25}
            shadow-camera-bottom={-25}
          />
          
          {/* Game components */}
          <Environment />
          <Obstacles />
          <Checkpoints collectedCheckpoints={collectedCheckpoints} />
          <Car />
        </Canvas>
        
        <GameUI />
      </KeyboardControls>
    </div>
  );
}

export { Controls };
