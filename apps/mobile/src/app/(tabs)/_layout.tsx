import {
  GlassView,
  isGlassEffectAPIAvailable,
  isLiquidGlassAvailable,
} from 'expo-glass-effect';
import { Tabs } from 'expo-router';
import { ChartNoAxesColumn, Heart, Route, Settings } from 'lucide-react-native';
import { Platform, StyleSheet, View } from 'react-native';
import { useCSSVariable } from 'uniwind';

import { useFloatingTabBar } from '@/components/navigation/use-floating-tab-bar';

const tabs = [
  { name: 'index', title: 'Maps', icon: Route, size: 26, strokeWidth: 2 },
  {
    name: 'statistics',
    title: 'Statistics',
    icon: ChartNoAxesColumn,
    size: 28,
    strokeWidth: 2.5,
  },
  {
    name: 'favorites',
    title: 'Favorites',
    icon: Heart,
    size: 28,
    strokeWidth: 2,
  },
  {
    name: 'settings',
    title: 'Settings',
    icon: Settings,
    size: 26,
    strokeWidth: 2,
  },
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
    <View className="absolute inset-0 rounded-[28px] border border-entlang-paper bg-entlang-tab-bar-surface" />
  );
}

export default function TabLayout() {
  const tabBar = useFloatingTabBar();
  const [activeTint, inactiveTint, shadowColor] = useCSSVariable([
    '--color-entlang-forest',
    '--color-entlang-text-muted',
    '--color-entlang-tab-bar-shadow',
  ]);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor:
          typeof activeTint === 'string' ? activeTint : undefined,
        tabBarInactiveTintColor:
          typeof inactiveTint === 'string' ? inactiveTint : undefined,
        tabBarBackground: TabBarBackground,
        tabBarIconStyle: styles.iconArea,
        tabBarStyle: [
          styles.bar,
          {
            height: tabBar.height,
            marginHorizontal: tabBar.marginHorizontal,
            bottom: tabBar.bottom,
            boxShadow:
              typeof shadowColor === 'string'
                ? `0px 10px 28px ${shadowColor}`
                : undefined,
          },
        ],
      }}
    >
      {tabs.map(({ name, title, icon: Icon, size, strokeWidth }, index) => (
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
                className="relative top-[3px] items-center gap-1.5"
              >
                <Icon
                  color={color}
                  size={size}
                  strokeWidth={strokeWidth}
                  absoluteStrokeWidth
                  style={name === 'index' ? styles.routeIcon : undefined}
                />
                <View
                  className={`size-1.5 rounded-[3px] ${focused ? 'bg-entlang-emerald' : 'bg-transparent'}`}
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
    paddingHorizontal: 7,
    paddingTop: 6,
    paddingBottom: 6,
    borderTopWidth: 0,
    borderRadius: 28,
    elevation: 0,
  },
  background: {
    ...StyleSheet.absoluteFill,
    borderRadius: 28,
  },
  iconArea: {
    height: '100%',
  },
  routeIcon: {
    transform: [{ scaleX: -1 }],
  },
});
