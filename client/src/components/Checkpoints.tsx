import { useMemo } from "react";
import * as THREE from "three";

// Define checkpoint data structure
export interface CheckpointData {
  id: number;
  position: [number, number, number];
  size: [number, number, number]; // width, height, depth for collision detection
  color: string;
  collected: boolean;
}

// Export checkpoint data for collision detection and game state
export const getCheckpointData = (): CheckpointData[] => [
  { id: 1, position: [7, 1.5, -12], size: [2, 3, 0.5], color: "#00FF00", collected: false },
  { id: 2, position: [-6, 1.5, 8], size: [2, 3, 0.5], color: "#00FF00", collected: false },
  { id: 3, position: [12, 1.5, 15], size: [2, 3, 0.5], color: "#00FF00", collected: false },
  { id: 4, position: [-18, 1.5, -5], size: [2, 3, 0.5], color: "#00FF00", collected: false },
  { id: 5, position: [4, 1.5, 18], size: [2, 3, 0.5], color: "#00FF00", collected: false },
];

interface CheckpointsProps {
  collectedCheckpoints: Set<number>;
}

export default function Checkpoints({ collectedCheckpoints }: CheckpointsProps) {
  const checkpoints = useMemo(() => getCheckpointData(), []);

  return (
    <>
      {checkpoints.map((checkpoint) => {
        const isCollected = collectedCheckpoints.has(checkpoint.id);
        
        return (
          <group key={checkpoint.id} position={checkpoint.position}>
            {/* Checkpoint ring */}
            <mesh castShadow>
              <torusGeometry args={[1.2, 0.15, 8, 16]} />
              <meshLambertMaterial 
                color={isCollected ? "#666666" : checkpoint.color}
                transparent
                opacity={isCollected ? 0.3 : 0.8}
              />
            </mesh>
            
            {/* Inner glow effect for active checkpoints */}
            {!isCollected && (
              <mesh>
                <torusGeometry args={[1.2, 0.08, 8, 16]} />
                <meshLambertMaterial 
                  color="#FFFF00" 
                  transparent 
                  opacity={0.6}
                />
              </mesh>
            )}
            
            {/* Vertical posts */}
            <mesh position={[-1.5, 0, 0]} castShadow>
              <cylinderGeometry args={[0.1, 0.1, 3, 8]} />
              <meshLambertMaterial color="#333333" />
            </mesh>
            <mesh position={[1.5, 0, 0]} castShadow>
              <cylinderGeometry args={[0.1, 0.1, 3, 8]} />
              <meshLambertMaterial color="#333333" />
            </mesh>
            
            {/* Checkpoint number */}
            <mesh position={[0, 2.5, 0]} rotation={[0, 0, 0]}>
              <boxGeometry args={[0.8, 0.8, 0.1]} />
              <meshLambertMaterial 
                color={isCollected ? "#444444" : "#FFFFFF"}
                transparent
                opacity={isCollected ? 0.5 : 1}
              />
            </mesh>
          </group>
        );
      })}
    </>
  );
}