import { useMemo } from "react";
import * as THREE from "three";

// Define different obstacle types
type ObstacleType = 'cube' | 'cylinder' | 'ramp' | 'tall' | 'wide' | 'thin';

interface Obstacle {
  position: [number, number, number];
  color: string;
  type: ObstacleType;
  size: [number, number, number]; // width, height, depth for collision detection
  renderProps?: any; // Additional props for rendering specific shapes
}

// Export obstacle data for collision detection
export const getObstacleData = () => [
  // Cubes of various sizes
  { position: [5, 1, 5], color: "#8B4513", type: 'cube' as ObstacleType, size: [2, 2, 2] },
  { position: [-8, 1.5, 3], color: "#FF6347", type: 'tall' as ObstacleType, size: [1.5, 3, 1.5] },
  { position: [0, 0.5, -8], color: "#32CD32", type: 'wide' as ObstacleType, size: [4, 1, 2] },
  
  // Cylinders
  { position: [10, 1.25, -5], color: "#FF1493", type: 'cylinder' as ObstacleType, size: [2, 2.5, 2], renderProps: { radius: 1, height: 2.5, segments: 12 } },
  { position: [-12, 0.75, -10], color: "#4169E1", type: 'cylinder' as ObstacleType, size: [1.5, 1.5, 1.5], renderProps: { radius: 0.75, height: 1.5, segments: 8 } },
  
  // Ramps
  { position: [8, 0.5, 12], color: "#FFD700", type: 'ramp' as ObstacleType, size: [3, 1, 2] },
  { position: [-5, 0.5, 15], color: "#FF4500", type: 'ramp' as ObstacleType, size: [2, 1, 3] },
  
  // Thin obstacles (posts/pillars)
  { position: [15, 2, 8], color: "#9370DB", type: 'thin' as ObstacleType, size: [0.5, 4, 0.5] },
  { position: [-15, 2, 5], color: "#20B2AA", type: 'thin' as ObstacleType, size: [0.5, 4, 0.5] },
  
  // Additional varied shapes
  { position: [3, 2, -15], color: "#DDA0DD", type: 'tall' as ObstacleType, size: [1, 4, 1] },
  { position: [-3, 0.5, -5], color: "#F0E68C", type: 'wide' as ObstacleType, size: [5, 1, 1.5] },
  { position: [18, 1.5, -2], color: "#CD853F", type: 'cylinder' as ObstacleType, size: [2.5, 3, 2.5], renderProps: { radius: 1.25, height: 3, segments: 16 } },
];

export default function Obstacles() {
  // Use the shared obstacle data
  const obstacles = useMemo(() => getObstacleData() as Obstacle[], []);

  // Function to render different obstacle types
  const renderObstacle = (obstacle: Obstacle, index: number) => {
    const { position, color, type, size, renderProps } = obstacle;
    
    switch (type) {
      case 'cylinder':
        return (
          <mesh key={index} position={position} castShadow>
            <cylinderGeometry 
              args={[
                renderProps.radius, 
                renderProps.radius, 
                renderProps.height, 
                renderProps.segments
              ]} 
            />
            <meshLambertMaterial color={color} />
          </mesh>
        );
        
      case 'ramp':
        return (
          <group key={index} position={position}>
            <mesh castShadow rotation={[0, 0, Math.PI / 8]}>
              <boxGeometry args={[size[0], size[1], size[2]]} />
              <meshLambertMaterial color={color} />
            </mesh>
          </group>
        );
        
      case 'cube':
      case 'tall':
      case 'wide':
      case 'thin':
      default:
        return (
          <mesh key={index} position={position} castShadow>
            <boxGeometry args={[size[0], size[1], size[2]]} />
            <meshLambertMaterial color={color} />
          </mesh>
        );
    }
  };

  return (
    <>
      {obstacles.map((obstacle, index) => renderObstacle(obstacle, index))}
      
      {/* Additional decorative barriers */}
      <mesh position={[-15, 0.5, -15]} castShadow>
        <boxGeometry args={[8, 1, 1]} />
        <meshLambertMaterial color="#654321" />
      </mesh>
      
      <mesh position={[12, 0.5, -15]} castShadow>
        <boxGeometry args={[1, 1, 6]} />
        <meshLambertMaterial color="#654321" />
      </mesh>
      
      <mesh position={[-10, 0.5, 18]} castShadow>
        <boxGeometry args={[6, 1, 1]} />
        <meshLambertMaterial color="#654321" />
      </mesh>
    </>
  );
}
