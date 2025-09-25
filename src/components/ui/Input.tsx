import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  StyleProp,
  TouchableOpacity,
  Animated,
} from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';

interface InputProps {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  error?: string;
  style?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  multiline?: boolean;
  numberOfLines?: number;
  keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
  maxLength?: number;
  editable?: boolean;
  onBlur?: () => void;
  onFocus?: () => void;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  required?: boolean;
  touched?: boolean;
  floatingLabel?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconPress?: () => void;
  showCharacterCount?: boolean;
}

export const Input: React.FC<InputProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  error,
  style,
  inputStyle,
  multiline = false,
  numberOfLines = 1,
  keyboardType = 'default',
  maxLength,
  editable = true,
  onBlur,
  onFocus,
  autoCapitalize = 'none',
  required = false,
  touched = false,
  floatingLabel = false,
  leftIcon,
  rightIcon,
  onRightIconPress,
  showCharacterCount = false,
}) => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const animatedIsFocused = useRef(new Animated.Value(value ? 1 : 0)).current;

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  useEffect(() => {
    Animated.timing(animatedIsFocused, {
      toValue: (isFocused || value) ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [isFocused, value]);

  const handleFocus = () => {
    setIsFocused(true);
    onFocus?.();
  };

  const handleBlur = () => {
    setIsFocused(false);
    onBlur?.();
  };

  const hasError = error && touched;
  const borderColor = hasError ? '#EF4444' : isFocused ? '#007AFF' : '#D1D5DB';

  const labelStyle = floatingLabel && label ? {
    position: 'absolute' as const,
    left: leftIcon ? 50 : 16,
    top: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: [18, 8],
    }),
    fontSize: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: [16, 12],
    }),
    color: animatedIsFocused.interpolate({
      inputRange: [0, 1],
      outputRange: ['#9CA3AF', isFocused ? '#007AFF' : '#6B7280'],
    }),
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 4,
    zIndex: 1,
  } : {};

  return (
    <View style={[styles.container, style]}>
      {label && !floatingLabel && (
        <Text style={styles.label}>
          {label}
          {required && <Text style={styles.required}> *</Text>}
        </Text>
      )}

      <View style={[styles.inputContainer, { borderColor }, editable === false && styles.disabled]}>
        {leftIcon && <View style={styles.leftIconContainer}>{leftIcon}</View>}

        <View style={styles.inputWrapper}>
          {floatingLabel && label && (
            <Animated.Text style={[styles.floatingLabel, labelStyle]}>
              {label}
              {required && <Text style={styles.required}> *</Text>}
            </Animated.Text>
          )}

          <TextInput
            style={[
              styles.input,
              !!leftIcon && styles.inputWithLeftIcon,
              !!(rightIcon || secureTextEntry) && styles.inputWithRightIcon,
              !!multiline && styles.multilineInput,
              !!floatingLabel && styles.inputWithFloatingLabel,
              inputStyle,
            ]}
            value={value}
            onChangeText={onChangeText}
            placeholder={floatingLabel && isFocused ? '' : placeholder}
            secureTextEntry={secureTextEntry && !passwordVisible}
            multiline={multiline}
            numberOfLines={multiline ? numberOfLines : undefined}
            keyboardType={keyboardType}
            maxLength={maxLength}
            editable={editable}
            onFocus={handleFocus}
            onBlur={handleBlur}
            autoCapitalize={autoCapitalize}
            placeholderTextColor="#9CA3AF"
          />
        </View>

        {(rightIcon || secureTextEntry) && (
          <View style={styles.rightIconContainer}>
            {rightIcon && (
              <TouchableOpacity
                onPress={onRightIconPress}
                disabled={!onRightIconPress}
                style={styles.iconButton}
              >
                {rightIcon}
              </TouchableOpacity>
            )}
            {secureTextEntry && (
              <TouchableOpacity
                onPress={togglePasswordVisibility}
                style={styles.iconButton}
              >
                {passwordVisible ? (
                  <EyeOff size={20} color="#6B7280" />
                ) : (
                  <Eye size={20} color="#6B7280" />
                )}
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>

      {hasError && <Text style={styles.errorText}>{error}</Text>}

      {showCharacterCount && maxLength && (
        <Text style={styles.characterCount}>
          {value.length}/{maxLength}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
    width: '100%',
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '500',
    color: '#1F2937',
  },
  required: {
    color: '#EF4444',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    backgroundColor: 'white',
    minHeight: 56,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  disabled: {
    backgroundColor: '#F5F5F5',
    opacity: 0.7,
  },
  leftIconContainer: {
    marginLeft: 16,
    marginRight: 12,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightIconContainer: {
    flexDirection: 'row',
    marginRight: 16,
  },
  iconButton: {
    padding: 4,
    marginLeft: 8,
  },
  inputWrapper: {
    flex: 1,
    position: 'relative',
  },
  floatingLabel: {
    position: 'absolute',
    fontWeight: '500',
  },
  input: {
    fontSize: 16,
    color: '#1F2937',
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  inputWithLeftIcon: {
    paddingLeft: 0,
  },
  inputWithRightIcon: {
    paddingRight: 0,
  },
  inputWithFloatingLabel: {
    paddingTop: 20,
    paddingBottom: 8,
  },
  multilineInput: {
    textAlignVertical: 'top',
    minHeight: 80,
    paddingTop: 16,
    paddingBottom: 12,
  },
  errorText: {
    color: '#EF4444',
    fontSize: 12,
    marginTop: 4,
    marginLeft: 16,
    fontWeight: '500',
  },
  characterCount: {
    color: '#9CA3AF',
    fontSize: 12,
    textAlign: 'right',
    marginTop: 4,
    marginRight: 16,
  },
});
