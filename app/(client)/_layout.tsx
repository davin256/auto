import React from 'react';
import { Stack } from 'expo-router';

export default function ClientLayout() {
  // Stack-only; tabs are managed by /(tabs)
  return <Stack screenOptions={{ headerShown: false }} />;
}
