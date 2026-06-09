export function distance2d(
  posA: { x: number; y: number },
  posB: { x: number; y: number }
): number {
  const dx = posA.x - posB.x;
  const dy = posA.y - posB.y;
  return Math.sqrt(dx * dx + dy * dy);
}
