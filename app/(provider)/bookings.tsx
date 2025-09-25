import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { supabase } from '@/src/services/supabase';
import { useAuth } from '@/src/hooks/useAuth';
import { Card } from '@/src/components/ui/Card';
import { colors, spacing, typography } from '@/src/constants/theme';
import { Calendar as CalendarIcon, Clock, MapPin, ChevronRight } from 'lucide-react-native';
import { format } from 'date-fns';
import Animated, { FadeIn } from 'react-native-reanimated';

// Minimal local types to avoid cross-package drift
type Booking = {
  id: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | string;
  booking_date?: string;
};
type ServiceItem = { name: string; description?: string };
type UserMini = { full_name: string; email: string };
type VehicleMini = { model: string; year: number; color: string };

type BookingWithDetails = Booking & {
  service_items: Pick<ServiceItem, 'name'>;
  client: UserMini;
  provider: UserMini;
  client_vehicles: VehicleMini;
};

export default function BookingsScreen() {
  const router = useRouter();
  const { user, userRole } = useAuth();
  const [bookings, setBookings] = useState<BookingWithDetails[]>([]);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed' | 'cancelled'>('upcoming');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchBookings();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, activeTab]);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      let statusFilters: string[] = [];
      switch (activeTab) {
        case 'upcoming':
          statusFilters = ['pending', 'confirmed'];
          break;
        case 'completed':
          statusFilters = ['completed'];
          break;
        case 'cancelled':
          statusFilters = ['cancelled'];
          break;
      }
      const { data, error } = await supabase
        .from('bookings')
        .select(`
          *,
          service_items(name),
          client:client_id(full_name, email),
          provider:provider_id(full_name, email),
          client_vehicles:vehicle_id(model, year, color)
        `)
        .eq(userRole === 'client' ? 'client_id' : 'provider_id', user?.id)
        .in('status', statusFilters)
        .order('booking_date', { ascending: true });
      if (error) throw error;
      setBookings(data || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (bookingId: string, newStatus: string) => {
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status: newStatus })
        .eq('id', bookingId);

      if (error) throw error;
      Alert.alert('Success', 'Booking status updated');
      fetchBookings(); // Refresh bookings after update
    } catch (error) {
      console.error('Error updating booking status:', error);
      Alert.alert('Error', 'Failed to update booking status');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return {
          bg: colors.warning[50],
          text: colors.warning[700],
        };
      case 'confirmed':
        return {
          bg: colors.primary[50],
          text: colors.primary[700],
        };
      case 'completed':
        return {
          bg: colors.success[50],
          text: colors.success[700],
        };
      case 'cancelled':
        return {
          bg: colors.error[50],
          text: colors.error[700],
        };
      default:
        return {
          bg: colors.gray[50],
          text: colors.gray[700],
        };
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy');
    } catch (error) {
      return 'Invalid date';
    }
  };

  const formatTime = (dateString: string) => {
    try {
      return format(new Date(dateString), 'h:mm a');
    } catch (error) {
      return 'Invalid time';
    }
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>
        {loading ? 'Loading bookings...' : `No ${activeTab} bookings found`}
      </Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Bookings</Text>
      </View>
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'upcoming' && styles.activeTab]}
          onPress={() => setActiveTab('upcoming')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'upcoming' && styles.activeTabText,
            ]}
          >
            Upcoming
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'completed' && styles.activeTab]}
          onPress={() => setActiveTab('completed')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'completed' && styles.activeTabText,
            ]}
          >
            Completed
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'cancelled' && styles.activeTab]}
          onPress={() => setActiveTab('cancelled')}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === 'cancelled' && styles.activeTabText,
            ]}
          >
            Cancelled
          </Text>
        </TouchableOpacity>
      </View>
      <View style={styles.content}>
        {bookings.length === 0 ? (
          renderEmptyState()
        ) : (
          <FlatList
            data={bookings}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Animated.View entering={FadeIn.delay(100).duration(400)}>
                <Card
                  style={styles.bookingCard}
                  // @ts-expect-error: Expo Router dynamic route typing limitation
                  onPress={() => router.push(`/booking/${item.id}`)}
                >
                  <View style={styles.bookingHeader}>
                    <Text style={styles.serviceName}>
                      {item.service_items?.name || 'Service'}
                    </Text>
                    <View
                      style={[
                        styles.statusBadge,
                        { backgroundColor: getStatusColor(item.status).bg }
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusText,
                          { color: getStatusColor(item.status).text }
                        ]}
                      >
                        {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                      </Text>
                    </View>
                  </View>
                  any
                  <View style={styles.bookingDetails}>
                    <View style={styles.detailRow}>
                      <CalendarIcon size={16} color={colors.gray[500]} />
                      <Text style={styles.detailText}>
                        {formatDate(item.booking_date ?? '')}
                      </Text>
                    </View>
                    <View style={styles.detailRow}>
                      <Clock size={16} color={colors.gray[500]} />
                      <Text style={styles.detailText}>
                        {formatTime(item.booking_date ?? '')}
                      </Text>
                    </View>
                    <View style={styles.detailRow}>
                      <MapPin size={16} color={colors.gray[500]} />
                      <Text style={styles.detailText}>
                        {userRole === 'client'
                          ? `Provider: ${item.provider?.full_name || 'Unknown Provider'}`
                          : `Client: ${item.client?.full_name || 'Unknown Client'}`}
                      </Text>
                    </View>
                  </View>
                  {userRole === 'client' && item.client_vehicles && (
                    <View style={styles.vehicleInfo}>
                      <Text style={styles.vehicleText}>
                        Vehicle: {item.client_vehicles.color} {item.client_vehicles.year} {item.client_vehicles.model}
                      </Text>
                    </View>
                  )}
                  {userRole === 'provider' && (
                    <View style={styles.statusButtonContainer}>
                      {item.status === 'pending' && (
                        <TouchableOpacity
                          style={[styles.statusButton, { backgroundColor: colors.primary[500] }]}
                          onPress={() => handleStatusUpdate(item.id, 'confirmed')}
                        >
                          <Text style={styles.statusButtonText}>Confirm</Text>
                        </TouchableOpacity>
                      )}
                      {item.status === 'confirmed' && (
                        <TouchableOpacity
                          style={[styles.statusButton, { backgroundColor: colors.success[500] }]}
                          onPress={() => handleStatusUpdate(item.id, 'completed')}
                        >
                          <Text style={styles.statusButtonText}>Complete</Text>
                        </TouchableOpacity>
                      )}
                    </View>
                  )}
                  <View style={styles.bookingFooter}>
                    <Text style={styles.viewDetailsText}>View details</Text>
                    <ChevronRight size={16} color={colors.primary[500]} />
                  </View>
                </Card>
              </Animated.View>
            )}
            contentContainerStyle={styles.bookingsList}
          />
        )}
      </View>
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
  tabsContainer: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    paddingHorizontal: spacing.xl,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  tab: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    marginRight: spacing.md,
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: colors.primary[50],
  },
  tabText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body2.fontSize,
    color: colors.gray[600],
  },
  activeTabText: {
    color: colors.primary[700],
  },
  content: {
    flex: 1,
    padding: spacing.xl,
  },
  bookingsList: {
    paddingBottom: spacing.xxl,
  },
  bookingCard: {
    marginBottom: spacing.md,
  },
  bookingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  serviceName: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.body1.fontSize,
    color: colors.gray[900],
  },
  statusBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 4,
  },
  statusText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.caption.fontSize,
  },
  bookingDetails: {
    marginBottom: spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  detailText: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body2.fontSize,
    color: colors.gray[700],
    marginLeft: spacing.sm,
  },
  vehicleInfo: {
    backgroundColor: colors.gray[50],
    padding: spacing.md,
    borderRadius: 8,
    marginBottom: spacing.md,
  },
  vehicleText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body2.fontSize,
    color: colors.gray[800],
  },
  statusButtonContainer: {
    flexDirection: 'row',
    marginTop: spacing.md,
  },
  statusButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: 4,
    marginRight: spacing.sm,
  },
  statusButtonText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.caption.fontSize,
    color: colors.white,
  },
  bookingFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  viewDetailsText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body2.fontSize,
    color: colors.primary[500],
    marginRight: spacing.xs,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body1.fontSize,
    color: colors.gray[500],
    textAlign: 'center',
  },
});
