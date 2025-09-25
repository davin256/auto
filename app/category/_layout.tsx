import { Stack } from 'expo-router';

export default function CategoryLayout() {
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
        name="[id]"
        options={{
          title: 'Category',
          headerBackTitle: 'Categories',
          presentation: 'card',
        }}
      />
    </Stack>
  );
}

