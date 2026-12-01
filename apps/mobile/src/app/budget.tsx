import { useState } from 'react';
import { Text, View } from 'react-native';

import { stepsToKm } from '@/features/step-budget/step-budget';

export default function BudgetScreen() {
  const [steps, setSteps] = useState(3760);
  const km = stepsToKm(steps).toFixed(1);

  return (
    <View className="flex-1 bg-white px-6 pt-16">
      <Text className="text-2xl font-semibold">Weg planen.</Text>
      <View className="mt-8 flex-row items-baseline">
        <Text className="text-4xl font-semibold">{steps}</Text>
        <Text className="ml-2 text-gray-500">≈ {km} km</Text>
      </View>
    </View>
  );
}