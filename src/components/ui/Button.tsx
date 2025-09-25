import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  StyleProp,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'gradient' | 'autoswift';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  icon?: React.ReactNode;
  backgroundColor?: string;
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
  textStyle,
  icon,
  backgroundColor,
}) => {
  const getButtonStyles = (): StyleProp<ViewStyle> => {
    const baseStyle: Array<ViewStyle | number> = [styles.button as ViewStyle, (styles as any)[`${size}Button`] as ViewStyle];
    if (fullWidth) baseStyle.push(styles.fullWidth as ViewStyle);
    if (disabled) baseStyle.push(styles.disabled as ViewStyle);

    // For gradient variants, we don't apply background colors here
    if (variant === 'gradient' || variant === 'autoswift') {
      return [...baseStyle, style] as StyleProp<ViewStyle>;
    }

    switch (variant) {
      case 'primary':
        baseStyle.push(styles.primaryButton as ViewStyle);
        break;
      case 'secondary':
        baseStyle.push(styles.secondaryButton as ViewStyle);
        break;
      case 'outline':
        baseStyle.push(styles.outlineButton as ViewStyle);
        break;
      case 'ghost':
        baseStyle.push(styles.ghostButton as ViewStyle);
        break;
      case 'danger':
        baseStyle.push(styles.dangerButton as ViewStyle);
        break;
    }

    if (backgroundColor) {
      baseStyle.push({ backgroundColor } as ViewStyle);
    }
    return [...baseStyle, style] as StyleProp<ViewStyle>;
  };

  const getTextStyles = (): StyleProp<TextStyle> => {
    const baseStyle: Array<TextStyle | number> = [styles.text as TextStyle, (styles as any)[`${size}Text`] as TextStyle];

    switch (variant) {
      case 'primary':
        baseStyle.push(styles.primaryText as TextStyle);
        break;
      case 'secondary':
        baseStyle.push(styles.secondaryText as TextStyle);
        break;
      case 'outline':
        baseStyle.push(styles.outlineText as TextStyle);
        break;
      case 'ghost':
        baseStyle.push(styles.ghostText as TextStyle);
        break;
      case 'danger':
        baseStyle.push(styles.dangerText as TextStyle);
        break;
      case 'gradient':
      case 'autoswift':
        baseStyle.push(styles.gradientText as TextStyle);
        break;
    }

    if (disabled) baseStyle.push(styles.disabledText as TextStyle);

    return [...baseStyle, textStyle] as StyleProp<TextStyle>;
  };

  const renderContent = () => (
    <>
      {loading ? (
        <ActivityIndicator
          size="small"
          color={variant === 'outline' || variant === 'ghost' ? '#0077B6' : 'white'}
        />
      ) : (
        <>
          {icon && <>{icon}</>}
          <Text style={getTextStyles()}>{title}</Text>
        </>
      )}
    </>
  );

  if (variant === 'gradient') {
    return (
      <TouchableOpacity
        style={getButtonStyles()}
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={['#007AFF', '#0051D0']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.gradientButton as ViewStyle, (styles as any)[`${size}Button`] as ViewStyle, fullWidth && (styles.fullWidth as ViewStyle)]}
        >
          {renderContent()}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  if (variant === 'autoswift') {
    return (
      <TouchableOpacity
        style={getButtonStyles()}
        onPress={onPress}
        disabled={disabled || loading}
        activeOpacity={0.8}
      >
        <LinearGradient
          colors={['#007AFF', '#2EC4B6', '#0077B6']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={[styles.gradientButton as ViewStyle, (styles as any)[`${size}Button`] as ViewStyle, fullWidth && (styles.fullWidth as ViewStyle)]}
        >
          {renderContent()}
        </LinearGradient>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={getButtonStyles()}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {renderContent()}
    </TouchableOpacity>
  );
};

// Relax style typing: allow view/text style entries in one sheet
type AnyStyle = ViewStyle | TextStyle;
const styles = StyleSheet.create<Record<string, AnyStyle>>({
  button: {
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  primaryButton: {
    backgroundColor: '#0077B6',
  },
  secondaryButton: {
    backgroundColor: '#2EC4B6',
  },
  outlineButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#0077B6',
  },
  ghostButton: {
    backgroundColor: 'transparent',
  },
  dangerButton: {
    backgroundColor: '#E63946',
  },
  disabled: {
    opacity: 0.5,
  },
  fullWidth: {
    width: '100%',
  },
  text: {
    fontWeight: '600',
  },
  primaryText: {
    color: 'white',
  },
  secondaryText: {
    color: 'white',
  },
  outlineText: {
    color: '#0077B6',
  },
  ghostText: {
    color: '#0077B6',
  },
  dangerText: {
    color: 'white',
  },
  gradientText: {
    color: 'white',
  },
  disabledText: {
    color: '#9CA3AF',
  },
  gradientButton: {
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  smButton: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  mdButton: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  lgButton: {
    paddingVertical: 16,
    paddingHorizontal: 24,
  },
  smText: {
    fontSize: 14,
  },
  mdText: {
    fontSize: 16,
  },
  lgText: {
    fontSize: 18,
  },
});
