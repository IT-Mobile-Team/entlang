import { useSafeAreaInsets } from 'react-native-safe-area-context';

const BAR_HEIGHT = 60;

/**
 * Size and position of the floating tab bar. Screens use `occupiedHeight`
 * to keep their content above the bar.
 */
export function useFloatingTabBar() {
  const insets = useSafeAreaInsets();
  const bottom = Math.max(24, insets.bottom + 8);

  return {
    height: BAR_HEIGHT,
    bottom,
    marginHorizontal: Math.max(insets.left, insets.right) + 20,
    occupiedHeight: bottom + BAR_HEIGHT,
  };
}
