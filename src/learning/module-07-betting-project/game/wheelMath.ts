import { positiveModulo } from '../../../shared/math/math';

export const FULL_TURN = Math.PI * 2;

export function targetRotationForPrize(currentRotation: number, prizeIndex: number, sectorCount: number, extraTurns = 5): number {
  if (!Number.isInteger(prizeIndex) || prizeIndex < 0 || prizeIndex >= sectorCount) {
    throw new RangeError('prizeIndex must address an existing sector');
  }
  const sectorAngle = FULL_TURN / sectorCount;
  // Sector 0 is drawn with its center under the top pointer. Rotating by -i sectors
  // therefore brings sector i to that same pointer direction.
  const normalizedTarget = positiveModulo(-prizeIndex * sectorAngle, FULL_TURN);
  const currentNormalized = positiveModulo(currentRotation, FULL_TURN);
  const forwardCorrection = positiveModulo(normalizedTarget - currentNormalized, FULL_TURN);
  return currentRotation + extraTurns * FULL_TURN + forwardCorrection;
}
