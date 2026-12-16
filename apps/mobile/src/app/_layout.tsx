import '../../global.css';

import { Comfortaa_700Bold } from '@expo-google-fonts/comfortaa/700Bold';
import { Quicksand_500Medium } from '@expo-google-fonts/quicksand/500Medium';
import { Quicksand_600SemiBold } from '@expo-google-fonts/quicksand/600SemiBold';
import { Quicksand_700Bold } from '@expo-google-fonts/quicksand/700Bold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

SplashScreen.preventAutoHideAsync().catch((error) => {
  if (__DEV__) console.warn('Could not hold the splash screen', error);
});

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Comfortaa_700Bold,
    Quicksand_500Medium,
    Quicksand_600SemiBold,
    Quicksand_700Bold,
  });
  const ready = loaded || !!error;

  useEffect(() => {
    if (!ready) return;
    SplashScreen.hide();
    if (__DEV__ && error) console.warn('Could not load bundled fonts', error);
  }, [ready, error]);

  if (!ready) return null;

  return (
    <>
      <Stack screenOptions={{ headerShown: false }} />
      <StatusBar style="auto" />
    </>
  );
}
