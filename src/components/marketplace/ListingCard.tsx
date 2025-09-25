import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface ListingCardProps {
  listing: {
    id: string;
    title: string;
    description: string;
    price?: number;
    price_type: 'fixed' | 'negotiable' | 'quote';
    location?: string | { [key: string]: any };
    views: number;
    contacts: number;
    images?: string[];
    provider?: {
      business_name: string;
      rating: number;
      total_reviews: number;
    };
  };
  onPress?: (listingId: string) => void;
  showStats?: boolean;
  compact?: boolean;
}

const colors = {
  white: '#ffffff',
  darkGray: '#333333',
  gray: '#666666',
  accent: '#007AFF',
  lightGray: '#f8f9fa',
  success: '#28a745',
  warning: '#ffc107',
};

export const ListingCard: React.FC<ListingCardProps> = ({
  listing,
  onPress,
  showStats = false,
  compact = false,
}) => {
  const router = useRouter();

  const handlePress = () => {
    if (onPress) {
      onPress(listing.id);
    } else {
      router.push(`/listing/${listing.id}` as any);
    }
  };

  const formatPrice = () => {
    if (!listing.price) {
      return listing.price_type === 'quote' ? 'Get Quote' : 'Price on request';
    }
    
    const formattedPrice = `UGX ${listing.price.toLocaleString()}`;
    return listing.price_type === 'negotiable' ? `${formattedPrice} (negotiable)` : formattedPrice;
  };

  const getPriceColor = () => {
    if (!listing.price || listing.price_type === 'quote') {
      return colors.accent;
    }
    return colors.success;
  };

  // Normalize location for display
  const safeListing = {
    ...listing,
    location: typeof listing.location === 'string'
      ? listing.location
      : (listing.location as any)?.address || (listing.location as any)?.city || undefined,
  } as typeof listing;

  return (
    <TouchableOpacity
      style={[styles.card, compact && styles.compactCard]}
      onPress={handlePress}
      activeOpacity={0.8}
    >
      {listing.images && listing.images.length > 0 && (
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: listing.images[0] }}
            style={styles.image}
            resizeMode="cover"
          />
          {listing.images.length > 1 && (
            <View style={styles.imageCount}>
              <Text style={styles.imageCountText}>+{listing.images.length - 1}</Text>
            </View>
          )}
        </View>
      )}

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title} numberOfLines={compact ? 1 : 2}>
            {listing.title}
          </Text>
          <Text style={[styles.price, { color: getPriceColor() }]}>
            {formatPrice()}
          </Text>
        </View>

        <Text style={styles.description} numberOfLines={compact ? 2 : 3}>
          {listing.description}
        </Text>

        {listing.location && (
          <View style={styles.locationContainer}>
            <Text style={styles.locationIcon}>📍</Text>
            <Text style={styles.location}>
              {typeof listing.location === 'string'
                ? listing.location
                : (listing.location as any)?.address || (listing.location as any)?.city || ''}
            </Text>
          </View>
        )}

        {listing.provider && (
          <View style={styles.providerContainer}>
            <Text style={styles.providerName}>{listing.provider.business_name}</Text>
            <View style={styles.ratingContainer}>
              <Text style={styles.rating}>⭐ {listing.provider.rating.toFixed(1)}</Text>
              <Text style={styles.reviews}>({listing.provider.total_reviews})</Text>
            </View>
          </View>
        )}

        {showStats && (
          <View style={styles.stats}>
            <View style={styles.stat}>
              <Text style={styles.statIcon}>👁️</Text>
              <Text style={styles.statText}>{listing.views} views</Text>
            </View>
            <View style={styles.stat}>
              <Text style={styles.statIcon}>💬</Text>
              <Text style={styles.statText}>{listing.contacts} contacts</Text>
            </View>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    overflow: 'hidden',
  },
  compactCard: {
    marginBottom: 12,
  },
  imageContainer: {
    height: 180,
    position: 'relative',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageCount: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  imageCountText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  content: {
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.darkGray,
    flex: 1,
    marginRight: 12,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
  },
  description: {
    fontSize: 14,
    color: colors.gray,
    lineHeight: 20,
    marginBottom: 12,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  locationIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  location: {
    fontSize: 12,
    color: colors.gray,
  },
  providerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  providerName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.darkGray,
    flex: 1,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.warning,
    marginRight: 4,
  },
  reviews: {
    fontSize: 12,
    color: colors.gray,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  statText: {
    fontSize: 12,
    color: colors.gray,
  },
});
