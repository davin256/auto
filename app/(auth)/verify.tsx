import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/src/components/ui/Button';
import { colors, spacing, typography } from '@/src/constants/theme';
import { ArrowLeft } from 'lucide-react-native';
import { useAuth } from '@/src/hooks/useAuth';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { supabase } from '@/src/services/supabase';

export default function VerifyScreen() {
  const router = useRouter();
  const { email, fullName, phoneNumber, role } = useLocalSearchParams<{
    email: string;
    fullName: string;
    phoneNumber: string;
    role: string;
  }>();
  const { verifyOtp } = useAuth();
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const inputRefs = useRef<Array<TextInput | null>>([]);

  const handleOtpChange = (text: string, index: number) => {
    const newOtp = [...otp];
    newOtp[index] = text;
    setOtp(newOtp);

    // Move to next input if value is entered
    if (text && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    // Move to previous input on backspace
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpString = otp.join('');
    if (otpString.length !== 6) {
      setError('Please enter the complete verification code');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      // 1. Verify OTP
      const result = await verifyOtp(email, otpString);
      if (!result.success) {
        setError(result.error?.message || 'Invalid verification code');
        setIsLoading(false);
        return;
      }

      // 2. Get the authenticated user (optional, for confirmation)
      const { data: userData, error: userFetchError } = await supabase.auth.getUser();
      if (userFetchError || !userData?.user) {
        setError('Could not fetch user after verification');
        setIsLoading(false);
        return;
      }

      // 3. Do NOT manually insert into users table! The trigger handles this.

      // 4. Redirect to home or dashboard based on role
      if (role === 'client') {
        router.replace('/(client)');
      } else if (role === 'provider') {
        router.replace('/(provider)');
      } else {
        router.replace('/');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
      console.error('Verification error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    setIsLoading(true);
    setError('');
    try {
      // Supabase does not support explicit resend via JS SDK as of now.
      setError('Please check your email for a new verification code.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <View style={styles.content}>
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.backButton}
            >
              <ArrowLeft size={24} color={colors.gray[800]} />
            </TouchableOpacity>
            <Text style={styles.title}>Verify your email</Text>
            <Text style={styles.subtitle}>
              We've sent a 6-digit verification code to {email}
            </Text>
          </View>

          <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.form}>
            {error ? (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <View style={styles.otpContainer}>
              {otp.map((digit, index) => (
                <TextInput
                  key={index}
                  ref={(ref: TextInput | null) => { inputRefs.current[index] = ref; }}
                  style={styles.otpInput}
                  value={digit}
                  onChangeText={(text) => handleOtpChange(text.slice(-1), index)}
                  onKeyPress={(e) => handleKeyPress(e, index)}
                  keyboardType="number-pad"
                  maxLength={1}
                  selectTextOnFocus
                  editable={!isLoading}
                />
              ))}
            </View>

            <Button
              title="Verify Email"
              onPress={handleVerify}
              fullWidth
              loading={isLoading}
              style={styles.submitButton}
            />
            
            <View style={styles.resendContainer}>
              <Text style={styles.resendText}>Didn't receive the code?</Text>
              <TouchableOpacity 
                onPress={handleResendCode}
                disabled={isLoading}
              >
                <Text style={styles.resendLink}>Resend</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  keyboardAvoid: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: spacing.xl,
    justifyContent: 'center',
  },
  header: {
    marginBottom: spacing.xxl,
  },
  backButton: {
    marginBottom: spacing.xl,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: typography.h1.fontSize,
    color: colors.gray[900],
    marginBottom: spacing.sm,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body1.fontSize,
    color: colors.gray[600],
  },
  form: {
    // gap: spacing.lg, // Not supported in React Native
  },
  errorContainer: {
    backgroundColor: colors.error,
    padding: spacing.lg,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.error,
    marginBottom: spacing.lg,
  },
  errorText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body2.fontSize,
    color: colors.white,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xl,
  },
  otpInput: {
    width: 50,
    height: 50,
    borderWidth: 2,
    borderColor: colors.gray[300],
    borderRadius: 8,
    fontSize: typography.h2.fontSize,
    textAlign: 'center',
    fontFamily: 'Inter-Bold',
    color: colors.gray[900],
  },
  submitButton: {
    marginTop: spacing.lg,
  },
  resendContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  resendText: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body2.fontSize,
    color: colors.gray[600],
  },
  resendLink: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.body2.fontSize,
    color: colors.primary,
    marginLeft: spacing.xs,
  },
});
