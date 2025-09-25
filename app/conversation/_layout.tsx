import { Stack } from 'expo-router';

export default function MessagesLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#FFF',
        },
        headerTintColor: '#007AFF',
        headerTitleStyle: {
          fontWeight: '600',
        },
      }}
    >
      <Stack.Screen 
        name="index" 
        options={{ 
          title: 'Messages',
          headerLargeTitle: true,
          headerBackTitle: 'Profile',
        }} 
      />
      <Stack.Screen 
        name="[id]" 
        options={{
          title: 'Chat',
          headerBackTitle: 'Messages',
          presentation: 'card',
        }} 
      />
    </Stack>
  );
}