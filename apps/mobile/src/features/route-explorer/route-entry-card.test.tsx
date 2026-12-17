import { render, screen, userEvent } from '@testing-library/react-native';

import { RouteEntryCard } from './route-entry-card';

describe('RouteEntryCard', () => {
  it('disables actions that have no destination', async () => {
    await render(<RouteEntryCard />);

    expect(screen.getByRole('button', { name: 'Plan a route' })).toBeDisabled();
    expect(
      screen.getByRole('button', { name: 'Suggest routes' }),
    ).toBeDisabled();
  });

  it('calls onPlanRoute when Plan a route is pressed', async () => {
    const user = userEvent.setup();
    const onPlanRoute = jest.fn();
    await render(<RouteEntryCard onPlanRoute={onPlanRoute} />);

    await user.press(screen.getByRole('button', { name: 'Plan a route' }));

    expect(onPlanRoute).toHaveBeenCalledTimes(1);
  });

  it('calls onSuggestRoutes when Suggest routes is pressed', async () => {
    const user = userEvent.setup();
    const onSuggestRoutes = jest.fn();
    await render(<RouteEntryCard onSuggestRoutes={onSuggestRoutes} />);

    await user.press(screen.getByRole('button', { name: 'Suggest routes' }));

    expect(onSuggestRoutes).toHaveBeenCalledTimes(1);
  });
});
