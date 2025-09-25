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
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/src/hooks/useAuth';
import { getAnalyticsService, getPaymentService, getSubscriptionService } from '@/src/services/EnhancedServiceFactory';
import { ProviderAnalytics } from '@/src/types/enhancedModels';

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
};

export default function EarningsScreen() {
  const router = useRouter();
  const { userRole, loading: authLoading, user } = useAuth();
  const isProvider = userRole === 'provider';
  
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [analyticsData, setAnalyticsData] = useState<ProviderAnalytics | null>(null);
  const [financialData, setFinancialData] = useState<any>(null);
  const [subscriptionData, setSubscriptionData] = useState<any>(null);

  // Redirect non-providers after auth resolved
  useEffect(() => {
    if (!authLoading && !isProvider) {
      router.replace('/(tabs)' as any);
    }
  }, [isProvider, authLoading]);

  useEffect(() => {
    if (isProvider && user?.id) {
      loadEarningsData();
    }
  }, [isProvider, user?.id, selectedPeriod]);

  const loadEarningsData = async () => {
    if (!user?.id) return;
    
    try {
      setLoading(true);
      
      const analyticsService = getAnalyticsService();
      const paymentService = getPaymentService();
      const subscriptionService = getSubscriptionService();
      
      // Load analytics data
      const analyticsRequest = {
        providerId: user.id,
        period: selectedPeriod as 'week' | 'month' | 'year',
        includeFinancials: true,
        includeTopServices: true,
      };
      
      const [analyticsResult, financialResult, subscriptionResult] = await Promise.all([
        analyticsService.getProviderAnalytics(analyticsRequest),
        paymentService.getFinancialSummary(user.id),
        subscriptionService.getCurrentSubscription(user.id),
      ]);
      
      if (analyticsResult.success) {
        setAnalyticsData(analyticsResult.data);
      }
      
      if (financialResult.success) {
        setFinancialData(financialResult.data);
      }
      
      if (subscriptionResult.success) {
        setSubscriptionData(subscriptionResult.data);
      }
      
    } catch (error) {
      console.error('Failed to load earnings data:', error);
    } finally {
      setLoading(false);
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

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.loadingText}>Loading earnings data...</Text>
      </View>
    );
  }

  const periods = [
    { id: 'week', name: 'This Week' },
    { id: 'month', name: 'This Month' },
    { id: 'year', name: 'This Year' },
  ];

  // Adapter: map analytics to UI-friendly shape
  const currentData = {
    earnings:
      analyticsData?.earningsOverview?.totalEarnings ??
      analyticsData?.metrics.total_revenue ??
      0,
    orders: analyticsData?.metrics.total_bookings ?? 0,
    growth:
      analyticsData?.earningsOverview?.growth ??
      analyticsData?.trends.revenue_trend ??
      0,
  };

  // Top services list (normalize to common fields)
  const topServices = (analyticsData?.topServices || []).map((s) => ({
    id: s.id,
    name: s.name,
    earnings: s.earnings,
    bookings: s.bookings,
  }));

  // Get current subscription from service
  const currentSubscription = subscriptionData?.subscription;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Earnings</Text>
          <Text style={styles.subtitle}>Track your business performance</Text>
        </View>

        {/* Period Selector */}
        <View style={styles.periodSelector}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.periodsRow}>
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
          </ScrollView>
        </View>

        {/* Earnings Overview */}
        <View style={styles.overviewContainer}>
          <View style={styles.overviewCard}>
              <Text style={styles.overviewNumber}>UGX {Number(currentData.earnings || 0).toLocaleString()}</Text>
            <Text style={styles.overviewLabel}>Total Earnings</Text>
            <View style={styles.growthContainer}>
              <Text style={styles.growthIcon}>📈</Text>
              <Text style={styles.growthText}>+{currentData.growth}% vs last period</Text>
            </View>
          </View>

          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>{Number(currentData.orders || 0)}</Text>
              <Text style={styles.statLabel}>Orders</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statNumber}>
                UGX {(
                  currentData.orders ? Math.round(currentData.earnings / currentData.orders).toLocaleString() : '0'
                )}
              </Text>
              <Text style={styles.statLabel}>Avg Order</Text>
            </View>
          </View>
        </View>

        {/* Top Services */}
        <View style={styles.topServicesContainer}>
          <Text style={styles.sectionTitle}>Top Earning Services</Text>
          {topServices.length > 0 ? (
            topServices.map((service, index) => (
              <View key={service.id || service.name} style={styles.serviceCard}>
                <View style={styles.serviceRank}>
                  <Text style={styles.rankNumber}>#{index + 1}</Text>
                </View>
                <View style={styles.serviceInfo}>
                  <Text style={styles.serviceName}>{service.name}</Text>
                  <Text style={styles.serviceJobs}>
                    {service.bookings || 0} jobs completed
                  </Text>
                </View>
                <Text style={styles.serviceEarnings}>
                  UGX {Number(service.earnings || 0).toLocaleString()}
                </Text>
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyStateText}>No service data available yet</Text>
              <Text style={styles.emptyStateSubtext}>Complete some jobs to see your top services</Text>
            </View>
          )}
        </View>

        {/* Subscription Status */}
        <View style={styles.subscriptionContainer}>
          <Text style={styles.sectionTitle}>Subscription Status</Text>
          
          {currentSubscription ? (
            <View style={[styles.planCard, styles.planCardActive]}>
              <View style={styles.planHeader}>
                <Text style={styles.planName}>{currentSubscription.plan?.name || 'Current Plan'}</Text>
                <Text style={styles.planPrice}>
                  UGX {(currentSubscription.plan?.price || 0).toLocaleString()}/month
                </Text>
              </View>
              
              <View style={styles.currentBadge}>
                <Text style={styles.currentBadgeText}>
                  {currentSubscription.status === 'active' ? 'Active' : currentSubscription.status}
                </Text>
              </View>
              
              {currentSubscription.plan?.features && (
                <View style={styles.planFeatures}>
                  {currentSubscription.plan.features.map((feature: string, index: number) => (
                    <Text key={index} style={styles.planFeature}>
                      ✅ {feature}
                    </Text>
                  ))}
                </View>
              )}
              
              <View style={styles.planActions}>
                <TouchableOpacity style={styles.manageButton}>
                  <Text style={styles.manageButtonText}>Manage</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.invoiceButton}>
                  <Text style={styles.invoiceButtonText}>Download Invoice</Text>
                </TouchableOpacity>
              </View>

              {currentSubscription.nextBillingDate && (
                <Text style={styles.nextBillingText}>
                  Next billing: {new Date(currentSubscription.nextBillingDate).toLocaleDateString()}
                </Text>
              )}
            </View>
          ) : (
            <View style={styles.noSubscriptionCard}>
              <Text style={styles.noSubscriptionTitle}>No Active Subscription</Text>
              <Text style={styles.noSubscriptionText}>
                Subscribe to a plan to access premium features and boost your listings
              </Text>
              <TouchableOpacity 
                style={styles.subscribeButton}
                onPress={() => router.push('/provider/subscribe' as any)}
              >
                <Text style={styles.subscribeButtonText}>View Plans</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActionsContainer}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>📊</Text>
            <Text style={styles.actionText}>Download Analytics Report</Text>
            <Text style={styles.actionArrow}>→</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>💳</Text>
            <Text style={styles.actionText}>Update Payment Method</Text>
            <Text style={styles.actionArrow}>→</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Text style={styles.actionIcon}>🎯</Text>
            <Text style={styles.actionText}>Boost Listings</Text>
            <Text style={styles.actionArrow}>→</Text>
          </TouchableOpacity>
        </View>

        {/* Next Payout */}
        <View style={styles.payoutContainer}>
          <Text style={styles.payoutTitle}>Next Payout</Text>
          <Text style={styles.payoutAmount}>
            UGX {(analyticsData?.pendingPayout || 0).toLocaleString()}
          </Text>
          <Text style={styles.payoutDate}>
            Expected: {analyticsData?.nextPayoutDate ? 
              new Date(analyticsData.nextPayoutDate).toLocaleDateString() : 
              'TBD'
            }
          </Text>
          <Text style={styles.payoutNote}>
            Payouts are processed weekly on Mondays
          </Text>
        </View>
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
  },
  loadingText: {
    fontSize: 16,
    color: colors.gray,
    marginTop: 12,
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
  periodSelector: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  periodsRow: {
    flexDirection: 'row',
    paddingRight: 20,
  },
  periodButton: {
    backgroundColor: colors.white,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  periodButtonActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  periodButtonText: {
    fontSize: 14,
    color: colors.gray,
    fontWeight: '500',
  },
  periodButtonTextActive: {
    color: colors.white,
  },
  overviewContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  overviewCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 24,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 4,
  },
  overviewNumber: {
    fontSize: 36,
    fontWeight: '800',
    color: colors.success,
    marginBottom: 8,
  },
  overviewLabel: {
    fontSize: 16,
    color: colors.gray,
    fontWeight: '500',
    marginBottom: 12,
  },
  growthContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  growthIcon: {
    fontSize: 16,
    marginRight: 6,
  },
  growthText: {
    fontSize: 14,
    color: colors.success,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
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
    fontSize: 20,
    fontWeight: '700',
    color: colors.accent,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.gray,
    fontWeight: '500',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.darkGray,
    marginBottom: 16,
  },
  topServicesContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  serviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  serviceRank: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  rankNumber: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '700',
  },
  serviceInfo: {
    flex: 1,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 4,
  },
  serviceJobs: {
    fontSize: 12,
    color: colors.gray,
  },
  serviceEarnings: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.success,
  },
  subscriptionContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  planCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 20,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: colors.lightGray,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  planCardActive: {
    borderColor: colors.accent,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  planName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.darkGray,
  },
  planPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.accent,
  },
  currentBadge: {
    backgroundColor: colors.success,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  currentBadgeText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  planFeatures: {
    marginBottom: 16,
  },
  planFeature: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 6,
    lineHeight: 20,
  },
  planActions: {
    flexDirection: 'row',
    gap: 12,
  },
  manageButton: {
    flex: 1,
    backgroundColor: colors.accent,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  manageButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  invoiceButton: {
    flex: 1,
    backgroundColor: colors.primary,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  invoiceButtonText: {
    color: colors.darkGray,
    fontSize: 14,
    fontWeight: '600',
  },
  upgradeButton: {
    backgroundColor: colors.accent,
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  upgradeButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  quickActionsContainer: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  actionIcon: {
    fontSize: 20,
    marginRight: 16,
  },
  actionText: {
    flex: 1,
    fontSize: 16,
    color: colors.darkGray,
    fontWeight: '500',
  },
  actionArrow: {
    fontSize: 18,
    color: colors.gray,
  },
  payoutContainer: {
    marginHorizontal: 20,
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    marginBottom: 40,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 4,
  },
  payoutTitle: {
    fontSize: 16,
    color: colors.gray,
    fontWeight: '500',
    marginBottom: 8,
  },
  payoutAmount: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.success,
    marginBottom: 8,
  },
  payoutDate: {
    fontSize: 14,
    color: colors.darkGray,
    fontWeight: '600',
    marginBottom: 12,
  },
  payoutNote: {
    fontSize: 12,
    color: colors.gray,
    textAlign: 'center',
    lineHeight: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: colors.gray,
    textAlign: 'center',
  },
  noSubscriptionCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.lightGray,
    borderStyle: 'dashed',
  },
  noSubscriptionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.darkGray,
    marginBottom: 8,
  },
  noSubscriptionText: {
    fontSize: 14,
    color: colors.gray,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 20,
  },
  subscribeButton: {
    backgroundColor: colors.accent,
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  subscribeButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  nextBillingText: {
    fontSize: 12,
    color: colors.gray,
    marginTop: 12,
    textAlign: 'center',
  },
});
