import {
  GlassView,
  isGlassEffectAPIAvailable,
  isLiquidGlassAvailable,
} from 'expo-glass-effect';
import { Tabs } from 'expo-router';
import { ChartNoAxesColumn, Heart, Route, Settings } from 'lucide-react-native';
import { Platform, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const tabs = [
  { name: 'index', title: 'Maps', icon: Route, size: 26 },
  {
    name: 'statistics',
    title: 'Statistics',
    icon: ChartNoAxesColumn,
    size: 28,
  },
  { name: 'favorites', title: 'Favorites', icon: Heart, size: 28 },
  { name: 'settings', title: 'Settings', icon: Settings, size: 26 },
] as const;

function TabBarBackground() {
  if (
    Platform.OS === 'ios' &&
    isGlassEffectAPIAvailable() &&
    isLiquidGlassAvailable()
  ) {
    return <GlassView style={styles.background} />;
  }

  return (
    <View className="absolute inset-0 rounded-[28px] border border-white bg-[#f0f3f2]" />
  );
}

export default function TabLayout() {
  const insets = useSafeAreaInsets();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: '#2c4f52',
        tabBarInactiveTintColor: '#6e7572',
        tabBarBackground: TabBarBackground,
        tabBarIconStyle: styles.iconArea,
        tabBarStyle: [
          styles.bar,
          {
            marginHorizontal: Math.max(insets.left, insets.right) + 16,
            bottom: Math.max(24, insets.bottom + 8),
          },
        ],
      }}
    >
      {tabs.map(({ name, title, icon: Icon, size }, index) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarAccessibilityLabel: Platform.select({
              ios: `${title}, tab, ${index + 1} of ${tabs.length}`,
              default: title,
            }),
            tabBarIcon: ({ color, focused }) => (
              <View
                accessible={false}
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
                className="relative top-[2.5px] items-center gap-[5px]"
              >
                <View className="h-7 justify-center">
                  <Icon color={color} size={size} />
                </View>
                <View
                  className={`size-1.5 rounded-[3px] ${focused ? 'bg-[#5fd48c]' : 'bg-transparent'}`}
                />
              </View>
            ),
          }}
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  bar: {
    position: 'absolute',
    height: 60,
    paddingHorizontal: 6,
    paddingTop: 6,
    paddingBottom: 6,
    borderTopWidth: 0,
    borderRadius: 28,
    elevation: 0,
    boxShadow: '0px 10px 14px rgba(43, 79, 82, 0.15)',
  },
  background: {
    ...StyleSheet.absoluteFill,
    borderRadius: 28,
  },
  iconArea: {
    height: '100%',
  },
});
