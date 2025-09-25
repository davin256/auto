import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  StyleProp,
  Dimensions,
} from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withSequence,
  interpolate,
  Easing,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export type LoaderVariant = 'default' | 'fullscreen' | 'overlay' | 'inline' | 'minimal';
export type LoaderSize = 'small' | 'medium' | 'large';

interface AutoSwiftLoaderProps {
  /** Loading state - when true, loader is visible */
  loading?: boolean;
  /** Loader variant determines the presentation style */
  variant?: LoaderVariant;
  /** Size of the loader elements */
  size?: LoaderSize;
  /** Custom loading text */
  text?: string;
  /** Additional text to show below main text */
  subText?: string;
  /** Show the Auto Swift branding */
  showBranding?: boolean;
  /** Show animated background */
  showAnimatedBackground?: boolean;
  /** Custom container style */
  containerStyle?: StyleProp<ViewStyle>;
  /** Custom text style */
  textStyle?: StyleProp<TextStyle>;
  /** Overlay background color (for overlay variant) */
  overlayColor?: string;
  /** Children to render (for inline variant) */
  children?: React.ReactNode;
}

export const AutoSwiftLoader: React.FC<AutoSwiftLoaderProps> = ({
  loading = true,
  variant = 'default',
  size = 'medium',
  text = 'Loading...',
  subText,
  showBranding = true,
  showAnimatedBackground = false,
  containerStyle,
  textStyle,
  overlayColor = 'rgba(255, 255, 255, 0.95)',
  children,
}) => {
  // Animation values
  const rotationValue = useSharedValue(0);
  const scaleValue = useSharedValue(1);
  const fadeValue = useSharedValue(0);
  const pulseValue = useSharedValue(1);
  const waveValue = useSharedValue(0);

  // Start animations when component mounts
  useEffect(() => {
    if (loading) {
      // Rotation animation for spinner
      rotationValue.value = withRepeat(
        withTiming(360, { duration: 2000, easing: Easing.linear }),
        -1,
        false
      );

      // Scale animation for breathing effect
      scaleValue.value = withRepeat(
        withSequence(
          withTiming(1.1, { duration: 1000, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 1000, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        false
      );

      // Fade in
      fadeValue.value = withTiming(1, { duration: 300 });

      // Pulse animation for brand elements
      pulseValue.value = withRepeat(
        withSequence(
          withTiming(1.2, { duration: 800, easing: Easing.inOut(Easing.ease) }),
          withTiming(1, { duration: 800, easing: Easing.inOut(Easing.ease) })
        ),
        -1,
        false
      );

      // Wave animation for background
      waveValue.value = withRepeat(
        withTiming(1, { duration: 3000, easing: Easing.inOut(Easing.ease) }),
        -1,
        true
      );
    } else {
      fadeValue.value = withTiming(0, { duration: 200 });
    }
  }, [loading]);

  // Animated styles
  const animatedContainer = useAnimatedStyle(() => ({
    opacity: fadeValue.value,
    transform: [{ scale: interpolate(scaleValue.value, [1, 1.1], [1, 1.02]) }],
  }));

  const animatedSpinner = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotationValue.value}deg` }],
  }));

  const animatedBrand = useAnimatedStyle(() => ({
    transform: [{ scale: pulseValue.value }],
  }));

  const animatedWave = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(waveValue.value, [0, 1], [-50, 50]) },
      { translateY: interpolate(waveValue.value, [0, 1], [-20, 20]) },
    ],
    opacity: interpolate(waveValue.value, [0, 0.5, 1], [0.3, 0.7, 0.3]),
  }));

  // Size configurations
  const sizeConfig = {
    small: {
      spinner: 24,
      container: 60,
      text: 14,
      brand: 18,
    },
    medium: {
      spinner: 36,
      container: 80,
      text: 16,
      brand: 24,
    },
    large: {
      spinner: 48,
      container: 100,
      text: 18,
      brand: 32,
    },
  };

  const config = sizeConfig[size];

  if (!loading) return children ? <>{children}</> : null;

  // Render spinner component
  const renderSpinner = () => (
    <Animated.View style={[animatedSpinner, { width: config.spinner, height: config.spinner }]}>
      <View style={[styles.spinnerContainer, { width: config.spinner, height: config.spinner }]}>
        <ActivityIndicator
          size={size === 'small' ? 'small' : 'large'}
          color="#007AFF"
        />
        {showBranding && (
          <View style={[styles.spinnerRing, { width: config.spinner, height: config.spinner }]} />
        )}
      </View>
    </Animated.View>
  );

  // Render brand logo/text
  const renderBranding = () => {
    if (!showBranding) return null;

    return (
      <Animated.View style={[styles.brandContainer, animatedBrand]}>
        <View style={styles.logoContainer}>
          <Text style={[styles.autoText, { fontSize: config.brand }]}>Auto</Text>
          <LinearGradient
            colors={['#007AFF', '#0051D0']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.swiftBackground}
          >
            <Text style={[styles.swiftText, { fontSize: config.brand }]}>Swift</Text>
          </LinearGradient>
        </View>
        <View style={styles.underline} />
      </Animated.View>
    );
  };

  // Render animated background
  const renderAnimatedBackground = () => {
    if (!showAnimatedBackground) return null;

    return (
      <View style={styles.backgroundContainer}>
        <Animated.View style={[styles.waveCircle, styles.wave1, animatedWave]} />
        <Animated.View style={[styles.waveCircle, styles.wave2, animatedWave]} />
        <Animated.View style={[styles.waveCircle, styles.wave3, animatedWave]} />
      </View>
    );
  };

  // Render based on variant
  switch (variant) {
    case 'fullscreen':
      return (
        <Animated.View style={[styles.fullscreenContainer, animatedContainer]}>
          {renderAnimatedBackground()}
          <View style={styles.contentContainer}>
            {renderBranding()}
            <View style={styles.spacer} />
            {renderSpinner()}
            <View style={styles.spacer} />
            <Text style={[styles.loadingText, { fontSize: config.text }, textStyle]}>
              {text}
            </Text>
            {subText && (
              <Text style={[styles.subText, { fontSize: config.text - 2 }]}>
                {subText}
              </Text>
            )}
          </View>
        </Animated.View>
      );

    case 'overlay':
      return (
        <>
          {children}
          <Animated.View
            style={[
              styles.overlayContainer,
              { backgroundColor: overlayColor },
              animatedContainer
            ]}
          >
            <View style={[styles.overlayContent, { minHeight: config.container }]}>
              {renderSpinner()}
              <Text style={[styles.loadingText, { fontSize: config.text }, textStyle]}>
                {text}
              </Text>
              {subText && (
                <Text style={[styles.subText, { fontSize: config.text - 2 }]}>
                  {subText}
                </Text>
              )}
            </View>
          </Animated.View>
        </>
      );

    case 'inline':
      return (
        <View style={containerStyle}>
          {children}
          {loading && (
            <Animated.View style={[styles.inlineContainer, animatedContainer]}>
              <View style={styles.inlineContent}>
                {renderSpinner()}
                <Text style={[styles.loadingText, { fontSize: config.text }, textStyle]}>
                  {text}
                </Text>
              </View>
            </Animated.View>
          )}
        </View>
      );

    case 'minimal':
      return (
        <Animated.View style={[styles.minimalContainer, containerStyle, animatedContainer]}>
          <ActivityIndicator size={size === 'small' ? 'small' : 'large'} color="#007AFF" />
          <Text style={[styles.minimalText, { fontSize: config.text - 2 }, textStyle]}>
            {text}
          </Text>
        </Animated.View>
      );

    default: // 'default'
      return (
        <Animated.View style={[styles.defaultContainer, containerStyle, animatedContainer]}>
          <View style={[styles.defaultContent, { minHeight: config.container }]}>
            {showBranding && size !== 'small' && renderBranding()}
            {renderSpinner()}
            <Text style={[styles.loadingText, { fontSize: config.text }, textStyle]}>
              {text}
            </Text>
            {subText && (
              <Text style={[styles.subText, { fontSize: config.text - 2 }]}>
                {subText}
              </Text>
            )}
          </View>
        </Animated.View>
      );
  }
};

const styles = StyleSheet.create({
  // Fullscreen variant
  fullscreenContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  contentContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },

  // Overlay variant
  overlayContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
  },
  overlayContent: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 32,
    paddingVertical: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },

  // Default variant
  defaultContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
  },
  defaultContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  // Inline variant
  inlineContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  inlineContent: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  // Minimal variant
  minimalContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  minimalText: {
    marginLeft: 8,
    color: '#666666',
    fontWeight: '500',
  },

  // Spinner styles
  spinnerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  spinnerRing: {
    position: 'absolute',
    borderWidth: 2,
    borderColor: 'transparent',
    borderTopColor: '#007AFF',
    borderRadius: 100,
  },

  // Brand styles
  brandContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  autoText: {
    fontWeight: '700',
    color: '#333333',
    letterSpacing: 1,
  },
  swiftBackground: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    marginLeft: 4,
  },
  swiftText: {
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 1,
  },
  underline: {
    height: 2,
    width: '120%',
    backgroundColor: '#007AFF',
    marginTop: 4,
    borderRadius: 1,
  },

  // Text styles
  loadingText: {
    color: '#333333',
    fontWeight: '600',
    textAlign: 'center',
    marginTop: 12,
  },
  subText: {
    color: '#666666',
    fontWeight: '400',
    textAlign: 'center',
    marginTop: 4,
    lineHeight: 20,
  },

  // Spacing
  spacer: {
    height: 16,
  },

  // Animated background
  backgroundContainer: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  waveCircle: {
    position: 'absolute',
    borderRadius: 100,
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
  },
  wave1: {
    width: 200,
    height: 200,
    top: '20%',
    left: '10%',
  },
  wave2: {
    width: 150,
    height: 150,
    top: '60%',
    right: '15%',
  },
  wave3: {
    width: 100,
    height: 100,
    top: '40%',
    left: '70%',
  },
});

export default AutoSwiftLoader;