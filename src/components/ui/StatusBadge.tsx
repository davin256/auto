import React from 'react';
import { View, Text, StyleSheet, StyleProp, ViewStyle, TextStyle } from 'react-native';

export interface StatusBadgeProps {
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'active' | 'inactive' | string;
  variant?: 'default' | 'small' | 'large';
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  customColors?: {
    bg: string;
    text: string;
  };
}

const getStatusColors = (status: string) => {
  switch (status.toLowerCase()) {
    case 'pending':
      return {
        bg: '#FEF3C7', // yellow-100
        text: '#D97706', // yellow-600
      };
    case 'confirmed':
    case 'active':
      return {
        bg: '#DBEAFE', // blue-100
        text: '#2563EB', // blue-600
      };
    case 'completed':
      return {
        bg: '#D1FAE5', // green-100
        text: '#059669', // green-600
      };
    case 'cancelled':
    case 'inactive':
      return {
        bg: '#FEE2E2', // red-100
        text: '#DC2626', // red-600
      };
    default:
      return {
        bg: '#F3F4F6', // gray-100
        text: '#6B7280', // gray-500
      };
  }
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  variant = 'default',
  style,
  textStyle,
  customColors,
}) => {
  const colors = customColors || getStatusColors(status);
  const capitalizedStatus = status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <View
      style={[
        styles.container,
        styles[variant],
        { backgroundColor: colors.bg },
        style,
      ]}
    >
      <Text
        style={[
          styles.text,
          styles[`${variant}Text`],
          { color: colors.text },
          textStyle,
        ]}
      >
        {capitalizedStatus}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 6,
    alignSelf: 'flex-start',
    justifyContent: 'center',
    alignItems: 'center',
  },
  default: {
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  small: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  large: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  text: {
    fontWeight: '600',
  },
  defaultText: {
    fontSize: 12,
  },
  smallText: {
    fontSize: 10,
  },
  largeText: {
    fontSize: 14,
  },
});