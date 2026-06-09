import { randomInt } from 'crypto';

export function getRandomBetween(min: number, max: number): number {
  if (min >= max) {
    throw new Error('The "min" value must be less than the "max" value.');
  }
  return randomInt(min, max);
}

export function getRandomBoolean(): boolean {
  return getRandomBetween(0, 2) === 1;
}
