import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Alert,
  Platform,
  ActivityIndicator,
  Image,
} from 'react-native';
import { useRouter } from 'expo-router';
import { supabase } from '@/src/services/supabase';
import { useAuth } from '@/src/hooks/useAuth';
import { useMessaging } from '@/src/hooks/useMessaging';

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

export default function ProfileScreen() {
  const router = useRouter();
  const { user, userRole, signOut } = useAuth();
  const isProvider = userRole === 'provider';
  
  // Get unread message count
  const { unreadCount } = useMessaging({
    enableRealtime: true,
    autoMarkAsRead: false
  });
  
  const [loading, setLoading] = useState(true);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [providerProfile, setProviderProfile] = useState<any>(null);
  const [providerStats, setProviderStats] = useState({
    rating: 0,
    listingsCount: 0,
    reviewsCount: 0,
    totalEarnings: 0
  });
  const [statsLoading, setStatsLoading] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  useEffect(() => {
    fetchUserProfile();
    setAvatarError(false); // Reset avatar error when user changes
  }, [user]);

  const fetchUserProfile = async () => {
    setLoading(true);
    try {
      if (user?.id) {
        // Fetch user data
        const { data: userData } = await supabase
          .from('users')
          .select('*')
          .eq('id', user.id)
          .single();
        
        setUserProfile(userData);

        // Fetch provider profile if user is a provider
        if (isProvider) {
          await fetchProviderData();
        }
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProviderData = async () => {
    if (!user?.id) return;
    
    setStatsLoading(true);
    try {
      // Fetch provider profile
      const { data: providerData } = await supabase
        .from('provider_profiles')
        .select('*')
        .eq('user_id', user.id)
        .single();
      
      setProviderProfile(providerData);

      // Fetch provider statistics
      await Promise.all([
        fetchListingsCount(),
        fetchReviewsStats(),
        fetchEarningsStats()
      ]);

    } catch (error) {
      console.error('Error fetching provider data:', error);
    } finally {
      setStatsLoading(false);
    }
  };

  const fetchListingsCount = async () => {
    if (!user?.id) return;
    
    try {
      const { count } = await supabase
        .from('listings')
        .select('*', { count: 'exact', head: true })
        .eq('provider_id', user.id)
        .eq('status', 'active');
      
      setProviderStats(prev => ({ ...prev, listingsCount: count || 0 }));
    } catch (error) {
      console.error('Error fetching listings count:', error);
    }
  };

  const fetchReviewsStats = async () => {
    if (!user?.id) return;
    
    try {
      // Get reviews count and average rating
      const { data: reviews } = await supabase
        .from('reviews')
        .select('rating')
        .eq('provider_id', user.id);

      if (reviews && reviews.length > 0) {
        const totalRating = reviews.reduce((sum, review) => sum + (review.rating || 0), 0);
        const averageRating = totalRating / reviews.length;
        
        setProviderStats(prev => ({
          ...prev,
          rating: Math.round(averageRating * 10) / 10, // Round to 1 decimal
          reviewsCount: reviews.length
        }));
      }
    } catch (error) {
      console.error('Error fetching reviews stats:', error);
    }
  };

  const fetchEarningsStats = async () => {
    if (!user?.id) return;
    
    try {
      // This would depend on your earnings/payments structure
      // For now, we'll leave it as 0 until you have a payments table
      // const { data: earnings } = await supabase
      //   .from('payments')
      //   .select('amount')
      //   .eq('provider_id', user.id)
      //   .eq('status', 'completed');
      
      // if (earnings) {
      //   const total = earnings.reduce((sum, payment) => sum + (payment.amount || 0), 0);
      //   setProviderStats(prev => ({ ...prev, totalEarnings: total }));
      // }
    } catch (error) {
      console.error('Error fetching earnings stats:', error);
    }
  };

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Sign Out', 
          style: 'destructive',
          onPress: async () => {
            await signOut();
            router.replace('/welcome' as any);
          }
        },
      ]
    );
  };

  const handleItemPress = (label: string) => {
    switch (label) {
      case 'Personal Information':
        router.push('/account' as any);
        break;
      case 'Privacy & Security':
        router.push('/security' as any);
        break;
      case 'Notifications':
        router.push('/notification-settings' as any);
        break;
      case 'Payment Methods':
        router.push('/payments' as any);
        break;
      case 'Business Profile':
        router.push('/provider/business-profile' as any);
        break;
      case 'Analytics':
        router.push('/provider/analytics' as any);
        break;
      case 'Documents':
        router.push('/provider/documents' as any);
        break;
      case 'Help Center':
        router.push('/support/help' as any);
        break;
      case 'Terms of Service':
        router.push('/legal/terms' as any);
        break;
      case 'Privacy Policy':
        router.push('/legal/privacy' as any);
        break;
      case 'About':
        router.push('/legal/about' as any);
        break;
      case 'Messages':
        console.log('💬 Profile: Messages menu item clicked');
        console.log('💬 Profile: Navigating to /conversation');
        router.push('/conversation' as any);
        break;
      default:
        break;
    }
  };

  // Alias used by menu items
  const handleMenuPress = (label: string) => handleItemPress(label);

  const profileSections = [
    {
      title: 'Account',
      items: [
        { icon: '💬', label: 'Messages', onPress: () => handleMenuPress('Messages'), badge: unreadCount > 0 ? unreadCount : undefined },
        { icon: '👤', label: 'Personal Information', onPress: () => {} },
        { icon: '🔒', label: 'Privacy & Security', onPress: () => {} },
        { icon: '🔔', label: 'Notifications', onPress: () => {} },
        { icon: '💳', label: 'Payment Methods', onPress: () => {} },
      ]
    },
    {
      title: 'Business',
      items: isProvider ? [
        { icon: '🏢', label: 'Business Profile', onPress: () => {} },
        { icon: '📊', label: 'Analytics', onPress: () => {} },
        { icon: '💰', label: 'Subscription', onPress: () => router.push('/(tabs)/earnings' as any) },
        { icon: '📄', label: 'Documents', onPress: () => {} },
      ] : []
    },
    {
      title: 'Support',
      items: [
        { icon: '❓', label: 'Help Center', onPress: () => {} },
        { icon: '💬', label: 'Contact Support', onPress: () => {} },
        { icon: '⭐', label: 'Rate App', onPress: () => {} },
        { icon: '📱', label: 'Share App', onPress: () => {} },
      ]
    },
    {
      title: 'Legal',
      items: [
        { icon: '📜', label: 'Terms of Service', onPress: () => {} },
        { icon: '🔐', label: 'Privacy Policy', onPress: () => {} },
        { icon: '📋', label: 'About', onPress: () => {} },
      ]
    }
  ];

  const renderSkeletonLoader = () => (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header Skeleton */}
        <View style={styles.header}>
          <View style={styles.profileImageContainer}>
            <View style={[styles.profileImage, styles.skeletonBox]} />
          </View>
          
          <View style={[styles.skeletonBox, { width: 160, height: 20, marginBottom: 8 }]} />
          <View style={[styles.skeletonBox, { width: 200, height: 16, marginBottom: 20 }]} />
          
          {isProvider && (
            <View style={[styles.providerStats, { justifyContent: 'center' }]}>
              <ActivityIndicator size="small" color={colors.accent} />
            </View>
          )}
        </View>

        {/* Sections Skeleton */}
        {[1, 2, 3].map((section) => (
          <View key={section} style={styles.section}>
            <View style={[styles.skeletonBox, { width: 100, height: 14, marginBottom: 12 }]} />
            <View style={styles.sectionContent}>
              {[1, 2, 3].map((item) => (
                <View key={item} style={styles.profileItem}>
                  <View style={[styles.skeletonBox, { width: 20, height: 20, marginRight: 16 }]} />
                  <View style={[styles.skeletonBox, { flex: 1, height: 16 }]} />
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );

  if (loading) {
    return renderSkeletonLoader();
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.profileImageContainer}>
            <View style={styles.profileImage}>
              {userProfile?.avatar_url && !avatarError ? (
                <Image 
                  source={{ uri: userProfile.avatar_url }}
                  style={styles.avatarImage}
                  onError={(error) => {
                    console.warn('Failed to load avatar image:', error.nativeEvent.error);
                    setAvatarError(true);
                  }}
                  onLoad={() => {
                    setAvatarError(false); // Reset error state on successful load
                  }}
                />
              ) : (
                <View style={styles.avatarFallback}>
                  <Text style={styles.profileInitial}>
                    {userProfile?.full_name?.charAt(0)?.toUpperCase() || 'U'}
                  </Text>
                </View>
              )}
            </View>
            {isProvider && providerProfile && (
              <View style={styles.providerBadge}>
                <Text style={styles.providerBadgeText}>
                  {providerProfile.verification_status === 'verified' ? '✓' : 'PRO'}
                </Text>
              </View>
            )}
          </View>
          
          <Text style={styles.userName}>
            {userProfile?.full_name || 'User Name'}
          </Text>
          <Text style={styles.userEmail}>{userProfile?.email}</Text>
          
          {isProvider ? (
            <View style={styles.providerStats}>
              {statsLoading ? (
                <ActivityIndicator size="small" color={colors.accent} />
              ) : (
                <>
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>
                      {providerStats.rating > 0 ? providerStats.rating.toFixed(1) : '—'}
                    </Text>
                    <Text style={styles.statLabel}>Rating</Text>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{providerStats.listingsCount}</Text>
                    <Text style={styles.statLabel}>Listings</Text>
                  </View>
                  <View style={styles.statDivider} />
                  <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{providerStats.reviewsCount}</Text>
                    <Text style={styles.statLabel}>Reviews</Text>
                  </View>
                </>
              )}
            </View>
          ) : (
            <TouchableOpacity 
              style={styles.becomeProviderButton}
              onPress={() => router.push('/provider/upgrade' as any)}
            >
              <Text style={styles.becomeProviderIcon}>🚀</Text>
              <View style={styles.becomeProviderTextContainer}>
                <Text style={styles.becomeProviderTitle}>Become a Provider</Text>
                <Text style={styles.becomeProviderSubtitle}>Start earning with your skills</Text>
              </View>
              <Text style={styles.becomeProviderArrow}>→</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Profile Sections */}
        {profileSections.map((section) => (
          section.items.length > 0 && (
            <View key={section.title} style={styles.section}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <View style={styles.sectionContent}>
                {section.items.map((item, index) => (
                  <TouchableOpacity
                    key={item.label}
                    style={[
                      styles.profileItem,
                      index === section.items.length - 1 && styles.profileItemLast
                    ]}
                    onPress={() => handleItemPress(item.label)}
                  >
                    <Text style={styles.profileIcon}>{item.icon}</Text>
                    <Text style={styles.profileLabel}>{item.label}</Text>
                    <View style={styles.profileItemRight}>
                      {(item as any).badge && (
                        <View style={styles.badge}>
                          <Text style={styles.badgeText}>{(item as any).badge}</Text>
                        </View>
                      )}
                      <Text style={styles.profileArrow}>→</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          )
        ))}

        {/* Provider Benefits (for clients) */}
        {!isProvider && (
          <View style={styles.benefitsContainer}>
            <Text style={styles.benefitsTitle}>Provider Benefits</Text>
            <View style={styles.benefitsList}>
              <View style={styles.benefitItem}>
                <Text style={styles.benefitIcon}>💰</Text>
                <Text style={styles.benefitText}>Earn money from your services</Text>
              </View>
              <View style={styles.benefitItem}>
                <Text style={styles.benefitIcon}>📈</Text>
                <Text style={styles.benefitText}>Business analytics & insights</Text>
              </View>
              <View style={styles.benefitItem}>
                <Text style={styles.benefitIcon}>⭐</Text>
                <Text style={styles.benefitText}>Build your reputation</Text>
              </View>
              <View style={styles.benefitItem}>
                <Text style={styles.benefitIcon}>🎯</Text>
                <Text style={styles.benefitText}>Reach more customers</Text>
              </View>
            </View>
          </View>
        )}

        {/* App Version */}
        <View style={styles.versionContainer}>
          <Text style={styles.versionText}>Version 1.0.3</Text>
          <Text style={styles.versionSubtext}>Auto Swift Marketplace</Text>
        </View>

        {/* Sign Out Button */}
        <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
          <Text style={styles.signOutIcon}>🚪</Text>
          <Text style={styles.signOutText}>Sign Out</Text>
        </TouchableOpacity>

        {/* Footer Spacing */}
        <View style={styles.footerSpacing} />
      </ScrollView>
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
    alignItems: 'center',
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    backgroundColor: colors.white,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  profileImageContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  profileImage: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 40,
  },
  avatarFallback: {
    width: '100%',
    height: '100%',
    borderRadius: 40,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInitial: {
    fontSize: 32,
    fontWeight: '700',
    color: colors.white,
  },
  providerBadge: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    backgroundColor: colors.success,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  providerBadgeText: {
    color: colors.white,
    fontSize: 10,
    fontWeight: '700',
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.darkGray,
    marginBottom: 4,
  },
  userEmail: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 20,
  },
  providerStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.accent,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: colors.gray,
    fontWeight: '500',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: colors.lightGray,
    marginHorizontal: 20,
  },
  becomeProviderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.accent,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderRadius: 16,
    width: '100%',
  },
  becomeProviderIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  becomeProviderTextContainer: {
    flex: 1,
  },
  becomeProviderTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.white,
    marginBottom: 2,
  },
  becomeProviderSubtitle: {
    fontSize: 12,
    color: colors.white,
    opacity: 0.8,
  },
  becomeProviderArrow: {
    fontSize: 18,
    color: colors.white,
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.gray,
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  sectionContent: {
    backgroundColor: colors.white,
    borderRadius: 16,
    overflow: 'hidden',
  },
  profileItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary,
  },
  profileItemLast: {
    borderBottomWidth: 0,
  },
  profileIcon: {
    fontSize: 18,
    marginRight: 16,
    width: 20,
  },
  profileLabel: {
    flex: 1,
    fontSize: 16,
    color: colors.darkGray,
    fontWeight: '500',
  },
  profileItemRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badge: {
    backgroundColor: colors.accent,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginRight: 8,
    minWidth: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: colors.white,
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },
  profileArrow: {
    fontSize: 16,
    color: colors.gray,
  },
  benefitsContainer: {
    marginHorizontal: 20,
    marginTop: 24,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
  },
  benefitsTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.darkGray,
    marginBottom: 16,
    textAlign: 'center',
  },
  benefitsList: {
    gap: 12,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  benefitIcon: {
    fontSize: 16,
    marginRight: 12,
  },
  benefitText: {
    flex: 1,
    fontSize: 14,
    color: colors.gray,
    fontWeight: '500',
  },
  versionContainer: {
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 32,
  },
  versionText: {
    fontSize: 12,
    color: colors.gray,
    fontWeight: '500',
  },
  versionSubtext: {
    fontSize: 10,
    color: colors.lightGray,
    marginTop: 2,
  },
  signOutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 20,
    marginTop: 24,
    backgroundColor: colors.white,
    paddingVertical: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.danger,
  },
  signOutIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  signOutText: {
    fontSize: 16,
    color: colors.danger,
    fontWeight: '600',
  },
  footerSpacing: {
    height: 40,
  },
  skeletonBox: {
    backgroundColor: colors.lightGray,
    opacity: 0.3,
    borderRadius: 8,
  },
});
