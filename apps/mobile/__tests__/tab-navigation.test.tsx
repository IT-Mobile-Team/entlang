import { userEvent } from '@testing-library/react-native';
import { renderRouter, screen } from 'expo-router/testing-library';
import { Platform } from 'react-native';

jest.mock('lucide-react-native', () => ({
  ChartNoAxesColumn: () => null,
  Heart: () => null,
  Route: () => null,
  Settings: () => null,
}));

jest.mock('uniwind', () => ({
  useCSSVariable: () => [],
}));

describe('Bottom tab navigation', () => {
  it('starts on Maps and selects each tab when pressed', async () => {
    const user = userEvent.setup();
    const tabRole = Platform.OS === 'ios' ? 'button' : 'tab';
    const tabName = (title: string, position: number) =>
      Platform.OS === 'ios' ? `${title}, tab, ${position} of 4` : title;
    await renderRouter('./src/app');

    expect(screen).toHavePathname('/');
    expect(screen.getByRole('header', { name: 'Maps' })).toBeVisible();
    expect(
      screen.getByRole(tabRole, {
        name: tabName('Maps', 1),
        selected: true,
      }),
    ).toBeVisible();

    for (const [label, pathname, position] of [
      ['Statistics', '/statistics', 2],
      ['Favorites', '/favorites', 3],
      ['Settings', '/settings', 4],
      ['Maps', '/', 1],
    ] as const) {
      const name = tabName(label, position);
      await user.press(screen.getByRole(tabRole, { name }));

      expect(screen).toHavePathname(pathname);
      expect(screen.getByRole('header', { name: label })).toBeVisible();
      expect(screen.getByRole(tabRole, { name, selected: true })).toBeVisible();
    }
  });
});
