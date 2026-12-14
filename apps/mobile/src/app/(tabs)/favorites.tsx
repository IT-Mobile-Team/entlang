import { Text, View } from 'react-native';

export default function FavoritesScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-entlang-paper">
      <Text accessibilityRole="header" className="text-2xl font-semibold">
        Favorites
      </Text>
    </View>
  );
}
