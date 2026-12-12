import { stepsToKm, validateSteps } from './step-budget';

describe('stepsToKm', () => {
  it('converts steps to kilometres', () => {
    expect(stepsToKm(1000)).toBeCloseTo(0.7);
  });
});

describe('validateSteps', () => {
  it('accepts a value in range', () => {
    expect(validateSteps(3760)).toBeNull();
  });

  it('rejects empty, zero and out-of-range values', () => {
    expect(validateSteps(NaN)).not.toBeNull();
    expect(validateSteps(0)).not.toBeNull();
    expect(validateSteps(500)).not.toBeNull();
    expect(validateSteps(9000)).not.toBeNull();
  });
});
