// Simple AABB (Axis-Aligned Bounding Box) collision detection
export interface BoundingBox {
  x: number;
  z: number;
  width: number;
  height: number;
}

export function checkCollision(box1: BoundingBox, box2: BoundingBox): boolean {
  const box1HalfWidth = box1.width / 2;
  const box1HalfHeight = box1.height / 2;
  const box2HalfWidth = box2.width / 2;
  const box2HalfHeight = box2.height / 2;

  return (
    Math.abs(box1.x - box2.x) < (box1HalfWidth + box2HalfWidth) &&
    Math.abs(box1.z - box2.z) < (box1HalfHeight + box2HalfHeight)
  );
}

export function getDistance(pos1: { x: number; z: number }, pos2: { x: number; z: number }): number {
  const dx = pos1.x - pos2.x;
  const dz = pos1.z - pos2.z;
  return Math.sqrt(dx * dx + dz * dz);
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}
