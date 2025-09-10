import { useTexture } from "@react-three/drei";
import * as THREE from "three";

export default function Environment() {
  // Load asphalt texture for the ground
  const asphaltTexture = useTexture("/textures/asphalt.png");
  
  // Configure texture repeat
  asphaltTexture.wrapS = asphaltTexture.wrapT = THREE.RepeatWrapping;
  asphaltTexture.repeat.set(10, 10);

  return (
    <>
      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[50, 50]} />
        <meshLambertMaterial map={asphaltTexture} />
      </mesh>
      
      {/* Boundary walls */}
      {/* North wall */}
      <mesh position={[0, 2, -25]} castShadow>
        <boxGeometry args={[50, 4, 1]} />
        <meshLambertMaterial color="#666666" />
      </mesh>
      
      {/* South wall */}
      <mesh position={[0, 2, 25]} castShadow>
        <boxGeometry args={[50, 4, 1]} />
        <meshLambertMaterial color="#666666" />
      </mesh>
      
      {/* West wall */}
      <mesh position={[-25, 2, 0]} castShadow>
        <boxGeometry args={[1, 4, 50]} />
        <meshLambertMaterial color="#666666" />
      </mesh>
      
      {/* East wall */}
      <mesh position={[25, 2, 0]} castShadow>
        <boxGeometry args={[1, 4, 50]} />
        <meshLambertMaterial color="#666666" />
      </mesh>
    </>
  );
}
