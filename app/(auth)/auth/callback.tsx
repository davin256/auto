import { useEffect } from 'react';
import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { supabase } from '@services/supabase';
import { colors, spacing, typography } from '@constants/theme';

export default function AuthCallback() {
  const router = useRouter();
  const params = useLocalSearchParams();

  useEffect(() => {
    const handleAuthCallback = async () => {
      try {
        const { code, error_description } = params as { code?: string; error_description?: string };
        console.log('[AuthCallback/(auth)] Params:', params);

        if (error_description) {
          console.error('OAuth error from provider:', error_description);
          router.replace('/login');
          return;
        }

        if (code) {
          // Exchange the code for a session (PKCE/native)
          console.log('[AuthCallback/(auth)] Exchanging code for session');
          const { data, error } = await supabase.auth.exchangeCodeForSession({ code });
          if (error) {
            console.error('[AuthCallback/(auth)] Code exchange error:', error);
            router.replace('/login');
            return;
          }
          if (data.session) {
            console.log('[AuthCallback/(auth)] Session established');
            router.replace('/');
            return;
          }
        }

        // Fallback: check session
        const { data, error } = await supabase.auth.getSession();
        if (error) {
          console.error('[AuthCallback/(auth)] getSession error:', error);
          router.replace('/login');
          return;
        }

        if (data.session) {
          console.log('[AuthCallback/(auth)] Session found');
          router.replace('/');
        } else {
          router.replace('/login');
        }
      } catch (err) {
        console.error('[AuthCallback/(auth)] Unexpected error:', err);
        router.replace('/login');
      }
    };

    handleAuthCallback();
  }, [router, params]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={colors.primary} />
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
    marginTop: spacing.lg,
    fontFamily: typography.body1.fontFamily,
    fontSize: typography.body1.fontSize,
    color: colors.gray[600],
  },
});
