import Slider from '@react-native-community/slider';
import { useRouter } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useCSSVariable } from 'uniwind';

import {
  DEFAULT_STEPS,
  MAX_STEPS,
  MIN_STEPS,
  STEP_SIZE,
  stepsToKm,
  validateSteps,
} from '@/features/step-budget/step-budget';

const formatSteps = (steps: number) => steps.toLocaleString('en-US');

export default function BudgetScreen() {
  const [steps, setSteps] = useState(DEFAULT_STEPS);
  const router = useRouter();
  const [primary, track, paper, black] = useCSSVariable([
    '--color-entlang-primary-colour',
    '--color-entlang-secondary-colour',
    '--color-entlang-paper',
    '--color-entlang-black',
  ]);
  const km = stepsToKm(steps).toFixed(1);
  const error = validateSteps(steps);

  return (
    <View className="bg-entlang-white flex-1 px-6 pt-16">
      <View className="-ml-3 flex-row items-center gap-1.5">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={() => router.back()}
          className="size-11 items-center justify-center"
        >
          <ArrowLeft size={28} color={String(black)} />
        </Pressable>
        <Text
          accessibilityRole="header"
          className="text-entlang-black text-[22px] font-bold"
        >
          plan a route.
        </Text>
      </View>
      <View className="mt-8 flex-row items-baseline gap-2.5">
        <Text className="text-entlang-black text-[30px] font-bold">
          {formatSteps(steps)}
        </Text>
        <Text className="text-entlang-text-muted text-[15px]">≈ {km} km</Text>
      </View>
      <Slider
        style={{ marginTop: 12, height: 28 }}
        minimumValue={MIN_STEPS}
        maximumValue={MAX_STEPS}
        step={STEP_SIZE}
        value={steps}
        onValueChange={setSteps}
        minimumTrackTintColor={String(primary)}
        maximumTrackTintColor={String(track)}
        thumbTintColor={String(paper)}
        accessibilityLabel="Step budget"
      />
      <View className="flex-row justify-between">
        <Text className="text-entlang-text-muted text-xs">
          {formatSteps(MIN_STEPS)}
        </Text>
        <Text className="text-entlang-text-muted text-xs">
          {formatSteps(MAX_STEPS)}
        </Text>
      </View>
      <Pressable
        disabled={error !== null}
        onPress={() => {
          // TODO: open the route preview (ENT-30)
        }}
        className={`mt-auto mb-10 items-center rounded-[18px] py-4 ${
          error ? 'bg-entlang-quaternary-colour' : 'bg-entlang-primary-colour'
        }`}
      >
        <Text className="text-entlang-forest text-[15px] font-bold">
          suggest 3 routes
        </Text>
      </Pressable>
    </View>
  );
}
