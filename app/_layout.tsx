//import 'react-native-url-polyfill/auto';
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useFrameworkReady } from '@/src/hooks/useFrameworkReady';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { FirebaseInitializer } from '@/src/services/firebase';

export default function RootLayout() {
  useFrameworkReady();

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  // Initialize Firebase on app startup
  useEffect(() => {
    const initializeFirebase = async () => {
      console.log('🚀 App: Starting Firebase initialization...');
      const success = await FirebaseInitializer.initialize();
      const status = FirebaseInitializer.getStatus();
      
      if (success) {
        console.log('🚀 App: Firebase initialization completed ✅');
        console.log(`🚀 App: ${status.message}`);
      } else {
        console.warn('🚀 App: Firebase initialization failed ⚠️');
        console.warn(`🚀 App: ${status.message}`);
      }
    };

    initializeFirebase().catch((error) => {
      console.error('🚀 App: Firebase initialization error:', error);
    });
  }, []);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(client)" options={{ headerShown: false }} />
        <Stack.Screen name="(provider)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="+not-found" options={{ title: 'Oops!' }} />
      </Stack>
      <StatusBar style="auto" />
    </SafeAreaProvider>
  );
}
