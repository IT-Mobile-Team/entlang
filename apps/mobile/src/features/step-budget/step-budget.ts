// Temporary values from the Figma design. i should confirm with the team (ENT-25).
export const MIN_STEPS = 1000;
export const MAX_STEPS = 8000;
export const STEP_LENGTH_M = 0.7;
export const DEFAULT_STEPS = 3760;
export const STEP_SIZE = 10;

export function stepsToKm(steps: number): number {
  return (steps * STEP_LENGTH_M) / 1000;
}
export function validateSteps(steps: number): string | null {
  if (!Number.isFinite(steps) || steps <= 0) {
    return 'Please enter a number of steps.';
  }
  if (steps < MIN_STEPS) {
    return `Please enter at least ${MIN_STEPS} steps.`;
  }
  if (steps > MAX_STEPS) {
    return `Please enter at most ${MAX_STEPS} steps.`;
  }
  return null;
}
