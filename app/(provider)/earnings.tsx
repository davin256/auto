import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { supabase } from '@/src/services/supabase';
import { useAuth } from '@/src/hooks/useAuth';
import { Card } from '@/src/components/ui/Card';
import { colors, spacing, typography } from '@/src/constants/theme';
import { Calendar, TrendingUp, ArrowUpRight, DollarSign, Download } from 'lucide-react-native';
import { format, subDays, startOfMonth } from 'date-fns';
import Animated, { FadeIn } from 'react-native-reanimated';

// type BookingWithDetails = {
//   id: string;
//   booking_date: string;
//   service_items: { name: string }[];
//   provider_services: { price: number }[];
// };

type BookingWithDetails = {
  id: string;
  booking_date: string;
  service_name: string;
  price: number | null;
};


export default function EarningsScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [bookings, setBookings] = useState<BookingWithDetails[]>([]);
  const [periodFilter, setPeriodFilter] = useState<'week' | 'month' | 'year'>('month');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchBookings();
    }
  }, [user, periodFilter]);

  // const fetchBookings = async () => {
  //   try {
  //     setLoading(true);

  //     let startDate;
  //     const now = new Date();

  //     switch (periodFilter) {
  //       case 'week':
  //         startDate = format(subDays(now, 7), 'yyyy-MM-dd');
  //         break;
  //       case 'month':
  //         startDate = format(startOfMonth(now), 'yyyy-MM-dd');
  //         break;
  //       case 'year':
  //         startDate = format(new Date(now.getFullYear(), 0, 1), 'yyyy-MM-dd');
  //         break;
  //     }

  //     const { data, error } = await supabase
  //       .from('bookings')
  //       .select(`
  //         id,
  //         booking_date,
  //         service_items(name),
  //         provider_services!inner(price)
  //       `)
  //       .eq('provider_id', user?.id)
  //       .eq('status', 'completed')
  //       .gte('booking_date', startDate)
  //       .order('booking_date', { ascending: false });

  //     if (error) throw error;

  //     setBookings(data || []);
  //   } catch (error) {
  //     console.error('Error fetching bookings:', error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };
  const fetchBookings = async () => {
  try {
    setLoading(true);

    // Calculate startDate based on filter
    let startDate: string;
    const now = new Date();
    switch (periodFilter) {
      case 'week':
        startDate = format(subDays(now, 7), 'yyyy-MM-dd');
        break;
      case 'month':
        startDate = format(startOfMonth(now), 'yyyy-MM-dd');
        break;
      case 'year':
        startDate = format(new Date(now.getFullYear(), 0, 1), 'yyyy-MM-dd');
        break;
    }

    // 🔑 Query the view (one join already solved in Postgres)
    const { data, error } = await supabase
      .from('v_provider_booking_details')
      .select('id, booking_date, service_name, price')
      .eq('provider_id', user!.id)
      .eq('status', 'completed')
      .gte('booking_date', startDate)
      .order('booking_date', { ascending: false });

    if (error) throw error;
    setBookings(data ?? []);
  } catch (err) {
    console.error('Error fetching bookings:', err);
  } finally {
    setLoading(false);
  }
};

const calculateTotalEarnings = () =>
  bookings.reduce((total, b) => total + (b.price ?? 0), 0);

  const calculateCompletedServices = () => {
    return bookings.length;
  };

const formatDate = (ts: string) =>
  format(new Date(ts), 'MMM dd, yyyy');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Earnings</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.filtersContainer}>
          <TouchableOpacity
            style={[
              styles.filterChip,
              periodFilter === 'week' && styles.activeFilterChip,
            ]}
            onPress={() => setPeriodFilter('week')}
          >
            <Text
              style={[
                styles.filterChipText,
                periodFilter === 'week' && styles.activeFilterChipText,
              ]}
            >
              Week
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterChip,
              periodFilter === 'month' && styles.activeFilterChip,
            ]}
            onPress={() => setPeriodFilter('month')}
          >
            <Text
              style={[
                styles.filterChipText,
                periodFilter === 'month' && styles.activeFilterChipText,
              ]}
            >
              Month
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.filterChip,
              periodFilter === 'year' && styles.activeFilterChip,
            ]}
            onPress={() => setPeriodFilter('year')}
          >
            <Text
              style={[
                styles.filterChipText,
                periodFilter === 'year' && styles.activeFilterChipText,
              ]}
            >
              Year
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.downloadButton}>
            <Download size={18} color={colors.gray[700]} />
          </TouchableOpacity>
        </View>

        <Animated.View entering={FadeIn.delay(100).duration(400)}>
          <Card style={styles.earningsSummaryCard}>
            <View style={styles.summaryHeader}>
              <Text style={styles.summaryTitle}>Total Earnings</Text>
              <Calendar size={20} color={colors.gray[500]} />
            </View>

            <View style={styles.summaryContent}>
              <View style={styles.totalAmount}>
                <Text style={styles.currencySymbol}>$</Text>
                <Text style={styles.amountText}>{calculateTotalEarnings().toFixed(2)}</Text>
              </View>

              <View style={styles.growthIndicator}>
                <ArrowUpRight size={16} color={colors.success} />
                <Text style={styles.growthText}>+12.5% vs last {periodFilter}</Text>
              </View>
            </View>
          </Card>
        </Animated.View>

        <View style={styles.statsGrid}>
          <Animated.View entering={FadeIn.delay(200).duration(400)} style={styles.statCard}>
            <View style={styles.statIconContainer}>
              <TrendingUp size={24} color={colors.primary} />
            </View>
            <Text style={styles.statValue}>{calculateCompletedServices()}</Text>
            <Text style={styles.statLabel}>Completed Services</Text>
          </Animated.View>

          <Animated.View entering={FadeIn.delay(300).duration(400)} style={styles.statCard}>
            <View style={[styles.statIconContainer, { backgroundColor: colors.secondary }]}>
              <DollarSign size={24} color={colors.white} />
            </View>
            <Text style={styles.statValue}>
              ${(calculateTotalEarnings() / (calculateCompletedServices() || 1)).toFixed(2)}
            </Text>
            <Text style={styles.statLabel}>Avg. Per Service</Text>
          </Animated.View>
        </View>

        <View style={styles.transactionsSection}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>

          {bookings.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                {loading ? 'Loading transactions...' : 'No transactions in this period'}
              </Text>
            </View>
          ) : (
            bookings.map((booking) => (
              <Animated.View key={booking.id} entering={FadeIn.delay(100).duration(400)}>
                <Card style={styles.transactionCard}>
                  <View style={styles.transactionHeader}>
                    <Text style={styles.transactionService}>
                      {booking.service_name}
                    </Text>
                    <Text style={styles.transactionAmount}>
                      ${(booking.price ?? 0).toFixed(2)}
                    </Text>
                  </View>

                  <Text style={styles.transactionDate}>
                    {formatDate(booking.booking_date)}
                  </Text>

                  <View style={styles.transactionStatus}>
                    <View style={styles.statusDot} />
                    <Text style={styles.statusText}>Completed</Text>
                  </View>
                </Card>
              </Animated.View>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray[50],
  },
  header: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  headerTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.h2.fontSize,
    color: colors.gray[900],
  },
  scrollContent: {
    padding: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  filtersContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  filterChip: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: 8,
    marginRight: spacing.md,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray[200],
  },
  activeFilterChip: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterChipText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body2.fontSize,
    color: colors.gray[700],
  },
  activeFilterChipText: {
    color: colors.white,
  },
  downloadButton: {
    marginLeft: 'auto',
    width: 40,
    height: 40,
    backgroundColor: colors.white,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray[200],
  },
  earningsSummaryCard: {
    backgroundColor: colors.white,
    marginBottom: spacing.xl,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  summaryTitle: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body1.fontSize,
    color: colors.gray[700],
  },
  summaryContent: {
    alignItems: 'flex-start',
  },
  totalAmount: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  currencySymbol: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.h2.fontSize,
    color: colors.gray[900],
    marginTop: spacing.xs,
    marginRight: spacing.xs,
  },
  amountText: {
    fontFamily: 'Inter-Bold',
    fontSize: typography.h1.fontSize,
    color: colors.gray[900],
  },
  growthIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.success,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 4,
  },
  growthText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.caption.fontSize,
    color: colors.white,
    marginLeft: spacing.xs,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.lg,
    marginHorizontal: spacing.xs,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    shadowColor: colors.gray[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  statValue: {
    fontFamily: 'Inter-Bold',
    fontSize: typography.h2.fontSize,
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body2.fontSize,
    color: colors.gray[600],
  },
  transactionsSection: {
    marginTop: spacing.md,
  },
  sectionTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.h3.fontSize,
    color: colors.gray[900],
    marginBottom: spacing.lg,
  },
  transactionCard: {
    marginBottom: spacing.md,
  },
  transactionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  transactionService: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.body1.fontSize,
    color: colors.gray[900],
  },
  transactionAmount: {
    fontFamily: 'Inter-Bold',
    fontSize: typography.body1.fontSize,
    color: colors.primary,
  },
  transactionDate: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body2.fontSize,
    color: colors.gray[600],
    marginBottom: spacing.sm,
  },
  transactionStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.success,
    marginRight: spacing.sm,
  },
  statusText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body2.fontSize,
    color: colors.success,
  },
  emptyContainer: {
    padding: spacing.xxl,
    alignItems: 'center',
  },
  emptyText: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body1.fontSize,
    color: colors.gray[500],
    textAlign: 'center',
  },
});
