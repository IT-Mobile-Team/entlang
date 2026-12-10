import { Text, View } from 'react-native';

export default function StatisticsScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text accessibilityRole="header" className="text-2xl font-semibold">
        Statistics
      </Text>
    </View>
  );
}
