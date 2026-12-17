import { Pressable, Text, View } from 'react-native';

import { FloatingCard } from '@/components/floating-card';

type RouteEntryCardProps = {
  /** Opens the step budget. Without it the button is disabled. */
  onPlanRoute?: () => void;
  /** Opens route suggestions. Without it the button is disabled. */
  onSuggestRoutes?: () => void;
};

/** Entry points for planning a walk, as in the Figma "Planungsauswahl" card. */
export function RouteEntryCard({
  onPlanRoute,
  onSuggestRoutes,
}: RouteEntryCardProps) {
  return (
    <FloatingCard className="w-[195px] gap-2.5 px-[12.5px] pt-[15px] pb-3.5">
      <View className="min-h-[43px] justify-center">
        <Text className="text-center font-quicksand-medium text-[13px] leading-5 text-entlang-text-muted">
          How would you like to reach your step goal today?
        </Text>
      </View>
      <Pressable
        accessibilityRole="button"
        disabled={!onPlanRoute}
        onPress={onPlanRoute}
        className="min-h-[43px] items-center justify-center rounded-[22px] active:opacity-60 disabled:opacity-40"
      >
        <Text className="font-quicksand-bold text-[13px] leading-5 text-entlang-forest">
          Plan a route
        </Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        disabled={!onSuggestRoutes}
        onPress={onSuggestRoutes}
        className="min-h-[43px] items-center justify-center rounded-[22px] bg-entlang-primary-colour shadow-entlang-card active:opacity-80 disabled:opacity-40"
      >
        <Text className="text-label-m text-entlang-forest">Suggest routes</Text>
      </Pressable>
    </FloatingCard>
  );
}
