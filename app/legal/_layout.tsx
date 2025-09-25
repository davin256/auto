import { Stack } from 'expo-router';

export default function LegalLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#FFF' },
        headerTintColor: '#007AFF',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="about" options={{ title: 'About', headerBackTitle: 'Settings' }} />
      <Stack.Screen name="privacy" options={{ title: 'Privacy Policy', headerBackTitle: 'Settings' }} />
      <Stack.Screen name="terms" options={{ title: 'Terms of Service', headerBackTitle: 'Settings' }} />
    </Stack>
  );
}

