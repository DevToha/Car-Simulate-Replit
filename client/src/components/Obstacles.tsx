import { useMemo } from "react";
import * as THREE from "three";

export default function Obstacles() {
  // Pre-calculate obstacle positions to avoid re-rendering
  const obstacles = useMemo(() => [
    { position: [5, 1, 5], color: "#8B4513", size: [2, 2, 2] },
    { position: [-8, 1, 3], color: "#FF6347", size: [2, 2, 2] },
    { position: [0, 1, -8], color: "#32CD32", size: [2, 2, 2] },
    { position: [10, 1, -5], color: "#FF1493", size: [2, 2, 2] },
    { position: [-12, 1, -10], color: "#4169E1", size: [2, 2, 2] },
    { position: [8, 1, 12], color: "#FFD700", size: [2, 2, 2] },
    { position: [-5, 1, 15], color: "#FF4500", size: [2, 2, 2] },
    { position: [15, 1, 8], color: "#9370DB", size: [2, 2, 2] },
  ], []);

  return (
    <>
      {obstacles.map((obstacle, index) => (
        <mesh 
          key={index}
          position={obstacle.position as [number, number, number]}
          castShadow
        >
          <boxGeometry args={obstacle.size as [number, number, number]} />
          <meshLambertMaterial color={obstacle.color} />
        </mesh>
      ))}
      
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
