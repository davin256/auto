import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Image,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@components/ui/Button';
import { Input } from '@components/ui/Input';
import { colors, spacing, typography } from '@constants/theme';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react-native';
import { useAuth } from '@hooks/useAuth';
import Animated, { FadeInDown } from 'react-native-reanimated';

export default function GoogleLoginScreen() {
  const router = useRouter();
  const { signInWithGoogle } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const validateForm = () => {
    if (!email.trim()) {
      setError('Enter your email');
      return false;
    }
    if (!email.includes('@')) {
      setError('Enter a valid email address');
      return false;
    }
    if (!password) {
      setError('Enter your password');
      return false;
    }
    return true;
  };

  const handleGoogleLogin = async () => {
    if (!validateForm()) return;

    setIsLoading(true);
    setError('');

    try {
      // Note: This is a demo implementation. In a real app,
      // you should use proper OAuth flow, not direct credential entry
      Alert.alert(
        'Demo Mode',
        'This is a demo Google login form. In production, use OAuth for security.',
        [
          {
            text: 'Use OAuth Instead',
            onPress: async () => {
              const result = await signInWithGoogle();
              if (!result?.success) {
                setError(result?.error?.message || 'Failed to sign in with Google');
              }
            }
          },
          {
            text: 'Continue Demo',
            onPress: () => {
              // Simulate successful login for demo purposes
              router.replace('/');
            }
          }
        ]
      );
    } catch (err) {
      setError('An unexpected error occurred');
      console.error('Google login error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackPress = () => {
    router.back();
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardAvoid}
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
              <ArrowLeft size={24} color={colors.gray[600]} />
            </TouchableOpacity>

            <View style={styles.googleHeader}>
              <Image
                source={require('../../assets/images/auth_google_logo.png')}
                style={styles.googleLogo}
                resizeMode="contain"
              />
              <Text style={styles.googleTitle}>Google</Text>
            </View>
          </View>

          {/* Welcome Text */}
          <Animated.View entering={FadeInDown.delay(200).duration(500)} style={styles.welcomeSection}>
            <Text style={styles.welcomeTitle}>Welcome</Text>
            <Text style={styles.welcomeSubtitle}>
              Sign in with your Google Account
            </Text>
          </Animated.View>

          {/* Form */}
          <Animated.View entering={FadeInDown.delay(400).duration(500)} style={styles.form}>
            {error ? (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <View style={styles.inputContainer}>
              <Input
                label="Email or phone"
                value={email}
                onChangeText={(text) => {
                  setEmail(text);
                  setError(''); // Clear error when user starts typing
                }}
                placeholder="Email or phone"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                style={styles.input}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.passwordLabel}>Password</Text>
              <View style={styles.passwordContainer}>
                <Input
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    setError(''); // Clear error when user starts typing
                  }}
                  placeholder="Password"
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  style={[styles.input, styles.passwordInput]}
                />
                <TouchableOpacity
                  onPress={togglePasswordVisibility}
                  style={styles.passwordToggle}
                >
                  {showPassword ? (
                    <EyeOff size={20} color={colors.gray[600]} />
                  ) : (
                    <Eye size={20} color={colors.gray[600]} />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            {/* Forgot Password */}
            <TouchableOpacity style={styles.forgotContainer}>
              <Text style={styles.forgotText}>Forgot password?</Text>
            </TouchableOpacity>

            {/* Next Button */}
            <Button
              title="Next"
              onPress={handleGoogleLogin}
              fullWidth
              loading={isLoading}
              style={styles.nextButton}
              textStyle={{ color: colors.white }}
            />

            {/* Guest Mode */}
            <TouchableOpacity style={styles.guestContainer}>
              <Text style={styles.guestText}>Continue as guest</Text>
            </TouchableOpacity>
          </Animated.View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Not your computer? Use Guest mode to sign in privately.
            </Text>
            <TouchableOpacity>
              <Text style={styles.learnMoreText}>Learn more</Text>
            </TouchableOpacity>
          </View>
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
    paddingHorizontal: spacing.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.lg,
    marginTop: spacing.md,
  },
  backButton: {
    marginRight: spacing.md,
    padding: spacing.xs,
  },
  googleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  googleLogo: {
    width: 24,
    height: 24,
    marginRight: spacing.sm,
  },
  googleTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: typography.h2.fontSize,
    color: colors.gray[900],
  },
  welcomeSection: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  welcomeTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  welcomeSubtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body1.fontSize,
    color: colors.gray[600],
    textAlign: 'center',
  },
  form: {
    flex: 1,
  },
  errorContainer: {
    backgroundColor: '#fce8e6',
    borderColor: '#d93025',
    borderWidth: 1,
    padding: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.lg,
  },
  errorText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body2.fontSize,
    color: '#d93025',
  },
  inputContainer: {
    marginBottom: spacing.lg,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.gray[300],
    borderRadius: 4,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: typography.body1.fontSize,
  },
  passwordLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body2.fontSize,
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  passwordContainer: {
    position: 'relative',
  },
  passwordInput: {
    paddingRight: 50, // Space for the toggle button
  },
  passwordToggle: {
    position: 'absolute',
    right: spacing.md,
    top: '50%',
    transform: [{ translateY: -10 }],
    padding: spacing.xs,
  },
  forgotContainer: {
    alignSelf: 'flex-end',
    marginBottom: spacing.xl,
  },
  forgotText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body2.fontSize,
    color: '#1a73e8',
  },
  nextButton: {
    backgroundColor: '#1a73e8',
    marginBottom: spacing.lg,
  },
  guestContainer: {
    alignSelf: 'center',
    marginBottom: spacing.xl,
  },
  guestText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body2.fontSize,
    color: '#1a73e8',
  },
  footer: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  footerText: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body2.fontSize,
    color: colors.gray[600],
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  learnMoreText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body2.fontSize,
    color: '#1a73e8',
  },
});
