import React, { useEffect } from 'react';
import { Stack, useRouter } from 'expo-router';
import { useAuth } from '@/src/hooks/useAuth';

export default function ProviderGroupLayout() {
  const router = useRouter();
  const { userRole, loading } = useAuth();
  const isProvider = userRole === 'provider';

  // Redirect non-providers away from provider group
  useEffect(() => {
    if (loading) return;
    if (!isProvider) {
      router.replace('/(tabs)' as any);
    }
  }, [loading, isProvider]);

  // Stack-only; provider-specific pages (no extra tab bar)
  return <Stack screenOptions={{ headerShown: false }} />;
}
