import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { supabase } from '@/src/services/supabase';
import { useAuth } from '@/src/hooks/useAuth';
import { Card } from '@/src/components/ui/Card';
import { colors, spacing, typography } from '@/src/constants/theme';
import { Bell, ChevronRight, PenTool as Tool, Wrench, Package, Shield } from 'lucide-react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import type { User } from '@/src/models/User';
import type { Booking } from '@/src/models/Booking';
// Minimal category type for UI
type ServiceCategory = { id: string; name: string; icon: string };

// Status badge color helper (matches bookings.tsx)
function getStatusColor(status: Booking['status']) {
  switch (status) {
    case 'pending':
      return { bg: colors.warning, text: colors.white };
    case 'confirmed':
      return { bg: colors.primary, text: colors.white };
    case 'completed':
      return { bg: colors.success, text: colors.white };
    case 'cancelled':
      return { bg: colors.error, text: colors.white };
    default:
      return { bg: colors.gray[400], text: colors.white };
  }
}

export default function HomeScreen() {
  const router = useRouter();
  const { user, userRole } = useAuth();
  const [userData, setUserData] = useState<User | null>(null);
  const [serviceCategories, setServiceCategories] = useState<ServiceCategory[]>([]);
  const [latestBookings, setLatestBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) {
      fetchUserData();
      fetchServiceCategories();
      fetchLatestBookings();
    }
  }, [user]);

  const fetchUserData = async () => {
    try {
      const { data, error } = await supabase
        .from('users')
        .select('*')
        .eq('id', user?.id)
        .single();

      if (error) throw error;
      setUserData(data);
    } catch (error) {
      console.error('Error fetching user data:', error);
    }
  };

  const fetchServiceCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('service_categories')
        .select('*')
        .order('name');

      if (error) throw error;
      setServiceCategories(data || []);
    } catch (error) {
      console.error('Error fetching service categories:', error);
    } finally {
      setLoading(false);
    }
  };

  // const fetchLatestBookings = async () => {
  //   try {
  //     if (!user) return;

  //     const { data, error } = await supabase
  //       .from('bookings')
  //       .select(`
  //         *,
  //         service_items:service_item_id(name),
  //         client:client_id(full_name, email),
  //         provider:provider_id(full_name)
  //       `)
  //       .eq(userRole === 'client' ? 'client_id' : 'provider_id', user.id)
  //       .order('created_at', { ascending: false })
  //       .limit(3);

  //     if (error) throw error;
  //     setLatestBookings(data || []);
  //   } catch (error) {
  //     console.error('Error fetching latest bookings:', error);
  //   }
  // };

const fetchLatestBookings = async () => {
  try {
    if (!user) return;

    const { data, error } = await supabase
      .from('bookings')
      .select(`
        *,
        service_items:service_item_id(
          name, description
        ),
        client:client_id(full_name, email),
        provider:provider_id(full_name)
      `)
      .eq(userRole === 'client' ? 'client_id' : 'provider_id', user.id)
      .order('created_at', { ascending: false })
      .limit(3);

    if (error) throw error;
    setLatestBookings(data || []);
  } catch (error) {
    console.error('Error fetching latest bookings:', error);
  }
};


  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'tool':
        return <Tool size={24} color={colors.primary} />;
      case 'wrench':
        return <Wrench size={24} color={colors.primary} />;
      case 'package':
        return <Package size={24} color={colors.primary} />;
      case 'shield':
        return <Shield size={24} color={colors.primary} />;
      default:
        return <Tool size={24} color={colors.primary} />;
    }
  };

  const renderClientHome = () => (
    <>
      <View style={styles.welcomeSection}>
        <Text style={styles.greeting}>Good day, {userData?.full_name?.split(' ')[0]}</Text>
        <Text style={styles.welcomeText}>What service do you need today?</Text>
      </View>

      <Animated.View entering={FadeInDown.delay(300).duration(500)}>
        <Text style={styles.sectionTitle}>Service Categories</Text>
        <View style={styles.categoriesGrid}>
          {serviceCategories.map((category) => (
            <TouchableOpacity
              key={category.id}
              style={styles.categoryCard}
              onPress={() =>
                router.push({
                  // @ts-expect-error: Expo Router dynamic route typing limitation
                  pathname: '/service-category/[id]',
                  params: { id: category.id }
                })
              }
              activeOpacity={0.7}
            >
              {renderIcon(category.icon)}
              <Text style={styles.categoryName}>{category.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </Animated.View>

      {latestBookings.length > 0 && (
        <Animated.View entering={FadeInDown.delay(500).duration(500)} style={styles.bookingsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Recent Bookings</Text>
            <TouchableOpacity
              onPress={() =>
                router.push(
                  // Route to the correct bookings screen per role
                  (userRole === 'provider' ? '/(provider)/bookings' : '/(client)/bookings') as any
                )
              }
            >
              <Text style={styles.viewAllText}>View all</Text>
            </TouchableOpacity>
          </View>
          {latestBookings.map((booking) => (
            <Card
              key={booking.id}
              style={styles.bookingCard}
              // @ts-expect-error: Expo Router dynamic route typing limitation
              onPress={() => router.push(`/booking/${booking.id}`)}
            >
              <View style={styles.bookingContent}>
                <View style={styles.bookingInfo}>
                  <Text style={styles.bookingService}>
                    {booking.service_items?.name || 'Service'}
                  </Text>
                  <Text style={styles.bookingProvider}>
                    Provider: {booking.provider?.full_name || 'Unknown'}
                  </Text>
                  <View style={styles.bookingStatusContainer}>
                    <View
                      style={[
                        styles.bookingStatus,
                        { backgroundColor: getStatusColor(booking.status).bg }
                      ]}
                    >
                      <Text
                        style={[
                          styles.bookingStatusText,
                          { color: getStatusColor(booking.status).text }
                        ]}
                      >
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </Text>
                    </View>
                  </View>
                </View>
                <ChevronRight size={20} color={colors.gray[400]} />
              </View>
            </Card>
          ))}
        </Animated.View>
      )}
    </>
  );

  const renderProviderHome = () => (
    <>
      <View style={styles.welcomeSection}>
        <Text style={styles.greeting}>Hello, {userData?.full_name?.split(' ')[0]}</Text>
        <Text style={styles.welcomeText}>Here's your business overview</Text>
      </View>

      <Animated.View entering={FadeInDown.delay(300).duration(500)} style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{latestBookings.length}</Text>
          <Text style={styles.statLabel}>New Bookings</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>
            {latestBookings.filter(b => b.status === 'confirmed').length}
          </Text>
          <Text style={styles.statLabel}>Confirmed</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statValue}>
            {latestBookings.filter(b => b.status === 'completed').length}
          </Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
      </Animated.View>

      {/* Quick actions */}
      <View style={{ flexDirection: 'row', gap: 12, marginBottom: spacing.lg }}>
        <TouchableOpacity
          style={[styles.quickCard, { flex: 1 }]}
          onPress={() => router.push('/(provider)/availability' as any)}
        >
          <Text style={styles.quickTitle}>Edit Availability</Text>
          <Text style={styles.quickText}>Set weekly hours and time off</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.quickCard, { flex: 1 }]}
          onPress={() => router.push('/(provider)/calendar' as any)}
        >
          <Text style={styles.quickTitle}>View Calendar</Text>
          <Text style={styles.quickText}>See daily availability</Text>
        </TouchableOpacity>
      </View>

      {latestBookings.length > 0 && (
        <Animated.View entering={FadeInDown.delay(500).duration(500)} style={styles.bookingsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Booking Requests</Text>
            <TouchableOpacity onPress={() => router.push('/bookings')}>
              <Text style={styles.viewAllText}>View all</Text>
            </TouchableOpacity>
          </View>
          {latestBookings.map((booking) => (
            <Card
              key={booking.id}
              style={styles.bookingCard}
              // @ts-expect-error: Expo Router dynamic route typing limitation
              onPress={() => router.push(`/booking/${booking.id}`)}
            >
              <View style={styles.bookingContent}>
                <View style={styles.bookingInfo}>
                  <Text style={styles.bookingService}>
                    {booking.service_items?.name || 'Service'}
                  </Text>
                  <Text style={styles.bookingProvider}>
                    Client: {booking.client?.full_name || 'Unknown'}
                  </Text>
                  <View style={styles.bookingStatusContainer}>
                    <View
                      style={[
                        styles.bookingStatus,
                        { backgroundColor: getStatusColor(booking.status).bg }
                      ]}
                    >
                      <Text
                        style={[
                          styles.bookingStatusText,
                          { color: getStatusColor(booking.status).text }
                        ]}
                      >
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </Text>
                    </View>
                  </View>
                </View>
                <ChevronRight size={20} color={colors.gray[400]} />
              </View>
            </Card>
          ))}
        </Animated.View>
      )}
    </>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image 
          source={{ uri: 'https://images.pexels.com/photos/13009871/pexels-photo-13009871.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2' }}
          style={styles.profileImage}
        />
        <TouchableOpacity style={styles.notificationButton}>
          <Bell size={24} color={colors.gray[700]} />
          <View style={styles.notificationBadge} />
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {userRole === 'client' ? renderClientHome() : renderProviderHome()}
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  profileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  notificationButton: {
    position: 'relative',
    padding: spacing.sm,
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.error,
  },
  scrollContent: {
    padding: spacing.xl,
    paddingBottom: spacing.xxl,
  },
  welcomeSection: {
    marginBottom: spacing.lg,
  },
  greeting: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.h2.fontSize,
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  welcomeText: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body2.fontSize,
    color: colors.gray[600],
  },
  sectionTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.h3.fontSize,
    color: colors.gray[900],
    marginBottom: spacing.lg,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: spacing.xxl,
  },
  categoryCard: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.xl,
    marginBottom: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.gray[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    height: 120,
  },
  categoryName: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body2.fontSize,
    color: colors.gray[800],
    marginTop: spacing.md,
    textAlign: 'center',
  },
  bookingsSection: {
    marginTop: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  viewAllText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.caption.fontSize,
    color: colors.primary,
  },
  bookingCard: {
    marginBottom: spacing.md,
  },
  bookingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bookingInfo: {
    flex: 1,
  },
  bookingService: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.body2.fontSize,
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  bookingProvider: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.caption.fontSize,
    color: colors.gray[600],
    marginBottom: spacing.sm,
  },
  bookingStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bookingStatus: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookingStatusText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.caption.fontSize,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.xxl,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.lg,
    marginHorizontal: spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: colors.gray[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  statValue: {
    fontFamily: 'Inter-Bold',
    fontSize: typography.h2.fontSize,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  statLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body2.fontSize,
    color: colors.gray[600],
    textAlign: 'center',
  },
  quickCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.lg,
    shadowColor: colors.gray[900],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  quickTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.body1.fontSize,
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  quickText: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.caption.fontSize,
    color: colors.gray[600],
  },
});
