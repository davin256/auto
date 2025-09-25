import React from 'react';
import { View, StyleSheet, TouchableOpacity, StyleProp, ViewStyle } from 'react-native';
import { Star } from 'lucide-react-native';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  size?: number;
  color?: string;
  inactiveColor?: string;
  style?: StyleProp<ViewStyle>;
  onRatingChange?: (rating: number) => void;
  readonly?: boolean;
}

export const StarRating: React.FC<StarRatingProps> = ({
  rating,
  maxRating = 5,
  size = 24,
  color = '#FFB803',
  inactiveColor = '#D1D5DB',
  style,
  onRatingChange,
  readonly = false,
}) => {
  const handlePress = (selectedRating: number) => {
    if (!readonly && onRatingChange) {
      onRatingChange(selectedRating);
    }
  };

  return (
    <View style={[styles.container, style]}>
      {[...Array(maxRating)].map((_, index) => {
        const starValue = index + 1;
        const filled = starValue <= rating;

        return (
          <TouchableOpacity
            key={index}
            activeOpacity={readonly ? 1 : 0.7}
            onPress={() => handlePress(starValue)}
            disabled={readonly}
            style={styles.starContainer}
          >
            <Star
              size={size}
              color={filled ? color : inactiveColor}
              fill={filled ? color : 'transparent'}
            />
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starContainer: {
    padding: 2,
  },
});