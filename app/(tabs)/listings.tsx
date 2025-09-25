import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/src/hooks/useAuth';
import type { Listing } from '@/src/types/models';
import { ListingCard } from '@/src/components/marketplace/ListingCard';
import { listListingsByProvider, deleteListing as deleteListingApi } from '@/src/services/marketplace/api';

const colors = {
  primary: '#f5f5f5',
  secondary: '#ffffff',
  gray: '#666666',
  lightGray: '#b0b0b0',
  darkGray: '#333333',
  white: '#ffffff',
  black: '#000000',
  accent: '#007AFF',
  success: '#27AE60',
  warning: '#F39C12',
  danger: '#E74C3C',
};

export default function ListingsScreen() {
  const router = useRouter();
  const { user, userRole, loading: authLoading } = useAuth();
  const isProvider = userRole === 'provider';
  
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState('active');
  

  // Redirect non-providers after auth resolved
  useEffect(() => {
    if (!authLoading && !isProvider) {
      router.replace('/(tabs)' as any);
    }
  }, [isProvider, authLoading]);

  useEffect(() => {
    fetchListings();
  }, [user, selectedTab]);

  const fetchListings = async () => {
    if (!user?.id) return;
    
    setLoading(true);
    try {
      const response = await listListingsByProvider(user.id);

      if (!response.error && response.data) {
        // Filter by selected tab
        const filteredListings = response.data.filter((listing: { status: string }) =>
          selectedTab === 'all' || listing.status === selectedTab
        );
        setListings(filteredListings);
      } else {
        console.error('Failed to fetch listings:', response.error);
        setListings([]);
      }
    } catch (error) {
      console.error('Error fetching listings:', error);
      setListings([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteListing = (listingId: string) => {
    Alert.alert(
      'Delete Listing',
      'Are you sure you want to delete this listing?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            try {
              const { error } = await deleteListingApi(listingId);
              if (!error) {
                // Remove from local state
                setListings(prev => prev.filter(listing => listing.id !== listingId));
                Alert.alert('Success', 'Listing deleted successfully');
              } else {
                Alert.alert('Error', error || 'Failed to delete listing');
              }
            } catch (error) {
              Alert.alert('Error', 'Failed to delete listing');
            }
          }
        },
      ]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return colors.success;
      case 'paused': return colors.warning;
      case 'pending': return colors.accent;
      case 'rejected': return colors.danger;
      default: return colors.gray;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return '🟢';
      case 'paused': return '🟡';
      case 'pending': return '🔵';
      case 'rejected': return '🔴';
      default: return '⚫';
    }
  };

  if (authLoading) {
    return null;
  }

  if (!isProvider) {
    return (
      <View style={styles.redirectContainer}>
        <Text style={styles.redirectText}>Provider access only</Text>
      </View>
    );
  }

  const tabs = [
    { id: 'active', name: 'Active', count: listings.filter(l => l.status === 'active').length },
    { id: 'paused', name: 'Paused', count: listings.filter(l => l.status === 'paused').length },
    { id: 'pending', name: 'Pending', count: listings.filter(l => l.status === 'pending').length },
    { id: 'all', name: 'All', count: listings.length },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>My Listings</Text>
          <Text style={styles.subtitle}>Manage your services & parts</Text>
        </View>

        {/* Overview Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {listings.filter(l => l.status === 'active').length}
            </Text>
            <Text style={styles.statLabel}>Active</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {listings.reduce((sum, l) => sum + l.views, 0)}
            </Text>
            <Text style={styles.statLabel}>Total Views</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {listings.reduce((sum, l) => sum + l.contacts, 0)}
            </Text>
            <Text style={styles.statLabel}>Contacts</Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={() => router.push('/provider/create-listing' as any)}
          >
            <Text style={styles.primaryButtonText}>+ Add New Listing</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>Bulk Actions</Text>
          </TouchableOpacity>
        </View>

        {/* Tab Navigation */}
        <View style={styles.tabsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.tabsRow}>
              {tabs.map((tab) => (
                <TouchableOpacity
                  key={tab.id}
                  style={[
                    styles.tab,
                    selectedTab === tab.id && styles.tabActive
                  ]}
                  onPress={() => setSelectedTab(tab.id)}
                >
                  <Text style={[
                    styles.tabText,
                    selectedTab === tab.id && styles.tabTextActive
                  ]}>
                    {tab.name}
                  </Text>
                  <View style={styles.tabBadge}>
                    <Text style={styles.tabBadgeText}>{tab.count}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Listings */}
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.accent} />
            <Text style={styles.loadingText}>Loading listings...</Text>
          </View>
        ) : listings.length > 0 ? (
          <View style={styles.listingsContainer}>
            {listings.map((listing) => (
              <View key={listing.id} style={styles.listingCard}>
                <View style={styles.listingHeader}>
                  <View style={styles.listingTitleContainer}>
                    <Text style={styles.listingTitle}>{listing.title}</Text>
                    <View style={styles.statusContainer}>
                      <Text style={styles.statusIcon}>{getStatusIcon(listing.status)}</Text>
                      <Text style={[styles.statusText, { color: getStatusColor(listing.status) }]}>
                        {listing.status.charAt(0).toUpperCase() + listing.status.slice(1)}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.listingPrice}>
                    {listing.price ? `$${listing.price}` : (listing.price_type === 'quote' ? 'Quote' : 'Price on request')}
                  </Text>
                </View>

                <Text style={styles.listingDescription}>{listing.description}</Text>

                <View style={styles.listingStats}>
                  <View style={styles.statItem}>
                    <Text style={styles.statIcon}>👁️</Text>
                    <Text style={styles.statText}>{listing.views} views</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statIcon}>💬</Text>
                    <Text style={styles.statText}>{listing.contacts} contacts</Text>
                  </View>
                  <View style={styles.statItem}>
                    <Text style={styles.statIcon}>📅</Text>
                    <Text style={styles.statText}>{new Date(listing.created_at).toLocaleDateString()}</Text>
                  </View>
                </View>

                <View style={styles.listingActions}>
                  <TouchableOpacity 
                    style={styles.actionButton}
                    onPress={() => router.push(`/listing/${listing.id}` as any)}
                  >
                    <Text style={styles.actionButtonText}>View</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={styles.actionButton}
                    onPress={() => router.push(`/provider/edit-listing/${listing.id}` as any)}
                  >
                    <Text style={styles.actionButtonText}>Edit</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity style={styles.actionButton}>
                    <Text style={styles.actionButtonText}>Analytics</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity 
                    style={[styles.actionButton, { backgroundColor: colors.danger }]}
                    onPress={() => handleDeleteListing(listing.id)}
                  >
                    <Text style={[styles.actionButtonText, { color: colors.white }]}>Delete</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>📝</Text>
            <Text style={styles.emptyTitle}>No listings yet</Text>
            <Text style={styles.emptyText}>
              Create your first listing to start attracting customers
            </Text>
            <TouchableOpacity 
              style={styles.emptyButton}
              onPress={() => {router.push('/provider/create-listing' as any); console.log('kita');}}
            >
              <Text style={styles.emptyButtonText}>Create First Listing</Text>
            </TouchableOpacity>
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
  redirectContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
  },
  redirectText: {
    fontSize: 18,
    color: colors.gray,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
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
  statsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.accent,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.gray,
    textAlign: 'center',
  },
  actionsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  primaryButton: {
    flex: 1,
    backgroundColor: colors.accent,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  primaryButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    flex: 1,
    backgroundColor: colors.white,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  secondaryButtonText: {
    color: colors.darkGray,
    fontSize: 16,
    fontWeight: '600',
  },
  tabsContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  tabsRow: {
    flexDirection: 'row',
    paddingRight: 20,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  tabActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  tabText: {
    fontSize: 14,
    color: colors.gray,
    fontWeight: '500',
    marginRight: 8,
  },
  tabTextActive: {
    color: colors.white,
  },
  tabBadge: {
    backgroundColor: colors.lightGray,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
    minWidth: 20,
    alignItems: 'center',
  },
  tabBadgeText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.darkGray,
  },
  loadingContainer: {
    alignItems: 'center',
    padding: 40,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: colors.gray,
  },
  listingsContainer: {
    paddingHorizontal: 20,
  },
  listingCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 4,
  },
  listingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  listingTitleContainer: {
    flex: 1,
    marginRight: 12,
  },
  listingTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.darkGray,
    marginBottom: 6,
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIcon: {
    fontSize: 12,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  listingPrice: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.accent,
  },
  listingDescription: {
    fontSize: 14,
    color: colors.gray,
    lineHeight: 20,
    marginBottom: 16,
  },
  listingStats: {
    flexDirection: 'row',
    marginBottom: 16,
    gap: 20,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 14,
    marginRight: 6,
  },
  statText: {
    fontSize: 12,
    color: colors.gray,
    fontWeight: '500',
  },
  listingActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.darkGray,
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.darkGray,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: colors.gray,
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  emptyButton: {
    backgroundColor: colors.accent,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  emptyButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});
