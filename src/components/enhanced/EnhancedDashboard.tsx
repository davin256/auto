import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useProvider, useProviderValue } from '@/src/providers/core';
import {
  bookingDashboardProvider,
  clientActiveBookingsProvider,
  incomingBookingsProvider,
  revenueProvider,
} from '@/src/providers/booking/bookingProviders';
import {
  unreadCountProvider,
  unreadNotificationsProvider,
} from '@/src/providers/notifications/notificationProviders';
import {
  unreadConversationsCountProvider,
} from '@/src/providers/messaging/messagingProviders';
import {
  authStateProvider,
  userRoleProvider,
} from '@/src/providers/auth/authProviders';
import { EnhancedBookingCard } from './EnhancedBookingCard';
import { useRouter } from 'expo-router';

/**
 * Enhanced Dashboard demonstrating the provider system benefits:
 * - Single data source for all components
 * - No duplicate database calls
 * - Real-time updates across all UI
 * - Role-based adaptive content
 */
export const EnhancedDashboard: React.FC = () => {
  const router = useRouter();

  // Provider system eliminates multiple DB calls - all data cached and shared
  const dashboard = useProviderValue(bookingDashboardProvider);
  const authState = useProviderValue(authStateProvider);
  const userRole = useProviderValue(userRoleProvider);
  const notificationCount = useProviderValue(unreadCountProvider);
  const messageCount = useProviderValue(unreadConversationsCountProvider);

  // Role-specific data - providers automatically filter based on user role
  const clientBookings = useProviderValue(clientActiveBookingsProvider);
  const incomingBookings = useProviderValue(incomingBookingsProvider);
  const revenue = useProviderValue(revenueProvider);
  const recentNotifications = useProvider(unreadNotificationsProvider);

  if (!authState?.isAuthenticated) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Please log in to view dashboard</Text>
      </View>
    );
  }

  const renderClientDashboard = () => (
    <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
      {/* Stats Cards */}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{dashboard?.data?.activeBookings?.length || 0}</Text>
          <Text style={styles.statLabel}>Active Bookings</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{dashboard?.data?.pendingBookings || 0}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{notificationCount || 0}</Text>
          <Text style={styles.statLabel}>Notifications</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{messageCount || 0}</Text>
          <Text style={styles.statLabel}>Messages</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionGrid}>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: '#007AFF' }]}
            onPress={() => router.push('/(client)/book-service')}
          >
            <Text style={styles.actionIcon}>📅</Text>
            <Text style={styles.actionText}>Book Service</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: '#34C759' }]}
            onPress={() => router.push('/(client)/providers')}
          >
            <Text style={styles.actionIcon}>🔍</Text>
            <Text style={styles.actionText}>Find Providers</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Active Bookings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Active Bookings</Text>
        {clientBookings && clientBookings.length > 0 ? (
          clientBookings.slice(0, 3).map((booking) => (
            <EnhancedBookingCard
              key={booking.id}
              booking={booking}
              onPress={() => router.push(`/booking/${booking.id}`)}
            />
          ))
        ) : (
          <Text style={styles.emptyText}>No active bookings</Text>
        )}
        {clientBookings && clientBookings.length > 3 && (
          <TouchableOpacity
            style={styles.viewAllButton}
            onPress={() => router.push('/(client)/bookings')}
          >
            <Text style={styles.viewAllText}>View All Bookings</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Recent Notifications */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recent Notifications</Text>
        {recentNotifications.data && recentNotifications.data.length > 0 ? (
          recentNotifications.data.slice(0, 3).map((notification) => (
            <View key={notification.id} style={styles.notificationCard}>
              <Text style={styles.notificationTitle}>{notification.title}</Text>
              <Text style={styles.notificationBody} numberOfLines={2}>
                {notification.body}
              </Text>
            </View>
          ))
        ) : (
          <Text style={styles.emptyText}>No new notifications</Text>
        )}
      </View>
    </ScrollView>
  );

  const renderProviderDashboard = () => (
    <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
      {/* Stats Cards */}
      <View style={styles.statsGrid}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{dashboard?.data?.incomingRequests?.length || 0}</Text>
          <Text style={styles.statLabel}>New Requests</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{dashboard?.data?.todaysBookings || 0}</Text>
          <Text style={styles.statLabel}>Today's Jobs</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>${revenue?.monthly || 0}</Text>
          <Text style={styles.statLabel}>Monthly Revenue</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>${revenue?.total || 0}</Text>
          <Text style={styles.statLabel}>Total Revenue</Text>
        </View>
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionGrid}>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: '#007AFF' }]}
            onPress={() => router.push('/provider/create-listing')}
          >
            <Text style={styles.actionIcon}>➕</Text>
            <Text style={styles.actionText}>Add Service</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionCard, { backgroundColor: '#FF9500' }]}
            onPress={() => router.push('/provider/analytics')}
          >
            <Text style={styles.actionIcon}>📊</Text>
            <Text style={styles.actionText}>Analytics</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Incoming Requests */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Incoming Requests</Text>
        {incomingBookings && incomingBookings.length > 0 ? (
          incomingBookings.slice(0, 3).map((booking) => (
            <EnhancedBookingCard
              key={booking.id}
              booking={booking}
              onPress={() => router.push(`/booking/${booking.id}`)}
            />
          ))
        ) : (
          <Text style={styles.emptyText}>No pending requests</Text>
        )}
      </View>
    </ScrollView>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>
          {userRole?.isProvider ? 'Provider Dashboard' : 'Dashboard'}
        </Text>
        <Text style={styles.subtitle}>
          Welcome back, {authState.user?.full_name?.split(' ')[0]}!
        </Text>
      </View>

      {/* Provider System Benefits Indicator */}
      {__DEV__ && (
        <View style={styles.providerSystemInfo}>
          <Text style={styles.providerSystemText}>
            ⚡ Provider System Active: Cached data, no duplicate calls, real-time updates
          </Text>
        </View>
      )}

      {/* Role-based content */}
      {userRole?.isProvider ? renderProviderDashboard() : renderClientDashboard()}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: 'white',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#333',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  providerSystemInfo: {
    backgroundColor: '#E8F5E8',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#C8E6C9',
  },
  providerSystemText: {
    fontSize: 12,
    color: '#2E7D32',
    textAlign: 'center',
    fontWeight: '500',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#007AFF',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  actionGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    minHeight: 80,
    justifyContent: 'center',
  },
  actionIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  actionText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    padding: 20,
    fontStyle: 'italic',
  },
  viewAllButton: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  viewAllText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  notificationCard: {
    backgroundColor: 'white',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#007AFF',
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  notificationBody: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
  },
});