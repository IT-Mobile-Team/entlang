import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';

import { stepsToKm, validateSteps } from '@/features/step-budget/step-budget';

export default function BudgetScreen() {
  const [steps, setSteps] = useState(3760);
  const km = stepsToKm(steps).toFixed(1);
  const error = validateSteps(steps);

  return (
    <View className="flex-1 bg-white px-6 pt-16">
      <Text className="text-2xl font-semibold">Weg planen.</Text>
      <View className="mt-8 flex-row items-baseline">
        <Text className="text-4xl font-semibold">{steps}</Text>
        <Text className="ml-2 text-gray-500">≈ {km} km</Text>
      </View>
      <Pressable
        disabled={error !== null}
        onPress={() => {
          // TODO: open the route preview (ENT-30)
        }}
        className={`mt-auto mb-10 items-center rounded-2xl py-4 ${
          error ? 'bg-gray-300' : 'bg-green-500'
        }`}
      >
        <Text className="font-semibold text-white">Wege vorschlagen</Text>
      </Pressable>
    </View>
  );
}
