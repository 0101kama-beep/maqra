import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as SplashScreen from 'expo-splash-screen';
import { Theme } from '../lib/theme';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function RootLayout() {
  useEffect(() => {
    // Hide splash screen immediately since we do not have assets to load.
    SplashScreen.hideAsync().catch(() => {});
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar style="dark" backgroundColor={Theme.colors.background} />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: Theme.colors.background,
          },
          headerShadowVisible: false,
          headerTintColor: Theme.colors.primary,
          headerTitleStyle: {
            fontWeight: 'bold',
            color: Theme.colors.text,
          },
          contentStyle: {
            backgroundColor: Theme.colors.background,
          },
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: 'Maqra Dashboard',
          }}
        />
        <Stack.Screen
          name="details"
          options={{
            title: 'Book Details',
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="profile"
          options={{
            title: 'Reader Profile',
            headerBackTitle: 'Back',
          }}
        />
      </Stack>
    </SafeAreaProvider>
  );
}
