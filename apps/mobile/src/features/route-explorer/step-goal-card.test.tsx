import { render, screen } from '@testing-library/react-native';

import { StepGoalCard } from './step-goal-card';

describe('StepGoalCard', () => {
  it('is hidden without a goal', async () => {
    await render(<StepGoalCard steps={4200} />);

    expect(screen.toJSON()).toBeNull();
  });

  it('is hidden when the goal is 0', async () => {
    await render(<StepGoalCard goal={0} steps={100} />);

    expect(screen.toJSON()).toBeNull();
  });

  it('shows only the goal when today’s steps are unknown', async () => {
    await render(<StepGoalCard goal={10000} />);

    expect(screen.getByLabelText('Step goal: 10,000 steps')).toBeVisible();
    expect(screen.getByText('10,000')).toBeVisible();
    expect(screen.getByText('step goal')).toBeVisible();
    expect(screen.queryByText('0')).toBeNull();
  });

  it('shows the steps towards the goal', async () => {
    await render(<StepGoalCard goal={10000} steps={6240} />);

    expect(screen.getByLabelText('6,240 of 10,000 steps')).toBeVisible();
    expect(screen.getByText('6,240')).toBeVisible();
    expect(screen.getByText('of 10,000')).toBeVisible();
  });

  it('shows 0 steps when they are known to be 0', async () => {
    await render(<StepGoalCard goal={10000} steps={0} />);

    expect(screen.getByLabelText('0 of 10,000 steps')).toBeVisible();
    expect(screen.getByText('0')).toBeVisible();
  });
});
