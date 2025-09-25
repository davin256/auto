import { Stack } from 'expo-router';

export default function SupportLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#FFF' },
        headerTintColor: '#007AFF',
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="help" options={{ title: 'Help Center', headerBackTitle: 'Back' }} />
    </Stack>
  );
}

