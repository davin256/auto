import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import {
  ProviderScope,
  useProvider,
  useProviderState,
  useProviderValue,
} from '../core';

// Import providers
import {
  authStateProvider,
  userRoleProvider,
  permissionsProvider,
} from '../auth/authProviders';

import {
  bookingDashboardProvider,
  bookingActionsProvider,
  clientActiveBookingsProvider,
  providerBookingsProvider,
} from '../booking/bookingProviders';

import {
  unreadCountProvider,
  notificationActionsProvider,
} from '../notifications/notificationProviders';

import {
  tabConfigProvider,
  quickActionsProvider,
} from '../navigation/navigationProviders';

// Example component showing how to use providers
export const ProviderUsageExample: React.FC = () => {
  return (
    <ProviderScope>
      <ScrollView style={styles.container}>
        <AuthSection />
        <BookingSection />
        <NotificationSection />
        <NavigationSection />
      </ScrollView>
    </ProviderScope>
  );
};

// Auth usage example
const AuthSection: React.FC = () => {
  const authState = useProviderValue(authStateProvider);
  const userRole = useProviderValue(userRoleProvider);
  const permissions = useProviderValue(permissionsProvider);
  const [authActions] = useProviderState(authStateProvider);

  if (!authState?.isAuthenticated) {
    return (
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Authentication Required</Text>
        <Text>Please log in to continue</Text>
      </View>
    );
  }

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Auth Info</Text>
      <Text>Welcome, {authState.user?.full_name}!</Text>
      <Text>Role: {userRole?.role}</Text>
      <Text>Can create bookings: {permissions?.canCreateBookings ? 'Yes' : 'No'}</Text>
      <Text>Can manage listings: {permissions?.canManageListings ? 'Yes' : 'No'}</Text>
    </View>
  );
};

// Booking usage example
const BookingSection: React.FC = () => {
  const dashboard = useProviderValue(bookingDashboardProvider);
  const [bookingActions] = useProviderState(bookingActionsProvider);
  const userRole = useProviderValue(userRoleProvider);

  const createTestBooking = async () => {
    try {
      if (userRole?.isClient) {
        await bookingActions.createBooking({
          provider_id: 'test-provider-id',
          service_type: 'oil_change',
          scheduled_date: new Date().toISOString(),
          description: 'Test booking from provider system',
        });
        alert('Booking created successfully!');
      }
    } catch (error) {
      alert(`Error: ${error}`);
    }
  };

  if (!dashboard?.data) {
    return <Text>Loading booking data...</Text>;
  }

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Booking Dashboard</Text>
      <Text>Dashboard Type: {dashboard.type}</Text>

      {dashboard.type === 'client' && (
        <View>
          <Text>Active Bookings: {dashboard.data.activeBookings?.length || 0}</Text>
          <Text>Total Bookings: {dashboard.data.totalBookings || 0}</Text>
          <Text>Pending: {dashboard.data.pendingBookings || 0}</Text>

          <TouchableOpacity style={styles.button} onPress={createTestBooking}>
            <Text style={styles.buttonText}>Create Test Booking</Text>
          </TouchableOpacity>
        </View>
      )}

      {dashboard.type === 'provider' && (
        <View>
          <Text>Incoming Requests: {dashboard.data.incomingRequests?.length || 0}</Text>
          <Text>Scheduled: {dashboard.data.scheduledBookings?.length || 0}</Text>
          <Text>Today's Bookings: {dashboard.data.todaysBookings || 0}</Text>
          <Text>Total Revenue: ${dashboard.data.revenue?.total || 0}</Text>
          <Text>Monthly Revenue: ${dashboard.data.revenue?.monthly || 0}</Text>
        </View>
      )}
    </View>
  );
};

// Notification usage example
const NotificationSection: React.FC = () => {
  const unreadCount = useProviderValue(unreadCountProvider);
  const [notificationActions] = useProviderState(notificationActionsProvider);

  const markAllAsRead = async () => {
    try {
      await notificationActions.markAllAsRead();
      alert('All notifications marked as read!');
    } catch (error) {
      alert(`Error: ${error}`);
    }
  };

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Notifications</Text>
      <Text>Unread Count: {unreadCount || 0}</Text>

      {(unreadCount || 0) > 0 && (
        <TouchableOpacity style={styles.button} onPress={markAllAsRead}>
          <Text style={styles.buttonText}>Mark All Read</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

// Navigation usage example
const NavigationSection: React.FC = () => {
  const tabConfig = useProviderValue(tabConfigProvider);
  const quickActions = useProviderValue(quickActionsProvider);

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>Navigation</Text>

      <Text style={styles.subsectionTitle}>Available Tabs:</Text>
      {tabConfig?.map((tab, index) => (
        <Text key={index}>• {tab.title} {tab.badge ? `(${tab.badge})` : ''}</Text>
      ))}

      <Text style={styles.subsectionTitle}>Quick Actions:</Text>
      {quickActions?.map((action, index) => (
        <View key={index} style={styles.quickAction}>
          <Text style={styles.quickActionTitle}>{action.title}</Text>
          <Text style={styles.quickActionSubtitle}>{action.subtitle}</Text>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f5f5f5',
  },
  section: {
    backgroundColor: 'white',
    padding: 16,
    marginBottom: 16,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  subsectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 8,
    color: '#666',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 12,
    borderRadius: 6,
    marginTop: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: '600',
  },
  quickAction: {
    marginBottom: 8,
  },
  quickActionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  quickActionSubtitle: {
    fontSize: 12,
    color: '#666',
  },
});