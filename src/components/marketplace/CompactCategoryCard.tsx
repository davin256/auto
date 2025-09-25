import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

type CompactCategory = {
  id: string;
  name: string;
  icon?: string;
};

interface Props {
  category: CompactCategory;
  onPress?: (categoryId: string) => void;
}

const colors = {
  white: '#ffffff',
  darkGray: '#1f2937',
  gray: '#6b7280',
  accent: '#007AFF',
  border: '#e5e7eb',
  chipBg: '#f8fafc',
};

export const CompactCategoryCard: React.FC<Props> = ({ category, onPress }) => {
  const router = useRouter();
  const handlePress = () => {
    if (onPress) return onPress(category.id);
    router.push(`/category/${category.id}` as any);
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.85}>
      <View style={styles.iconWrap}>
        <Text style={styles.iconText}>{category.icon || '🔧'}</Text>
      </View>
      <Text style={styles.name} numberOfLines={1}>{category.name}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  iconWrap: {
    width: 28,
    height: 28,
    borderRadius: 6,
    backgroundColor: colors.chipBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  iconText: {
    fontSize: 14,
  },
  name: {
    flex: 1,
    minWidth: 0,
    color: colors.darkGray,
    fontSize: 14,
    fontWeight: '600',
  },
});

export default CompactCategoryCard;

