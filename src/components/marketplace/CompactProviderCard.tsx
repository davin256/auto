import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

type ProviderInfo = {
  id?: string;
  user_id?: string;
  full_name?: string;
  business_name?: string;
  email?: string;
  city?: string;
  rating?: number;
  price?: number;
  avatar_url?: string;
};

interface Props {
  provider: ProviderInfo;
  onPress?: () => void;
  right?: React.ReactNode;
}

const colors = {
  white: '#ffffff',
  darkGray: '#1f2937',
  gray: '#6b7280',
  accent: '#007AFF',
  border: '#e5e7eb',
};

export const CompactProviderCard: React.FC<Props> = ({ provider, onPress, right }) => {
  const name = provider.business_name || provider.full_name || 'Provider';
  const subtitle = provider.city || provider.email || '';
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <Image
        source={provider.avatar_url ? { uri: provider.avatar_url } : require('@/assets/images/default-avatar.png')}
        style={styles.avatar}
      />
      <View style={styles.center}>
        <Text style={styles.name} numberOfLines={1}>{name}</Text>
        {!!subtitle && <Text style={styles.meta} numberOfLines={1}>{subtitle}</Text>}
        {typeof provider.rating === 'number' && (
          <Text style={styles.meta}>★ {provider.rating.toFixed(1)}</Text>
        )}
      </View>
      <View style={styles.right}>
        {typeof provider.price === 'number' && (
          <Text style={styles.price}>UGX {Number(provider.price).toLocaleString()}</Text>
        )}
        {right}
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
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 10,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  center: {
    flex: 1,
    minWidth: 0,
  },
  name: {
    fontSize: 14,
    fontWeight: '700',
    color: colors.darkGray,
  },
  meta: {
    fontSize: 12,
    color: colors.gray,
  },
  right: {
    marginLeft: 8,
    alignItems: 'flex-end',
  },
  price: {
    color: colors.accent,
    fontSize: 13,
    fontWeight: '700',
  },
});

export default CompactProviderCard;

