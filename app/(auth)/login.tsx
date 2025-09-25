import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/src/components/ui/Button';
import { Input } from '@/src/components/ui/Input';
import { colors, spacing, typography } from '@/src/constants/theme';
import { ArrowLeft } from 'lucide-react-native';
import { useAuth } from '@/src/hooks/useAuth';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { GoogleSigninButton } from '@react-native-google-signin/google-signin';

export default function LoginScreen() {
  const router = useRouter();
  const { signIn, signInWithGoogleNative, signInWithGoogle } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [error, setError] = useState('');

  const validateForm = () => {
    if (!email.trim()) {
      setError('Email is required');
      return false;
    }
    if (!password) {
      setError('Password is required');
      return false;
    }
    return true;
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    setError('');

    try {
      const result = await signIn(email, password);

      if (result?.success) {
        router.replace('/');
      } else {
        setError(result?.error?.message || 'Invalid email or password');
      }
    } catch (err) {
      setError('An unexpected error occurred');
      console.error('Login error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    console.log('[Login] Google sign-in button pressed');
    setError('');
    setIsGoogleLoading(true);
    try {
      console.log('[Login] Starting native Google sign-in');
      const result = await signInWithGoogleNative();
      console.log('[Login] Native Google sign-in result:', result);
      if (!result?.success) {
        const message = result?.error?.message || '';
        // Fallback: if native config is incomplete, use browser OAuth
        if (message.includes('DEVELOPER_ERROR')) {
          console.log('[Login] Native sign-in returned DEVELOPER_ERROR. Falling back to browser OAuth...');
          const oauth = await signInWithGoogle();
          if (!oauth?.success) {
            setError(oauth?.error?.message || 'Failed to sign in with Google');
          }
        } else {
          setError(message || 'Failed to sign in with Google');
        }
      }
      // If successful, the useAuth hook will handle navigation
      
    } catch (err) {
      setError('An unexpected error occurred during Google sign in');
      console.error('[Login] Google login error:', err);
    } finally {
      setIsGoogleLoading(false);
      console.log('[Login] Google sign-in finished');
    }
  };

  const handleAppleLogin = () => {
    setError('Apple login not implemented yet.');
  };

  const handleBackPress = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.push('/');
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
            <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
              <ArrowLeft size={24} color={colors.gray[800]} />
            </TouchableOpacity>
            <Text style={styles.title}>Welcome back</Text>
            <Text style={styles.subtitle}>Sign in to your account</Text>
          </View>

          <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.socialContainer}>
            <View style={styles.googleButtonWrapper}>
              {isGoogleLoading ? (
                <ActivityIndicator size="small" color={colors.gray[600]} />
              ) : null}
              <GoogleSigninButton
                size={GoogleSigninButton.Size.Wide}
                color={GoogleSigninButton.Color.Dark}
                disabled={isGoogleLoading}
                onPress={handleGoogleLogin}
              />
            </View>

            <TouchableOpacity style={styles.socialRow} onPress={handleAppleLogin}>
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

            <Input
              label="Email"
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              style={{ marginBottom: spacing.lg }}
            />

            <Input
              label="Password"
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry
              style={{ marginBottom: spacing.lg }}
            />

            <TouchableOpacity
              onPress={() => router.push('/reset-password')}
              style={styles.forgotContainer}
            >
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>

            <Button
              title="Log In"
              onPress={handleLogin}
              fullWidth
              loading={isLoading}
              style={styles.submitButton}
              textStyle={{ color: colors.white }}
            />

            <View style={styles.signupContainer}>
              <Text style={styles.signupText}>Don't have an account?</Text>
              <TouchableOpacity style={styles.signupBox} onPress={() => router.push('/signup')}>
                <Text style={styles.signupLink}>Sign up</Text>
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
  googleButtonWrapper: {
    alignItems: 'center',
    marginBottom: spacing.sm,
  },

  form: {},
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
  forgotContainer: {
    alignSelf: 'flex-end',
    borderWidth: 1,
    borderColor: colors.black,
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
    backgroundColor: colors.gray[50],
    marginBottom: spacing.lg,
  },
  forgotText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body2.fontSize,
    color: colors.black,
  },
  submitButton: {
    marginTop: spacing.lg,
    backgroundColor: colors.black,
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  signupText: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body2.fontSize,
    color: colors.gray[600],
  },
  signupBox: {
    borderWidth: 1,
    borderColor: colors.black,
    backgroundColor: colors.gray[50],
    borderRadius: 6,
    paddingVertical: 4,
    paddingHorizontal: 8,
    marginLeft: spacing.xs,
  },
  signupLink: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.body2.fontSize,
    color: colors.black,
  },
});
