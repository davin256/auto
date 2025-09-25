import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface CategoryCardProps {
  category: {
    id: string;
    name: string;
    icon: string;
    description: string;
    sample_items: string[];
  };
  showAddButton?: boolean;
  onCategoryPress?: (categoryId: string) => void;
  onAddListingPress?: (categoryId: string) => void;
}

const colors = {
  white: '#ffffff',
  darkGray: '#333333',
  gray: '#666666',
  accent: '#007AFF',
  lightGray: '#f8f9fa',
};

export const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  showAddButton = false,
  onCategoryPress,
  onAddListingPress,
}) => {
  const router = useRouter();
  const renderIcon = (key: string) => {
    switch (key) {
      case 'parts': return '🧩';
      case 'services': return '🛠️';
      case 'mobile': return '🚐';
      case 'body_paint': return '🎨';
      case 'towing': return '🚚';
      case 'diagnostics': return '🔎';
      case 'accessories': return '🧰';
      case 'insurance': return '🛡️';
      default: return '🔧';
    }
  };

  const handleCategoryPress = () => {
    if (onCategoryPress) {
      onCategoryPress(category.id);
    } else {
      router.push(`/category/${category.id}` as any);
    }
  };

  const handleAddListingPress = () => {
    if (onAddListingPress) {
      onAddListingPress(category.id);
    } else {
      router.push('/provider/create-listing' as any);
    }
  };

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={handleCategoryPress}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>{renderIcon(category.icon)}</Text>
        </View>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>{category.name}</Text>
          <Text style={styles.description} numberOfLines={2}>
            {category.description}
          </Text>
        </View>
      </View>

      <View style={styles.samplesContainer}>
        {category.sample_items.slice(0, 3).map((item, index) => (
          <View key={index} style={styles.sampleItem}>
            <View style={styles.bullet} />
            <Text style={styles.sampleText}>{item}</Text>
          </View>
        ))}
        {category.sample_items.length > 3 && (
          <Text style={styles.moreText}>
            +{category.sample_items.length - 3} more
          </Text>
        )}
      </View>

      <View style={styles.footer}>
        <Text style={styles.viewAllText}>View all →</Text>
        {showAddButton && (
          <TouchableOpacity
            style={styles.addButton}
            onPress={handleAddListingPress}
          >
            <Text style={styles.addButtonText}>+ Add Listing</Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    backgroundColor: colors.lightGray,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 24,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.darkGray,
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: colors.gray,
    lineHeight: 20,
  },
  samplesContainer: {
    marginBottom: 16,
  },
  sampleItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  bullet: {
    width: 4,
    height: 4,
    backgroundColor: colors.accent,
    borderRadius: 2,
    marginRight: 8,
  },
  sampleText: {
    fontSize: 14,
    color: colors.gray,
    flex: 1,
  },
  moreText: {
    fontSize: 12,
    color: colors.accent,
    fontWeight: '600',
    marginTop: 4,
    marginLeft: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  viewAllText: {
    fontSize: 14,
    color: colors.accent,
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: colors.accent,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addButtonText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
});
