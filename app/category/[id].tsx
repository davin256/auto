import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, StatusBar, TouchableOpacity, FlatList } from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import type { Listing } from '@/src/types/models';
import type { Category } from '@/src/types/models';
import { getCategoryById } from '@/src/services/marketplace/api';
import { listingService } from '@/src/services/listingService';
import { CompactListingCard } from '@/src/components/marketplace';

const colors = {
  primary: '#f5f5f5',
  white: '#ffffff',
  darkGray: '#333333',
  gray: '#666666',
  accent: '#007AFF',
};

export default function CategoryBrowseScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState<Category | null>(null);
  const [listings, setListings] = useState<Listing[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const PAGE_SIZE = 10;

  const priceRanges = useMemo(() => ([
    { id: 'all', name: 'All', min: undefined as number | undefined, max: undefined as number | undefined },
    { id: '0-50000', name: 'Under UGX 50,000', min: 0, max: 50000 },
    { id: '50000-100000', name: 'UGX 50,000 - UGX 100,000', min: 50000, max: 100000 },
    { id: '100000-200000', name: 'UGX 100,000 - UGX 200,000', min: 100000, max: 200000 },
    { id: '200000+', name: 'Over UGX 200,000', min: 200000, max: undefined as number | undefined },
  ]), []);
  const [priceRangeId, setPriceRangeId] = useState('all');
  const [locationId, setLocationId] = useState('all');
  const locations = ['all', 'downtown', 'industrial', 'mobile'];

  const loadPage = useCallback(async (reset = false) => {
    if (!id || Array.isArray(id)) return;
    const catId = id as string;
    try {
      if (reset) {
        setLoading(true);
        setPage(1);
      }
      setError(null);
      const range = priceRanges.find(r => r.id === priceRangeId);
      const res = await listingService.searchListings(
        {
          category_id: catId,
          price_min: range?.min,
          price_max: range?.max,
          location: locationId,
          status: 'active',
        } as any,
        reset ? 1 : page,
        PAGE_SIZE
      );
      if (reset) setListings([]);
      const newItems = res.success && res.data ? (res.data.data as Listing[]) : [];
      setListings(prev => (reset ? newItems : [...prev, ...newItems]));
      setHasMore(newItems.length === PAGE_SIZE);
    } catch (e: any) {
      setError(e?.message || 'Failed to load listings');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [id, page, PAGE_SIZE, priceRangeId, locationId, priceRanges]);

  useEffect(() => {
    if (!id || Array.isArray(id)) return;
    (async () => {
      setLoading(true);
      const { data: cat } = await getCategoryById(id as string);
      setCategory(cat || null);
      await loadPage(true);
    })();
  }, [id]);

  useEffect(() => {
    loadPage(true);
  }, [priceRangeId, locationId]);

  useEffect(() => {
    if (page > 1) loadPage(false);
  }, [page]);

  const onEndReached = () => {
    if (!loading && hasMore) setPage(p => p + 1);
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadPage(true);
  };

  if (loading && listings.length === 0) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.grayText}>Loading...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const ListHeader = (
    <View style={styles.header}>
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={styles.backLink}>‹ Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{category?.name || 'Category'}</Text>
      <Text style={styles.subtitle}>{category?.description}</Text>

      <View style={styles.filtersBlock}>
        <Text style={styles.filterTitle}>Price</Text>
        <View style={styles.chipsRow}>
          {priceRanges.map(r => (
            <TouchableOpacity key={r.id} onPress={() => setPriceRangeId(r.id)} style={[styles.chip, priceRangeId === r.id && styles.chipActive]}>
              <Text style={[styles.chipText, priceRangeId === r.id && styles.chipTextActive]}>{r.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={[styles.filterTitle, { marginTop: 10 }]}>Location</Text>
        <View style={styles.chipsRow}>
          {locations.map(loc => (
            <TouchableOpacity key={loc} onPress={() => setLocationId(loc)} style={[styles.chip, locationId === loc && styles.chipActive]}>
              <Text style={[styles.chipText, locationId === loc && styles.chipTextActive]}>{loc === 'all' ? 'All' : loc.charAt(0).toUpperCase() + loc.slice(1)}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: category?.name || 'Category', headerBackTitle: 'Categories' }} />
      <StatusBar barStyle="dark-content" />
      <FlatList
        contentContainerStyle={styles.content}
        data={listings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CompactListingCard listing={item as any} />}
        ListHeaderComponent={ListHeader}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.5}
        refreshing={refreshing}
        onRefresh={onRefresh}
        ListFooterComponent={loading && hasMore ? (
          <View style={{ paddingVertical: 16 }}>
            <ActivityIndicator color={colors.accent} />
          </View>
        ) : null}
        ListEmptyComponent={!loading ? (
          <View style={styles.center}><Text style={styles.grayText}>No listings yet in this category.</Text></View>
        ) : null}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.primary },
  content: { padding: 16, paddingBottom: 32 },
  header: { marginBottom: 12 },
  backLink: { color: colors.accent, fontSize: 16, marginBottom: 6 },
  title: { fontSize: 22, fontWeight: '800', color: colors.darkGray },
  subtitle: { fontSize: 14, color: colors.gray, marginTop: 4 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  grayText: { color: colors.gray },
  errorText: { color: '#E74C3C', fontSize: 16, marginBottom: 10 },
  backBtn: { backgroundColor: colors.accent, paddingHorizontal: 16, paddingVertical: 10, borderRadius: 10 },
  backBtnText: { color: colors.white, fontWeight: '700' },
  filtersBlock: { marginTop: 12 },
  filterTitle: { fontSize: 14, fontWeight: '700', color: colors.darkGray, marginBottom: 8 },
  chipsRow: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 16, backgroundColor: '#eceff5', marginRight: 8, marginBottom: 8 },
  chipActive: { backgroundColor: '#d8e4ff' },
  chipText: { color: colors.gray, fontWeight: '600' },
  chipTextActive: { color: colors.accent },
});
