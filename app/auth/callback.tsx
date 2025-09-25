import React, { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { supabase } from '@services/supabase';
import { colors } from '@constants/theme';

export default function AuthCallback() {
  const router = useRouter();
  const params = useLocalSearchParams();

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        const { code, error_description } = params as { code?: string; error_description?: string };
        console.log('[AuthCallback] Params:', params);

        if (error_description) {
          console.error('OAuth error from provider:', error_description);
          router.replace('/login?error=oauth_failed');
          return;
        }

        if (code) {
          console.log('[AuthCallback] Exchanging code for session');
          const { data, error } = await supabase.auth.exchangeCodeForSession({ code });
          if (error) {
            console.error('[AuthCallback] Code exchange error:', error);
            router.replace('/login?error=oauth_failed');
            return;
          }
          if (data.session) {
            console.log('[AuthCallback] Session established');
            router.replace('/');
            return;
          }
        }

        const { data, error } = await supabase.auth.getSession();
        if (error) {
          console.error('[AuthCallback] getSession error:', error);
          router.replace('/login?error=oauth_failed');
          return;
        }

        if (data.session) {
          console.log('[AuthCallback] Session found');
          router.replace('/');
        } else {
          router.replace('/login');
        }
      } catch (err) {
        console.error('[AuthCallback] Unexpected error:', err);
        router.replace('/login?error=unexpected_error');
      }
    };

    handleAuthCallback();
  }, [router, params]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.black} />
      <Text style={styles.text}>Completing sign in...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
  },
  text: {
    marginTop: 16,
    fontSize: 16,
    color: colors.gray[600],
  },
});
