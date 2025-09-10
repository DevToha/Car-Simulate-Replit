import { useRef, useState, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { useKeyboardControls } from "@react-three/drei";
import * as THREE from "three";
import { Controls } from "../types/controls";
import { checkCollision } from "../utils/collision";
import { useAudio } from "../lib/stores/useAudio";
import { useGame } from "../lib/stores/useGame";
import { getObstacleData } from "./Obstacles";
import { getCheckpointData } from "./Checkpoints";

// Get obstacle and checkpoint data for collision detection
const obstacleData = getObstacleData();
const checkpointData = getCheckpointData();

export default function Car() {
  const carRef = useRef<THREE.Mesh>(null!);
  const { camera } = useThree();
  const [subscribe, get] = useKeyboardControls<Controls>();
  const { updateEngineSound, playHit, playSuccess, setEngineSound, stopEngineSound } = useAudio();
  const { collectCheckpoint, collectedCheckpoints } = useGame();
  
  // Car state
  const [position, setPosition] = useState({ x: 0, y: 0.5, z: 0 });
  const [rotation, setRotation] = useState(0);
  const [velocity, setVelocity] = useState({ x: 0, z: 0 });
  const [speed, setSpeed] = useState(0);
  const [steeringAngle, setSteeringAngle] = useState(0);
  const [lastCollisionTime, setLastCollisionTime] = useState(0);

  // Realistic car physics constants
  const maxAcceleration = 0.025;
  const maxSpeed = 0.4;
  const maxReverseSpeed = 0.15;
  const friction = 0.92;
  const brakingFriction = 0.85;
  const maxSteeringAngle = Math.PI / 4; // 45 degrees
  const steeringSpeed = 0.05;
  const steeringReturn = 0.08; // How quickly steering returns to center
  const wheelbase = 2.5; // Distance between front and rear axles

  // Initialize audio system
  useEffect(() => {
    const engineAudio = new Audio('/sounds/background.mp3');
    engineAudio.loop = true;
    engineAudio.volume = 0.1;
    setEngineSound(engineAudio);

    // Cleanup on component unmount
    return () => {
      stopEngineSound();
    };
  }, [setEngineSound, stopEngineSound]);

  useFrame((state, delta) => {
    const controls = get();
    let newVelocity = { ...velocity };
    let newRotation = rotation;
    let newPosition = { ...position };
    let newSpeed = speed;
    let newSteeringAngle = steeringAngle;

    // Realistic car steering input - only steer when moving
    if (controls.left && Math.abs(newSpeed) > 0.01) {
      newSteeringAngle = Math.min(newSteeringAngle + steeringSpeed, maxSteeringAngle);
    } else if (controls.right && Math.abs(newSpeed) > 0.01) {
      newSteeringAngle = Math.max(newSteeringAngle - steeringSpeed, -maxSteeringAngle);
    } else {
      // Return steering to center when no input
      if (Math.abs(newSteeringAngle) < steeringReturn) {
        newSteeringAngle = 0;
      } else {
        newSteeringAngle *= (1 - steeringReturn);
      }
    }

    // Acceleration and braking
    if (controls.forward) {
      newSpeed = Math.min(newSpeed + maxAcceleration, maxSpeed);
    } else if (controls.backward) {
      if (newSpeed > 0.05) {
        // Braking when moving forward
        newSpeed = Math.max(newSpeed * brakingFriction, 0);
      } else {
        // Reverse when stopped or moving slowly
        newSpeed = Math.max(newSpeed - maxAcceleration * 0.7, -maxReverseSpeed);
      }
    } else {
      // Coast with friction
      if (Math.abs(newSpeed) < 0.001) {
        newSpeed = 0;
      } else {
        newSpeed *= friction;
      }
    }

    // Calculate turning based on speed and steering angle (bicycle model)
    if (Math.abs(newSpeed) > 0.001 && Math.abs(newSteeringAngle) > 0.001) {
      const turnRadius = wheelbase / Math.tan(Math.abs(newSteeringAngle));
      const angularVelocity = newSpeed / turnRadius;
      const turnDirection = newSteeringAngle > 0 ? 1 : -1;
      newRotation += angularVelocity * turnDirection;
    }

    // Update velocity based on speed and direction
    newVelocity.x = Math.sin(newRotation) * newSpeed;
    newVelocity.z = Math.cos(newRotation) * newSpeed;

    // Calculate new position
    const proposedPosition = {
      x: newPosition.x + newVelocity.x,
      y: newPosition.y,
      z: newPosition.z + newVelocity.z
    };

    // Check boundary collisions (20x20 area)
    if (proposedPosition.x > 20 || proposedPosition.x < -20 ||
        proposedPosition.z > 20 || proposedPosition.z < -20) {
      // Bounce off boundaries
      if (proposedPosition.x > 20 || proposedPosition.x < -20) {
        newVelocity.x *= -0.5;
      }
      if (proposedPosition.z > 20 || proposedPosition.z < -20) {
        newVelocity.z *= -0.5;
      }
    } else {
      // Check obstacle collisions using new obstacle data
      let hasCollision = false;
      
      for (const obstacle of obstacleData) {
        if (checkCollision(
          { x: proposedPosition.x, z: proposedPosition.z, width: 2, height: 1.2 },
          { 
            x: obstacle.position[0], 
            z: obstacle.position[2], 
            width: obstacle.size[0], 
            height: obstacle.size[2] 
          }
        )) {
          hasCollision = true;
          break;
        }
      }

      if (hasCollision) {
        // Play collision sound with debouncing (max once every 500ms)
        const currentTime = Date.now();
        if (currentTime - lastCollisionTime > 500) {
          playHit();
          setLastCollisionTime(currentTime);
        }
        
        // Stop the car and reverse slightly
        newVelocity.x *= -0.3;
        newVelocity.z *= -0.3;
        newSpeed *= 0.5; // Reduce speed on collision
      } else {
        newPosition = proposedPosition;
      }
    }

    // Check checkpoint collisions
    for (const checkpoint of checkpointData) {
      if (!collectedCheckpoints.has(checkpoint.id)) {
        if (checkCollision(
          { x: newPosition.x, z: newPosition.z, width: 2, height: 1.2 },
          { 
            x: checkpoint.position[0], 
            z: checkpoint.position[2], 
            width: checkpoint.size[0], 
            height: checkpoint.size[2] 
          }
        )) {
          collectCheckpoint(checkpoint.id);
          playSuccess();
        }
      }
    }

    // Update engine sound based on current speed and acceleration
    const isAccelerating = controls.forward;
    updateEngineSound(newSpeed, isAccelerating);

    // Update state
    setPosition(newPosition);
    setRotation(newRotation);
    setVelocity(newVelocity);
    setSpeed(newSpeed);
    setSteeringAngle(newSteeringAngle);

    // Update car mesh
    if (carRef.current) {
      carRef.current.position.set(newPosition.x, newPosition.y, newPosition.z);
      carRef.current.rotation.y = newRotation;
    }

    // Update camera to follow car with smooth interpolation
    const idealCameraPosition = new THREE.Vector3(
      newPosition.x - Math.sin(newRotation) * 12,
      8,
      newPosition.z - Math.cos(newRotation) * 12
    );

    const lookAtPosition = new THREE.Vector3(
      newPosition.x,
      newPosition.y,
      newPosition.z
    );

    // Smoothly interpolate camera position
    camera.position.lerp(idealCameraPosition, 0.05);
    camera.lookAt(lookAtPosition);
  });

  return (
    <mesh ref={carRef} position={[position.x, position.y, position.z]} castShadow>
      {/* Car body */}
      <boxGeometry args={[2, 1, 4]} />
      <meshLambertMaterial color="#ff4444" />
      
      {/* Car roof */}
      <mesh position={[0, 0.7, -0.5]} castShadow>
        <boxGeometry args={[1.6, 0.8, 2]} />
        <meshLambertMaterial color="#cc2222" />
      </mesh>
      
      {/* Wheels */}
      <mesh position={[-1.2, -0.5, 1.5]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.3, 8]} />
        <meshLambertMaterial color="#222222" />
      </mesh>
      <mesh position={[1.2, -0.5, 1.5]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.3, 8]} />
        <meshLambertMaterial color="#222222" />
      </mesh>
      <mesh position={[-1.2, -0.5, -1.5]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.3, 8]} />
        <meshLambertMaterial color="#222222" />
      </mesh>
      <mesh position={[1.2, -0.5, -1.5]} castShadow>
        <cylinderGeometry args={[0.3, 0.3, 0.3, 8]} />
        <meshLambertMaterial color="#222222" />
      </mesh>
    </mesh>
  );
}
