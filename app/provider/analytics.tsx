import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Dimensions,
  StatusBar,
  Platform,
} from 'react-native';
import { useAuth } from '@/src/hooks/useAuth';
import { supabase } from '@/src/services/supabase';
import { useRouter } from 'expo-router';
import { HeaderWithBack } from '@/src/components/navigation/HeaderWithBack';
import { notificationService } from '@/src/services/notificationService';
import { ProviderService } from '@/src/services/ProviderService';
import type { NotificationAnalytics } from '@/src/types/notifications';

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
  success: '#27AE60',
  warning: '#F39C12',
  danger: '#E74C3C',
};

export default function ProviderAnalyticsScreen() {
  const { user } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [analytics, setAnalytics] = useState({
    totalViews: 0,
    totalContacts: 0,
    totalListings: 0,
    activeListings: 0,
    conversionRate: 0,
    topPerformingListing: null as any,
    recentActivity: [] as any[]
  });
  const [notificationAnalytics, setNotificationAnalytics] = useState<NotificationAnalytics | null>(null);
  const [ratingStats, setRatingStats] = useState<{ average: number; count: number }>({ average: 0, count: 0 });
  const [availabilitySummary, setAvailabilitySummary] = useState<{ openDays: number; timeOffDays: number; bookedDays: number }>({ openDays: 0, timeOffDays: 0, bookedDays: 0 });
  const [next7, setNext7] = useState<Array<{ date: string; label: string; bookings: number }>>([]);

  const periods = [
    { id: 'week', name: 'This Week' },
    { id: 'month', name: 'This Month' },
    { id: 'year', name: 'This Year' },
  ];

  useEffect(() => {
    if (user?.id) {
      fetchAnalytics();
    }
  }, [user?.id, selectedPeriod]);

  const fetchAnalytics = async () => {
    if (!user?.id) return;
    
    setLoading(true);
    try {
      // Fetch basic provider stats
      const [
        { data: listings },
        { data: profile },
        { count: totalListings },
        { count: activeListings }
      ] = await Promise.all([
        supabase
          .from('listings')
          .select('id, title, views, contacts, created_at')
          .eq('provider_id', user.id)
          .order('views', { ascending: false })
          .limit(10),
        supabase
          .from('provider_profiles')
          .select('*')
          .eq('user_id', user.id)
          .single(),
        supabase
          .from('listings')
          .select('*', { count: 'exact', head: true })
          .eq('provider_id', user.id),
        supabase
          .from('listings')
          .select('*', { count: 'exact', head: true })
          .eq('provider_id', user.id)
          .eq('status', 'active')
      ]);

      // Calculate totals
      const totalViews = listings?.reduce((sum, listing) => sum + (listing.views || 0), 0) || 0;
      const totalContacts = listings?.reduce((sum, listing) => sum + (listing.contacts || 0), 0) || 0;
      const conversionRate = totalViews > 0 ? ((totalContacts / totalViews) * 100) : 0;
      const topPerformingListing = listings?.[0] || null;

      // Generate recent activity (mock data for now)
      const recentActivity = [
        { type: 'view', description: 'Your "Oil Change Service" was viewed 5 times', time: '2 hours ago', icon: '👀' },
        { type: 'contact', description: 'New message from client about brake service', time: '4 hours ago', icon: '💬' },
        { type: 'listing', description: 'Your listing "Tire Rotation" went live', time: '1 day ago', icon: '🚀' },
        { type: 'view', description: 'Your profile was viewed 12 times', time: '2 days ago', icon: '📊' },
      ];

      setAnalytics({
        totalViews,
        totalContacts,
        totalListings: totalListings || 0,
        activeListings: activeListings || 0,
        conversionRate: Math.round(conversionRate * 10) / 10,
        topPerformingListing,
        recentActivity
      });

      // Fetch notification analytics (CTR/Open)
      try {
        const notif = await notificationService.getNotificationAnalytics(user.id);
        setNotificationAnalytics(notif);
      } catch (e) {
        console.warn('Failed to load notification analytics', e);
      }

      // Availability summary for current month and next 7 days
      try {
        const { data: pp } = await supabase
          .from('provider_profiles')
          .select('id')
          .eq('user_id', user.id)
          .single();
        if (pp?.id) {
          const svc = new ProviderService();
          const now = new Date();
          const month = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
          const cal = await svc.getProviderCalendar(pp.id, month);
          if (cal.success && cal.data) {
            const days = cal.data.days || [];
            let openDays = 0, timeOffDays = 0, bookedDays = 0;
            for (const d of days) {
              if (d.time_off) timeOffDays++;
              if (d.available && !d.time_off) openDays++;
              if ((d.bookings || 0) > 0) bookedDays++;
            }
            setAvailabilitySummary({ openDays, timeOffDays, bookedDays });

            const todayStr = new Date().toISOString().slice(0, 10);
            const next = days
              .filter(d => d.date >= todayStr)
              .slice(0, 7)
              .map(d => ({
                date: d.date,
                label: d.time_off ? 'Off' : (d.available ? 'Open' : 'Closed'),
                bookings: d.bookings || 0,
              }));
            setNext7(next);
          }
        }
      } catch (e) {
        console.warn('Failed to load availability summary', e);
      }

      // Fetch rating aggregation for provider
      try {
        const { data: providerReviews, error: reviewsError } = await supabase
          .from('reviews')
          .select('rating')
          .eq('provider_id', user.id);
        if (!reviewsError && Array.isArray(providerReviews)) {
          const count = providerReviews.length;
          const sum = providerReviews.reduce((acc: number, r: any) => acc + (Number(r.rating) || 0), 0);
          const avg = count > 0 ? Math.round((sum / count) * 10) / 10 : 0;
          setRatingStats({ average: avg, count });
        }
      } catch (e) {
        console.warn('Failed to load rating stats', e);
      }

    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  // Quick action handlers
  const handleQuickAction = (action: string) => {
    switch (action) {
      case 'create-listing':
        router.push('/provider/create-listing');
        break;
      case 'view-reports':
        // Stay on current analytics page
        break;
      case 'edit-profile':
        router.push('/provider/business-profile');
        break;
      case 'messages':
        // router.push('/(tabs)/notifications'); // Navigate to messages/notifications
        alert('TODO: Navigate to messages/notifications');
        break;
      default:
        break;
    }
  };

  const renderMetricCard = (title: string, value: string | number, subtitle?: string, color?: string, icon?: string) => (
    <View style={styles.metricCard}>
      <View style={styles.metricHeader}>
        <Text style={styles.metricTitle}>{title}</Text>
        {icon && <Text style={styles.metricIcon}>{icon}</Text>}
      </View>
      <Text style={[styles.metricValue, { color: color || colors.accent }]}>
        {value}
      </Text>
      {subtitle && <Text style={styles.metricSubtitle}>{subtitle}</Text>}
    </View>
  );

  const renderActivityItem = (item: any, index: number) => (
    <View key={index} style={styles.activityItem}>
      <Text style={styles.activityIcon}>{item.icon}</Text>
      <View style={styles.activityContent}>
        <Text style={styles.activityDescription}>{item.description}</Text>
        <Text style={styles.activityTime}>{item.time}</Text>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.loadingText}>Loading analytics...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <HeaderWithBack 
        title="Analytics Dashboard" 
        onBack={() => router.back()}
      />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.subtitle}>Track your business performance</Text>
        </View>

        {/* Period Selector */}
        <View style={styles.periodSelector}>
          {periods.map((period) => (
            <TouchableOpacity
              key={period.id}
              style={[
                styles.periodButton,
                selectedPeriod === period.id && styles.periodButtonActive
              ]}
              onPress={() => setSelectedPeriod(period.id)}
            >
              <Text style={[
                styles.periodButtonText,
                selectedPeriod === period.id && styles.periodButtonTextActive
              ]}>
                {period.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Key Metrics */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Key Metrics</Text>
          <View style={styles.metricsGrid}>
            {renderMetricCard(
              'Total Views',
              analytics.totalViews.toLocaleString(),
              'Profile & listing views',
              colors.accent,
              '👀'
            )}
            {renderMetricCard(
              'Contacts',
              analytics.totalContacts.toLocaleString(),
              'Messages & inquiries',
              colors.success,
              '💬'
            )}
            {renderMetricCard(
              'Conversion Rate',
              `${analytics.conversionRate}%`,
              'Views to contacts',
              colors.warning,
              '📈'
            )}
            {renderMetricCard(
              'Active Listings',
              `${analytics.activeListings}/${analytics.totalListings}`,
              'Published services',
              colors.darkGray,
              '📋'
            )}
            {renderMetricCard(
              'CTR',
              `${notificationAnalytics?.clickThroughRate ?? 0}%`,
              'Notification click rate',
              colors.accent,
              'dY"?'
            )}
            {renderMetricCard(
              'Avg Rating',
              `${ratingStats.average} ⭐`,
              `${ratingStats.count} reviews`,
              colors.success,
              'dY"^'
            )}
          </View>
        </View>

        {/* Availability Summary */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Availability</Text>
          <View style={styles.metricsGrid}>
            {renderMetricCard('Open Days', availabilitySummary.openDays, 'This month', colors.success)}
            {renderMetricCard('Time Off', availabilitySummary.timeOffDays, 'This month', colors.danger)}
            {renderMetricCard('Booked Days', availabilitySummary.bookedDays, 'This month', colors.accent)}
          </View>

          {next7.length > 0 && (
            <View style={[styles.topListingCard, { marginTop: 12 }]}> 
              <Text style={[styles.topListingTitle, { marginBottom: 8 }]}>Next 7 days</Text>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {next7.map((d) => (
                  <View key={d.date} style={styles.nextDayChip}>
                    <Text style={styles.nextDayText}>{new Date(d.date).toLocaleDateString(undefined, { weekday: 'short' })}</Text>
                    <Text style={styles.nextDayLabel}>{d.label}</Text>
                    <Text style={styles.nextDayMeta}>{d.bookings} bkgs</Text>
                  </View>
                ))}
              </View>
              <TouchableOpacity onPress={() => router.push('/(provider)/calendar' as any)} style={{ marginTop: 10 }}>
                <Text style={{ color: colors.accent, fontWeight: '600' }}>Open full calendar</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Top Performing Listing */}
        {analytics.topPerformingListing && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Top Performing Listing</Text>
            <View style={styles.topListingCard}>
              <View style={styles.topListingHeader}>
                <Text style={styles.topListingTitle}>
                  {analytics.topPerformingListing.title}
                </Text>
                <Text style={styles.topListingBadge}>🏆 Best</Text>
              </View>
              <View style={styles.topListingStats}>
                <View style={styles.topListingStat}>
                  <Text style={styles.topListingStatNumber}>
                    {analytics.topPerformingListing.views || 0}
                  </Text>
                  <Text style={styles.topListingStatLabel}>Views</Text>
                </View>
                <View style={styles.topListingStat}>
                  <Text style={styles.topListingStatNumber}>
                    {analytics.topPerformingListing.contacts || 0}
                  </Text>
                  <Text style={styles.topListingStatLabel}>Contacts</Text>
                </View>
              </View>
            </View>
          </View>
        )}

        {/* Recent Activity */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.activityContainer}>
            {analytics.recentActivity.map(renderActivityItem)}
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActionsGrid}>
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => handleQuickAction('create-listing')}
            >
              <Text style={styles.quickActionIcon}>📝</Text>
              <Text style={styles.quickActionText}>Create Listing</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => handleQuickAction('view-reports')}
            >
              <Text style={styles.quickActionIcon}>📊</Text>
              <Text style={styles.quickActionText}>View Reports</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => handleQuickAction('edit-profile')}
            >
              <Text style={styles.quickActionIcon}>💼</Text>
              <Text style={styles.quickActionText}>Edit Profile</Text>
            </TouchableOpacity>
            {/* <TouchableOpacity 
              style={styles.quickActionCard}
              onPress={() => handleQuickAction('messages')}
            >
              <Text style={styles.quickActionIcon}>💬</Text>
              <Text style={styles.quickActionText}>Messages</Text>
            </TouchableOpacity> */}
          </View>
        </View>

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
    padding: 20,
    backgroundColor: colors.white,
  },
  subtitle: {
    fontSize: 16,
    color: colors.gray,
  },
  periodSelector: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: colors.white,
    gap: 8,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: colors.primary,
  },
  periodButtonActive: {
    backgroundColor: colors.accent,
  },
  periodButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.gray,
  },
  periodButtonTextActive: {
    color: colors.white,
  },
  section: {
    marginTop: 16,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.darkGray,
    marginBottom: 16,
  },
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  metricCard: {
    flex: 1,
    minWidth: (SCREEN_WIDTH - 52) / 2,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  metricTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.gray,
  },
  metricIcon: {
    fontSize: 16,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  metricSubtitle: {
    fontSize: 12,
    color: colors.lightGray,
  },
  topListingCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  topListingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  topListingTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.darkGray,
    flex: 1,
  },
  topListingBadge: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.warning,
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  topListingStats: {
    flexDirection: 'row',
    gap: 24,
  },
  topListingStat: {
    alignItems: 'center',
  },
  topListingStatNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.accent,
    marginBottom: 2,
  },
  topListingStatLabel: {
    fontSize: 12,
    color: colors.gray,
  },
  nextDayChip: {
    backgroundColor: colors.secondary,
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    alignItems: 'center',
    minWidth: 80,
  },
  nextDayText: { fontSize: 12, color: colors.darkGray, fontWeight: '700' },
  nextDayLabel: { fontSize: 12, color: colors.gray },
  nextDayMeta: { fontSize: 11, color: colors.lightGray },
  activityContainer: {
    backgroundColor: colors.white,
    borderRadius: 12,
    overflow: 'hidden',
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary,
  },
  activityIcon: {
    fontSize: 20,
    marginRight: 16,
    width: 24,
    textAlign: 'center',
  },
  activityContent: {
    flex: 1,
  },
  activityDescription: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.darkGray,
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 12,
    color: colors.gray,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickActionCard: {
    flex: 1,
    minWidth: (SCREEN_WIDTH - 52) / 2,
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
  quickActionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  quickActionText: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.darkGray,
    textAlign: 'center',
  },
  footerSpacing: {
    height: 40,
  },
});
