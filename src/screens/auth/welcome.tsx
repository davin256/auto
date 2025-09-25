import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ImageBackground,
  TouchableOpacity,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Car, Wrench, AlertTriangle } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing, typography } from '@/src/constants/theme';

export default function WelcomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 400;

  // Handle card press to navigate to login with role param
  const handleRoleSelect = (role: 'client' | 'provider' | 'emergency') => {
    router.push({
      pathname: '/login',
      params: { role },
    });
  };

  return (
    <ImageBackground
      source={{ uri: 'https://images.pexels.com/photos/3807120/pexels-photo-3807120.jpeg' }}
      style={styles.backgroundImage}
      resizeMode="cover"
    >
      <LinearGradient
        colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.7)']}
        style={styles.gradient}
      >
        <StatusBar style="light" />

        <ScrollView
          contentContainerStyle={{
            paddingTop: insets.top + spacing.lg,
            paddingBottom: insets.bottom + spacing.xl,
            paddingHorizontal: spacing.xl,
            flexGrow: 1,
            justifyContent: 'space-between',
          }}
          keyboardShouldPersistTaps="handled"
        >
          <Animated.View entering={FadeIn.delay(300).duration(1000)} style={styles.header}>
            <Text style={styles.title}>Auto Swift</Text>
            <Text style={styles.subtitle}>Your one-stop solution for all car services</Text>
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(600).duration(800)} style={styles.content}>
            <Text style={styles.question}>How would you like to use Auto Swift?</Text>

            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Already have an account?</Text>
              <TouchableOpacity onPress={() => router.push('/login')} style={styles.loginButton}>
                <Text style={styles.loginLink}>Log in</Text>
              </TouchableOpacity>
            </View>

            <View style={[styles.roleContainer, isSmallScreen && styles.roleContainerVertical]}>
              {/* Client Card */}
              <TouchableOpacity
                style={styles.roleCard}
                onPress={() => handleRoleSelect('client')}
                activeOpacity={0.8}
              >
                <Car size={48} color={colors.gray[900]} />
                <Text style={styles.roleTitle}>I need a mechanic</Text>
                <Text style={styles.roleDescription}>
                  Find nearby garages and reliable service providers
                </Text>
              </TouchableOpacity>

              {/* Provider Card */}
              <TouchableOpacity
                style={styles.roleCard}
                onPress={() => handleRoleSelect('provider')}
                activeOpacity={0.8}
              >
                <Wrench size={48} color={colors.gray[900]} />
                <Text style={styles.roleTitle}>I need spare parts</Text>
                <Text style={styles.roleDescription}>
                  Order genuine car parts from trusted suppliers
                </Text>
              </TouchableOpacity>

              {/* Emergency Mechanic Card */}
              <TouchableOpacity
                style={styles.roleCard}
                onPress={() => handleRoleSelect('emergency')}
                activeOpacity={0.8}
              >
                <AlertTriangle size={48} color="#d32f2f" />
                <Text style={styles.roleTitle}>I need a mechanic now</Text>
                <Text style={styles.roleDescription}>
                  Request emergency roadside assistance in your area
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  gradient: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  title: {
    fontFamily: typography.h1.fontFamily,
    fontSize: 32,
    color: colors.white,
    marginBottom: spacing.sm,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 10,
  },
  subtitle: {
    fontFamily: typography.body1.fontFamily,
    fontSize: 16,
    color: colors.white,
    textAlign: 'center',
    maxWidth: '80%',
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 5,
  },
  content: {
    width: '100%',
  },
  question: {
    fontFamily: typography.body1.fontFamily,
    fontSize: 22,
    color: colors.white,
    marginTop: spacing.md,
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  roleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: -spacing.sm,
    gap: spacing.md,
    flexWrap: 'wrap',
  },
  roleContainerVertical: {
    flexDirection: 'column',
    alignItems: 'stretch',
  },
  roleCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: spacing.lg,
    marginHorizontal: spacing.sm,
    marginBottom: spacing.md,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    minWidth: 150,
  },
  roleTitle: {
    fontFamily: typography.body1.fontFamily,
    fontSize: 16,
    color: colors.gray[800],
    marginVertical: spacing.sm,
    textAlign: 'center',
  },
  roleDescription: {
    fontFamily: typography.body1.fontFamily,
    fontSize: 14,
    color: colors.gray[600],
    textAlign: 'center',
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.lg,
  },
  loginText: {
    fontFamily: typography.body1.fontFamily,
    fontSize: 16,
    color: colors.white,
  },
  loginButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)', // Light background with transparency
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)', // Light border
    borderRadius: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    marginLeft: spacing.xs,
  },
  loginLink: {
    fontFamily: typography.body1.fontFamily,
    fontSize: 16,
    color: colors.gray[900], // Changed from white to black
    textDecorationLine: 'none', // Removed underline since we have a border now
  },
});
