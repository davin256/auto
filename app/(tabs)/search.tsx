import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/src/hooks/useAuth';
import type { Listing } from '@/src/types/models';
import type { Category, SearchFilters } from '@/src/types/models';
import { CompactListingCard } from '@/src/components/marketplace';
import { searchService } from '@/src/services/searchService';
import { listingService } from '@/src/services/listingService';
import { listCategories } from '@/src/services/marketplace/api';

const colors = {
  primary: '#f5f5f5',
  secondary: '#ffffff',
  gray: '#666666',
  lightGray: '#b0b0b0',
  darkGray: '#333333',
  white: '#ffffff',
  black: '#000000',
  accent: '#007AFF',
};

export default function SearchScreen() {
  const router = useRouter();
  const { userRole } = useAuth();
  const isProvider = userRole === 'provider';
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<Listing[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredListings, setFeaturedListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(false);
  const [filtersExpanded, setFiltersExpanded] = useState(false);
  const [filters, setFilters] = useState<SearchFilters & { priceRange: string }>({
    categoryId: 'all',
    priceRange: 'all',
    location: 'all',
    priceMin: undefined,
    priceMax: undefined,
  });
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [lastQuery, setLastQuery] = useState('');

  // Using Supabase directly for search and categories

  // Sample search suggestions
  const popularSearches = [
    'Oil Change', 'Brake Pads', 'Battery Replacement', 'Tire Service',
    'Engine Repair', 'Air Filter', 'Transmission Service', 'Diagnostic'
  ];

  // Price range options
  const priceRanges = [
    { id: 'all', name: 'All Prices', min: undefined, max: undefined },
    { id: '0-50000', name: 'Under UGX 50,000', min: 0, max: 50000 },
    { id: '50000-100000', name: 'UGX 50,000 - UGX 100,000', min: 50000, max: 100000 },
    { id: '100000-200000', name: 'UGX 100,000 - UGX 200,000', min: 100000, max: 200000 },
    { id: '200000+', name: 'Over UGX 200,000', min: 200000, max: undefined },
  ];

  // Location options (sample data)
  const locations = [
    { id: 'all', name: 'All Locations' },
    { id: 'downtown', name: 'Downtown' },
    { id: 'industrial', name: 'Industrial Park' },
    { id: 'mobile', name: 'Mobile Service' },
  ];

  // Load categories and featured listings to mimic marketplace
  useEffect(() => {
    (async () => {
      const [catsRes, featsRes] = await Promise.all([
        listCategories(),
        listingService.getFeaturedListings(6),
      ]);
      setCategories((catsRes.data || []) as Category[]);
      setFeaturedListings((featsRes.success ? featsRes.data : []) || []);
    })();
  }, []);

  // Chip categories derived from categories + All option
  const chipCategories: Array<Pick<Category, 'id' | 'name'>> = useMemo(() => {
    const base = categories?.map(c => ({ id: c.id, name: c.name })) || [];
    return [{ id: 'all' as any, name: 'All Categories' as any }, ...base];
  }, [categories]);

  const buildSearchFilters = (): SearchFilters => ({
    categoryId: filters.categoryId && filters.categoryId !== 'all' ? (filters.categoryId as string) : undefined,
    priceMin: typeof filters.priceMin === 'number' ? filters.priceMin : undefined,
    priceMax: typeof filters.priceMax === 'number' ? filters.priceMax : undefined,
    location: filters.location && filters.location !== 'all' ? (filters.location as string) : undefined,
  });

  const getEffectiveLimit = (q: string) => (q && q.length >= 2 ? 25 : 10);

  const runSearch = async (q: string, nextPage: number = 1, append: boolean = false) => {
    const normalizedQuery = q && q.length >= 2 ? q : '';
    const effLimit = getEffectiveLimit(normalizedQuery);

    if (append) setLoadingMore(true); else setLoading(true);
    try {
      const sf: SearchFilters = buildSearchFilters();
      const res = await searchService.searchListings(normalizedQuery, sf, nextPage, effLimit);
      if (res.success) {
        const items = res.data?.items || [];
        const newPage = nextPage;
        const newTotal = res.data?.total || items.length;
        const prevLen = append ? searchResults.length : 0;
        setSearchResults(prev => (append ? [...prev, ...items] : items));
        setPage(newPage);
        setLimit(effLimit);
        setTotal(newTotal);
        setHasMore((prevLen + items.length) < newTotal);
        setLastQuery(normalizedQuery);
        if (normalizedQuery) {
          searchService.trackSearchEvent(normalizedQuery, newTotal).catch(() => {});
        }
      } else {
        if (!append) setSearchResults([]);
        setTotal(0);
        setHasMore(false);
      }
    } finally {
      if (append) setLoadingMore(false); else setLoading(false);
    }
  };

  const handlePriceRangeChange = (priceRangeId: string) => {
    const range = priceRanges.find(r => r.id === priceRangeId);
    setFilters((prev: SearchFilters & { priceRange: string }) => ({
      ...prev,
      priceRange: priceRangeId,
      priceMin: range?.min,
      priceMax: range?.max,
    }));
  };

  const handleLocationChange = (locationId: string) => {
    setFilters((prev: SearchFilters & { priceRange: string }) => ({
      ...prev,
      location: locationId === 'all' ? undefined : locationId,
    }));
  };

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      // reset to first page whenever query/filters change
      runSearch(searchQuery, 1, false);
    }, 300);
    return () => clearTimeout(timeoutId);
  }, [searchQuery, filters]);

  const loadMore = async () => {
    if (loading || loadingMore || !hasMore) return;
    await runSearch(lastQuery || searchQuery, page + 1, true);
  };

  // Derive active filter summary for compact display
  const activeFilterSummary = useMemo(() => {
    const items: string[] = [];
    if (filters.categoryId && filters.categoryId !== 'all') {
      const cat = categories.find(c => c.id === filters.categoryId);
      if (cat?.name) items.push(cat.name);
    }
    if (filters.priceRange && filters.priceRange !== 'all') items.push(filters.priceRange);
    if (filters.location && filters.location !== 'all') items.push(String(filters.location));
    return items;
  }, [filters, categories]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        onScroll={(e) => {
          const { layoutMeasurement, contentOffset, contentSize } = (e as any).nativeEvent || {};
          if (!layoutMeasurement || !contentOffset || !contentSize) return;
          const paddingToBottom = 120;
          if (layoutMeasurement.height + contentOffset.y >= contentSize.height - paddingToBottom) {
            loadMore();
          }
        }}
        scrollEventThrottle={16}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Explore Marketplace</Text>
          <Text style={styles.subtitle}>Find parts, services & providers</Text>
        </View>

        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchInputContainer}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search services, parts, providers..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoCorrect={false}
              autoCapitalize="none"
            />
          </View>
        </View>

        {/* Filters */}
        <View style={styles.filtersContainer}>
          <View style={styles.filterBarContainer}>
            <TouchableOpacity style={styles.filterToggle} onPress={() => setFiltersExpanded(v => !v)}>
              <Text style={styles.filterToggleText}>{filtersExpanded ? 'Hide Filters' : 'Show Filters'}</Text>
            </TouchableOpacity>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
              <View style={styles.filtersRow}>
                {activeFilterSummary.length === 0 && (
                  <View style={styles.activeFilterChip}><Text style={styles.activeFilterText}>No filters</Text></View>
                )}
                {activeFilterSummary.map((label, idx) => (
                  <View key={`${label}-${idx}`} style={styles.activeFilterChip}>
                    <Text style={styles.activeFilterText}>{label}</Text>
                  </View>
                ))}
              </View>
            </ScrollView>
          </View>

          {filtersExpanded && (
            <>
              {/* Category Filters */}
              <Text style={styles.filtersTitle}>Category</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
                <View style={styles.filtersRow}>
              {chipCategories.map((category) => (
                <TouchableOpacity
                  key={category.id}
                  style={[
                    styles.filterChip,
                    filters.categoryId === category.id && styles.filterChipActive
                  ]}
                  onPress={() => setFilters((prev: SearchFilters & { priceRange: string }) => ({ ...prev, categoryId: category.id }))}
                >
                  <Text style={[
                    styles.filterChipText,
                    filters.categoryId === category.id && styles.filterChipTextActive
                  ]}>
                    {category.name}
                  </Text>
                </TouchableOpacity>
              ))}
                </View>
              </ScrollView>

              {/* Price Range Filters */}
              <Text style={[styles.filtersTitle, styles.filterTitleSpaced]}>Price Range</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
                <View style={styles.filtersRow}>
                  {priceRanges.map((range) => (
                    <TouchableOpacity
                      key={range.id}
                      style={[
                        styles.filterChip,
                        filters.priceRange === range.id && styles.filterChipActive
                      ]}
                      onPress={() => handlePriceRangeChange(range.id)}
                    >
                      <Text style={[
                        styles.filterChipText,
                        filters.priceRange === range.id && styles.filterChipTextActive
                      ]}>
                        {range.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>

              {/* Location Filters */}
              <Text style={[styles.filtersTitle, styles.filterTitleSpaced]}>Location</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
                <View style={styles.filtersRow}>
                  {locations.map((location) => (
                    <TouchableOpacity
                      key={location.id}
                      style={[
                        styles.filterChip,
                        (filters.location || 'all') === location.id && styles.filterChipActive
                      ]}
                      onPress={() => handleLocationChange(location.id)}
                    >
                      <Text style={[
                        styles.filterChipText,
                        (filters.location || 'all') === location.id && styles.filterChipTextActive
                      ]}>
                        {location.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </ScrollView>
            </>
          )}
        </View>

        {/* Marketplace-like sections when idle */}
        {(!searchQuery || searchQuery.length < 2) && (
          <>
            {featuredListings.length > 0 && (
              <View style={styles.featuredSection}>
                <Text style={styles.sectionTitle}>Featured</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View style={styles.featuredGrid}>
                    {featuredListings.map((listing) => (
                      <View key={listing.id} style={styles.featuredCard}>
                        <CompactListingCard listing={listing} onPress={(id) => router.push(`/listing/${id}` as any)} />
                      </View>
                    ))}
                  </View>
                </ScrollView>
              </View>
            )}
            {categories.length > 0 && (
              <View style={styles.categoriesSection}>
                <Text style={styles.sectionTitle}>Browse Categories</Text>
                {/* Removed subtitle per request */}
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                  <View style={styles.categoriesRow}>
                    {categories.map((category) => (
                      <TouchableOpacity
                        key={category.id}
                        style={styles.categoryChip}
                        onPress={() => router.push(`/category/${category.id}` as any)}
                        activeOpacity={0.85}
                      >
                        <Text style={styles.categoryChipText} numberOfLines={1}>{category.name}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </ScrollView>
              </View>
            )}
          </>
        )}

        {/* Search Results */}
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.accent} />
            <Text style={styles.loadingText}>Searching...</Text>
          </View>
        ) : searchResults.length > 0 ? (
          <View style={styles.resultsContainer}>
            <View style={styles.resultsHeader}>
              <Text style={styles.resultsTitle}>
                {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found
              </Text>
              
            </View>
            {searchResults.map((listing) => (
              <View key={listing.id} style={styles.resultWrapper}>
                <CompactListingCard 
                  listing={listing}
                  onPress={(id) => router.push(`/listing/${id}` as any)}
                />
              </View>
            ))}
            {hasMore && (
              <View style={styles.loadMoreContainer}>
                {loadingMore ? (
                  <ActivityIndicator color={colors.accent} />
                ) : (
                  <TouchableOpacity style={styles.loadMoreButton} onPress={loadMore} activeOpacity={0.85}>
                    <Text style={styles.loadMoreText}>Load more</Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </View>
        ) : searchQuery ? (
          <View style={styles.noResultsContainer}>
            <Text style={styles.noResultsText}>No results found</Text>
            <Text style={styles.noResultsSubtext}>Try different keywords or browse categories</Text>
          </View>
        ) : (
          <View style={styles.suggestionsContainer}>
            <Text style={styles.suggestionsTitle}>Popular Searches</Text>
            <View style={styles.suggestionsGrid}>
              {popularSearches.map((suggestion, index) => (
                <TouchableOpacity
                  key={index}
                  style={styles.suggestionChip}
                  onPress={() => setSearchQuery(suggestion)}
                >
                  <Text style={styles.suggestionText}>{suggestion}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 16,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.darkGray,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 16,
    color: colors.gray,
  },
  searchContainer: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 16,
    paddingHorizontal: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: colors.darkGray,
  },
  filtersContainer: {
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  filtersTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 8,
  },
  filterTitleSpaced: {
    marginTop: 12,
  },
  filterScroll: {
    marginBottom: 2,
  },
  filterBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6,
  },
  filterToggle: {
    backgroundColor: colors.white,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  filterToggleText: {
    fontSize: 14,
    color: colors.darkGray,
    fontWeight: '600',
  },
  filtersRow: {
    flexDirection: 'row',
    paddingRight: 12,
  },
  activeFilterChip: {
    backgroundColor: colors.white,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    marginRight: 6,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  activeFilterText: {
    fontSize: 12,
    color: colors.gray,
    fontWeight: '500',
  },
  filterChip: {
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  filterChipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  filterChipText: {
    fontSize: 14,
    color: colors.gray,
    fontWeight: '500',
  },
  filterChipTextActive: {
    color: colors.white,
  },
  providerInsights: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  insightsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 12,
  },
  insightCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    borderLeftWidth: 4,
    borderLeftColor: colors.accent,
  },
  insightText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 4,
  },
  insightSubtext: {
    fontSize: 12,
    color: colors.gray,
  },
  loadingContainer: {
    alignItems: 'center',
    padding: 32,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: colors.gray,
  },
  resultsContainer: {
    paddingHorizontal: 16,
  },
  resultsHeader: {
    marginBottom: 8,
  },
  resultsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.darkGray,
    marginBottom: 4,
  },
  resultsSubtitle: {
    fontSize: 14,
    color: colors.gray,
    fontStyle: 'italic',
  },
  resultWrapper: {
    marginBottom: 8,
  },
  providerActions: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 6,
    paddingHorizontal: 12,
  },
  analyzeButton: {
    flex: 1,
    backgroundColor: colors.secondary,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: colors.accent,
    alignItems: 'center',
  },
  analyzeButtonText: {
    color: colors.accent,
    fontSize: 12,
    fontWeight: '600',
  },
  resultCard: {
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
    elevation: 2,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    flex: 1,
    marginRight: 12,
  },
  resultPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.accent,
  },
  resultDescription: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 12,
    lineHeight: 20,
  },
  resultFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resultProvider: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.darkGray,
  },
  resultRating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  starIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.darkGray,
  },
  compareButton: {
    flex: 1,
    backgroundColor: colors.accent,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
  },
  compareButtonText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  noResultsContainer: {
    alignItems: 'center',
    padding: 40,
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 8,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: colors.gray,
    textAlign: 'center',
  },
  suggestionsContainer: {
    paddingHorizontal: 20,
  },
  featuredSection: {
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  featuredGrid: {
    flexDirection: 'row',
    paddingRight: 8,
  },
  featuredCard: {
    width: 300,
    marginRight: 8,
  },
  categoriesSection: {
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  categoriesRow: {
    flexDirection: 'row',
    paddingRight: 8,
  },
  categoryChip: {
    backgroundColor: colors.white,
    borderColor: colors.lightGray,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
    marginRight: 6,
  },
  categoryChipText: {
    fontSize: 14,
    color: colors.darkGray,
    fontWeight: '600',
    maxWidth: 200,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.darkGray,
    marginBottom: 6,
  },
  suggestionsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 16,
  },
  suggestionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  suggestionChip: {
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
    elevation: 2,
  },
  suggestionText: {
    fontSize: 14,
    color: colors.darkGray,
    fontWeight: '500',
  },
  loadMoreContainer: {
    alignItems: 'center',
    paddingVertical: 8,
    marginBottom: 8,
  },
  loadMoreButton: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.lightGray,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  loadMoreText: {
    color: colors.darkGray,
    fontSize: 14,
    fontWeight: '600',
  },
});
