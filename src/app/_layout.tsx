import React from 'react';
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';

export default function Layout() {
  return (
    <SafeAreaProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: '#0B0B0B' },
          headerTintColor: '#fff',
          contentStyle: { backgroundColor: '#0B0B0B' }, // 🔥 fondo global oscuro
        }}
      >
        <Stack.Screen name="index" options={{ title: 'Ñesflics' }} />
        <Stack.Screen name="movies/index" options={{ title: 'Movies' }} />
        <Stack.Screen name="categories/index" options={{ title: 'Categories' }} />
      </Stack>
    </SafeAreaProvider>
  );
}