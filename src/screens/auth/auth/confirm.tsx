import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { supabase } from '@/src/services/supabase';
import { Button } from '@/src/components/ui/Button';
import { colors, spacing, typography } from '@/src/constants/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Mail, CircleCheck as CheckCircle2, Circle as XCircle } from 'lucide-react-native';
import Animated, { FadeIn } from 'react-native-reanimated';

export default function ConfirmEmailScreen() {
  const router = useRouter();
  const { error } = useLocalSearchParams<{ error?: string }>();
  const [verificationStatus, setVerificationStatus] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    checkEmailVerification();
  }, []);

  const checkEmailVerification = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user?.email_confirmed_at || !error) {
        setVerificationStatus('success');
      } else {
        setVerificationStatus('error');
      }
    } catch (err) {
      console.error('Error checking email verification:', err);
      setVerificationStatus('error');
    }
  };

  const handleContinue = () => {
    if (verificationStatus === 'success') {
      router.replace('/');
    } else {
      router.replace('/login');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Animated.View 
        entering={FadeIn.delay(200).duration(500)}
        style={styles.content}
      >
        <View style={styles.iconContainer}>
          {verificationStatus === 'loading' ? (
            <Mail size={64} color={colors.primary[500]} />
          ) : verificationStatus === 'success' ? (
            <CheckCircle2 size={64} color={colors.success[500]} />
          ) : (
            <XCircle size={64} color={colors.error[500]} />
          )}
        </View>

        <Text style={styles.title}>
          {verificationStatus === 'loading'
            ? 'Verifying your email...'
            : verificationStatus === 'success'
            ? 'Email Verified!'
            : 'Verification Failed'}
        </Text>

        <Text style={styles.message}>
          {verificationStatus === 'loading'
            ? 'Please wait while we confirm your email address.'
            : verificationStatus === 'success'
            ? 'Your email has been successfully verified. You can now continue using the app.'
            : 'There was a problem verifying your email. Please try logging in again or contact support.'}
        </Text>

        <Button
          title={verificationStatus === 'success' ? "Continue to App" : "Back to Login"}
          onPress={handleContinue}
          style={styles.button}
          fullWidth
        />
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  iconContainer: {
    marginBottom: spacing.xl,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: typography.h1.fontSize,
    color: colors.gray[900],
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  message: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body1.fontSize,
    color: colors.gray[600],
    textAlign: 'center',
    marginBottom: spacing.xxl,
    maxWidth: '80%',
  },
  button: {
    width: '100%',
    maxWidth: '100%'
  }
});
