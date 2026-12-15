import { Text, View } from 'react-native';

export default function SettingsScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-entlang-paper">
      <Text accessibilityRole="header" className="text-2xl font-semibold">
        Settings
      </Text>
    </View>
  );
}
