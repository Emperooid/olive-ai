import { Stack } from "expo-router";
import { useEffect } from 'react';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import '../global.css';

import { AuthProvider } from './context/AuthContext';
import { AppProvider } from './context/AppContext';

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    // We'll handle splash screen hiding in our VideoSplashScreen component
  }, []);

  return (
    <AuthProvider>
      <AppProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen 
            name="index" 
            options={{ 
              title: 'Safely-Mama AI',
              headerShown: false 
            }} 
          />
        </Stack>
        <StatusBar style="auto" />
      </AppProvider>
    </AuthProvider>
  );
}
