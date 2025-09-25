import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, KeyboardAvoidingView, Platform, Image } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { colors, spacing, typography } from '@/src/constants/theme';
import { ArrowLeft, Mail } from 'lucide-react-native';
import { useAuth, UserRole } from '@/src/hooks/useAuth';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { supabase } from '@/src/services/supabase';
import { StatusBar } from 'expo-status-bar';

export default function SignupScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const role = (params.role as UserRole) || 'client';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    
    if (!fullName.trim()) newErrors.fullName = 'Full name is required';
    
    if (!email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required';
    }
    
    if (!password) {
      newErrors.password = 'Password is required';
    } else if (password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

 const handleSignup = async () => {
  if (!validateForm()) return;

  setIsLoading(true);
  setError('');

  try {
    // 1. Sign up with Supabase Auth
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          role,
          full_name: fullName,
          phone_number: phoneNumber,
        },
      },
    });

    if (error) throw error;
    const user = data.user;
    if (!user) throw new Error('No user returned from sign up');

    // 2. Redirect to verify screen (do NOT insert into users table here)
    router.push({
      pathname: '/verify',
      params: { email, fullName, phoneNumber, role },
    });

  } catch (err: any) {
    setError(err.message || 'Signup failed');
  } finally {
    setIsLoading(false);
  }
};

  const handleGoogleSignup = () => {
    setError('Google signup not implemented yet.');
  };

  const handleAppleSignup = () => {
    setError('Apple signup not implemented yet.');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <StatusBar style="dark" />
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.backButton}
            >
              <ArrowLeft size={24} color={colors.gray[800]} />
            </TouchableOpacity>
            <Text style={styles.title}>
              Create your account
            </Text>
            <Text style={styles.subtitle}>
              {role === 'client' ? 
                'Join as a client to find the best services for your car' :
                'Join as a service provider to grow your business'}
            </Text>
          </View>

          <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.socialContainer}>
            <TouchableOpacity style={styles.socialRow} onPress={handleGoogleSignup}>
              <Image
                source={require('../../assets/images/auth_google_logo.png')}
                style={styles.socialIcon}
                resizeMode="contain"
              />
              <Text style={styles.socialText}>Continue with Google</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.socialRow} onPress={handleAppleSignup}>
              <Image
                source={require('../../assets/images/auth_apple_logo.png')}
                style={styles.socialIcon}
                resizeMode="contain"
              />
              <Text style={styles.socialText}>Continue with Apple</Text>
            </TouchableOpacity>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(400).duration(500)} style={styles.form}>
            {error ? (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>or continue with email</Text>
              <View style={styles.dividerLine} />
            </View>

            <Input
              label="Full Name"
              value={fullName}
              onChangeText={setFullName}
              placeholder="Enter your full name"
              error={errors.fullName}
              autoCapitalize="words"
            />

            <Input
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              error={errors.email}
            />

            <Input
              label="Phone Number"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              placeholder="Enter your phone number"
              keyboardType="phone-pad"
              error={errors.phoneNumber}
            />

            <Input
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry
              error={errors.password}
            />

            <Input
              label="Confirm Password"
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Confirm your password"
              secureTextEntry
              error={errors.confirmPassword}
            />

            <Button
              title="Create Account"
              onPress={handleSignup}
              fullWidth
              loading={isLoading}
              style={styles.submitButton}
              textStyle={{ color: colors.white }}
              backgroundColor={colors.black}
            />
            
            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Already have an account?</Text>
              <TouchableOpacity style={styles.loginBox} onPress={() => router.push('/login')}>
                <Text style={styles.loginLink}>Log in</Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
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
  scrollContent: {
    padding: spacing.xl,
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
  socialContainer: {
    marginBottom: spacing.lg,
  },
  socialRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray[300],
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.sm,
    backgroundColor: colors.white,
    shadowColor: colors.black,
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  socialIcon: {
    width: 24,
    height: 24,
    marginRight: spacing.md,
  },
  socialText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body1.fontSize,
    color: colors.gray[900],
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
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing.lg,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.gray[200],
  },
  dividerText: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body2.fontSize,
    color: colors.gray[500],
    marginHorizontal: spacing.md,
  },
  submitButton: {
    marginTop: spacing.lg,
    backgroundColor: colors.black,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  loginText: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body2.fontSize,
    color: colors.gray[600],
  },
  loginBox: {
    borderWidth: 1,
    borderColor: colors.black,
    backgroundColor: colors.gray[50],
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 8,
    marginLeft: spacing.xs,
  },
  loginLink: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.body2.fontSize,
    color: colors.black,
  },
});
