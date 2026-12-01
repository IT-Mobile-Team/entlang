import { Text, View } from 'react-native';
import { Link } from 'expo-router';

export default function HomeScreen() {
  return (
    <View className="flex-1 items-center justify-center bg-white">
      <Text className="mb-2 text-2xl font-semibold">Entlang</Text>
      <Text>The app is ready for development.</Text>
            <Link href="/budget" className="mt-6 text-green-600">
        Go to step budget
      </Link>
    </View>
  );
}
