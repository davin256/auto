import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
  Platform,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { supabase } from '@/src/services/supabase';
import { useAuth } from '@/src/hooks/useAuth';
import { CategoryCard, ListingCard, CompactListingCard } from '@/src/components/marketplace';
import type { Category, Listing } from '@/src/types/models';
import { listCategories } from '@/src/services/marketplace/api';
import { listingService } from '@/src/services/listingService';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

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

export default function HomeScreen() {
  const router = useRouter();
  const { user, userRole } = useAuth();
  const isProvider = userRole === 'provider';
  const [loading, setLoading] = useState(true);
  const [fullName, setFullName] = useState<string>('');
  const [featuredListings, setFeaturedListings] = useState<Listing[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    const fetchUserData = async () => {
      setLoading(true);
      try {
        if (user?.id) {
          const { data: userData } = await supabase
            .from('users')
            .select('full_name')
            .eq('id', user.id)
            .single();
          setFullName(userData?.full_name || '');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchUserData();
  }, [user]);

  useEffect(() => {
    (async () => {
      const [catsRes, featsRes] = await Promise.all([
        listCategories(),
        listingService.getFeaturedListings(6),
      ]);
      setCategories(catsRes.data || []);
      setFeaturedListings((featsRes.success ? featsRes.data : []) || []);
    })();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>
            {fullName ? `Welcome${isProvider ? ' back' : ''}, ${fullName.split(' ')[0]}!` : 'Welcome!'}
          </Text>
          <Text style={styles.subGreeting}>
            {isProvider ? 'Manage your business' : 'Find auto solutions'}
          </Text>
        </View>

        {/* Provider Quick Actions */}
        {isProvider && (
          <View style={styles.providerActions}>
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.actionGrid}>
              <TouchableOpacity 
                style={styles.actionCard}
                onPress={() => router.push('/provider/create-listing' as any)}
              >
                <Text style={styles.actionIcon}>➕</Text>
                <Text style={styles.actionLabel}>Add Listing</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.actionCard}
                onPress={() => router.push('/provider/analytics' as any)}
              >
                <Text style={styles.actionIcon}>📊</Text>
                <Text style={styles.actionLabel}>Analytics</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.actionCard}
                onPress={() => router.push('/(tabs)/notifications-screen' as any)}
              >
                <Text style={styles.actionIcon}>💬</Text>
                <Text style={styles.actionLabel}>Messages</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.actionCard}
                onPress={() => router.push('/(tabs)/profile' as any)}
              >
                <Text style={styles.actionIcon}>⭐</Text>
                <Text style={styles.actionLabel}>Reviews</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Featured Listings Section */}
        {featuredListings.length > 0 && (
          <View style={styles.featuredSection}>
            <Text style={styles.sectionTitle}>Featured Listings</Text>
            <Text style={styles.sectionSubtitle}>Popular services & parts</Text>
            
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.featuredGrid}>
                {featuredListings.map((listing) => (
                  <View key={listing.id} style={styles.featuredCard}>
                    <CompactListingCard listing={listing} />
                  </View>
                ))}
              </View>
            </ScrollView>
          </View>
        )}

        {/* Categories Section */}
        <View style={styles.categoriesSection}>
          <Text style={styles.sectionTitle}>Browse Categories</Text>
          <Text style={styles.sectionSubtitle}>Find parts, services & solutions</Text>
          
          <View style={styles.categoriesGrid}>
            {categories.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                showAddButton={isProvider}
                onCategoryPress={(categoryId) => router.push(`/category/${categoryId}` as any)}
                onAddListingPress={() => router.push('/provider/create-listing' as any)}
              />
            ))}
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerTitle}>AUTO SWIFT</Text>
          <Text style={styles.footerSubtitle}>Your Automotive Marketplace</Text>
          <Text style={styles.footerCopyright}>
            © 2025 Auto Swift. All rights reserved.
          </Text>
        </View>
      </ScrollView>

      {/* Floating Add Button for Providers */}
      {isProvider && (
        <TouchableOpacity
          style={styles.floatingButton}
          onPress={() => router.push('/provider/create-listing' as any)}
          activeOpacity={0.8}
        >
          <Text style={styles.floatingButtonText}>+</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: colors.gray,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  greeting: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.darkGray,
    marginBottom: 6,
  },
  subGreeting: {
    fontSize: 16,
    color: colors.gray,
  },
  providerActions: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.darkGray,
    marginBottom: 16,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 20,
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: (SCREEN_WIDTH - 60) / 4,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  actionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.darkGray,
    textAlign: 'center',
  },
  featuredSection: {
    padding: 20,
  },
  featuredGrid: {
    flexDirection: 'row',
    paddingRight: 20,
  },
  featuredCard: {
    width: SCREEN_WIDTH * 0.8,
    marginRight: 16,
  },
  categoriesSection: {
    padding: 20,
  },
  categoriesGrid: {
    gap: 16,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  floatingButtonText: {
    fontSize: 28,
    color: colors.white,
    fontWeight: '300',
    lineHeight: 28,
  },
  footer: {
    alignItems: 'center',
    padding: 40,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
    marginTop: 20,
  },
  footerTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: colors.darkGray,
    marginBottom: 4,
  },
  footerSubtitle: {
    fontSize: 14,
    color: colors.darkGray,
    fontWeight: '600',
    marginBottom: 16,
  },
  footerCopyright: {
    fontSize: 12,
    color: colors.gray,
  },
});
