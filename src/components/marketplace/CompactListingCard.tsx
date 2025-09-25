import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';

type CompactListing = {
  id: string;
  title: string;
  price?: number;
  price_type: 'fixed' | 'negotiable' | 'quote';
  location?: string | { [key: string]: any };
  images?: string[];
  provider?: {
    business_name?: string;
    rating?: number;
  };
};

interface Props {
  listing: CompactListing;
  onPress?: (listingId: string) => void;
}

const colors = {
  white: '#ffffff',
  darkGray: '#1f2937',
  gray: '#6b7280',
  accent: '#007AFF',
  border: '#e5e7eb',
};

export const CompactListingCard: React.FC<Props> = ({ listing, onPress }) => {
  const router = useRouter();

  const handlePress = () => {
    if (onPress) return onPress(listing.id);
    router.push(`/listing/${listing.id}` as any);
  };

  const priceLabel = (() => {
    if (!listing.price) return listing.price_type === 'quote' ? 'Get Quote' : '—';
    const formatted = `UGX ${Number(listing.price).toLocaleString()}`;
    return listing.price_type === 'negotiable' ? `${formatted}` : formatted;
  })();

  const locationText = typeof listing.location === 'string'
    ? listing.location
    : (listing.location as any)?.address || (listing.location as any)?.city || '';

  const thumb = listing.images && listing.images[0];

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress} activeOpacity={0.85}>
      <View style={styles.left}>
        {thumb ? (
          <Image source={{ uri: thumb }} style={styles.image} resizeMode="cover" />
        ) : (
          <View style={styles.placeholder}>
            <Text style={styles.placeholderText}>{listing.title?.slice(0, 1)?.toUpperCase() || 'A'}</Text>
          </View>
        )}
      </View>

      <View style={styles.center}>
        <Text style={styles.title} numberOfLines={1}>{listing.title}</Text>
        {!!locationText && (
          <Text style={styles.meta} numberOfLines={1}>{locationText}</Text>
        )}
        {!!listing.provider?.business_name && (
          <Text style={styles.meta} numberOfLines={1}>{listing.provider.business_name}</Text>
        )}
      </View>

      <View style={styles.right}>
        <Text style={styles.price} numberOfLines={1}>{priceLabel}</Text>
        {typeof listing.provider?.rating === 'number' && (
          <Text style={styles.rating}>★ {listing.provider.rating.toFixed(1)}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  left: {
    width: 56,
    height: 56,
    borderRadius: 8,
    overflow: 'hidden',
    marginRight: 10,
    backgroundColor: '#f3f4f6',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: colors.gray,
    fontWeight: '700',
    fontSize: 16,
  },
  center: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    color: colors.darkGray,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 2,
  },
  meta: {
    color: colors.gray,
    fontSize: 12,
  },
  right: {
    marginLeft: 8,
    alignItems: 'flex-end',
  },
  price: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '700',
    maxWidth: 110,
  },
  rating: {
    marginTop: 2,
    color: colors.gray,
    fontSize: 12,
  },
});

export default CompactListingCard;

