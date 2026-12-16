import { render } from '@testing-library/react-native';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import RootLayout from '../src/app/_layout';

jest.mock('expo-font', () => ({ useFonts: jest.fn() }));
jest.mock('expo-splash-screen', () => ({
  preventAutoHideAsync: jest.fn().mockResolvedValue(true),
  hide: jest.fn(),
}));
jest.mock('expo-router', () => ({ Stack: jest.fn(() => null) }));

afterEach(() => {
  jest.restoreAllMocks();
  jest.mocked(Stack).mockClear();
  jest.mocked(SplashScreen.hide).mockClear();
});

it('holds the splash screen before the root layout renders', () => {
  expect(SplashScreen.preventAutoHideAsync).toHaveBeenCalledTimes(1);
});

it('registers the four font families used by the theme', async () => {
  jest.mocked(useFonts).mockReturnValue([false, null]);
  await render(<RootLayout />);

  expect(useFonts).toHaveBeenCalledWith({
    Comfortaa_700Bold: expect.anything(),
    Quicksand_500Medium: expect.anything(),
    Quicksand_600SemiBold: expect.anything(),
    Quicksand_700Bold: expect.anything(),
  });
});

it.each([
  { outcome: 'load', loaded: true, error: null },
  { outcome: 'fail', loaded: false, error: new Error('Font unavailable') },
])('holds the first screen until fonts $outcome', async ({ loaded, error }) => {
  const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  jest.mocked(useFonts).mockReturnValue([false, null]);
  const screen = await render(<RootLayout />);

  expect(Stack).not.toHaveBeenCalled();
  expect(SplashScreen.hide).not.toHaveBeenCalled();

  jest.mocked(useFonts).mockReturnValue([loaded, error]);
  await screen.rerender(<RootLayout />);

  expect(Stack).toHaveBeenCalled();
  expect(SplashScreen.hide).toHaveBeenCalledTimes(1);
  if (error)
    expect(warn).toHaveBeenCalledWith('Could not load bundled fonts', error);
  else expect(warn).not.toHaveBeenCalled();
});
