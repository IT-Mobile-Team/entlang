import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { EntlangMap } from '@/components/map/entlang-map';
import { useFloatingTabBar } from '@/components/navigation/use-floating-tab-bar';
import { RouteEntryCard } from '@/features/route-explorer/route-entry-card';
import { StepGoalCard } from '@/features/route-explorer/step-goal-card';

export default function MapsScreen() {
  const insets = useSafeAreaInsets();
  const tabBar = useFloatingTabBar();
  const cardBottom = tabBar.occupiedHeight + 12;

  return (
    <View className="flex-1 bg-entlang-platinum">
      <EntlangMap
        // MapLibre adds the safe-area insets to this position itself.
        attributionPosition={{
          bottom: Math.round(cardBottom - insets.bottom),
          left: Math.round(tabBar.marginHorizontal - insets.left),
        }}
      />
      <View
        className="absolute"
        style={{ top: insets.top + 19, right: tabBar.marginHorizontal }}
      >
        <StepGoalCard />
      </View>
      <View
        className="absolute"
        style={{ bottom: cardBottom, right: tabBar.marginHorizontal }}
      >
        <RouteEntryCard />
      </View>
    </View>
  );
}
