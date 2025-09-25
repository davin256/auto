import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import {
  useProvider,
  useProviderState,
  useProviderValue,
} from '@/src/providers/core';
import {
  allNotificationsProvider,
  unreadCountProvider,
  roleBasedNotificationsProvider,
  bookingNotificationsProvider,
  paymentNotificationsProvider,
  messageNotificationsProvider,
  notificationActionsProvider,
} from '@/src/providers/notifications/notificationProviders';
import { userRoleProvider } from '@/src/providers/auth/authProviders';
import type { MarketplaceNotification } from '@/src/types/notifications';

/**
 * Enhanced Notification Center demonstrating:
 * - Real-time notification updates via provider system
 * - Role-based filtering automatically applied
 * - Single data source preventing duplicate calls
 * - Optimistic UI updates
 */
export const EnhancedNotificationCenter: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'booking' | 'payment' | 'message'>('all');

  // Provider system automatically provides real-time updates
  const allNotifications = useProvider(allNotificationsProvider);
  const unreadCount = useProviderValue(unreadCountProvider);
  const userRole = useProviderValue(userRoleProvider);
  const roleBasedNotifications = useProviderValue(roleBasedNotificationsProvider);

  // Category-specific providers (cached and filtered automatically)
  const bookingNotifications = useProviderValue(bookingNotificationsProvider);
  const paymentNotifications = useProviderValue(paymentNotificationsProvider);
  const messageNotifications = useProviderValue(messageNotificationsProvider);

  // Actions provider for notification operations
  const [notificationActions] = useProviderState(notificationActionsProvider);

  // Get filtered notifications based on selected filter
  const getFilteredNotifications = () => {
    switch (selectedFilter) {
      case 'booking':
        return bookingNotifications || [];
      case 'payment':
        return paymentNotifications || [];
      case 'message':
        return messageNotifications || [];
      default:
        return roleBasedNotifications || [];
    }
  };

  // Handle mark as read - uses provider system for optimistic updates
  const handleMarkAsRead = async (notificationId: string) => {
    try {
      await notificationActions.markAsRead(notificationId);
      // Provider system automatically updates all UI components
    } catch (error) {
      Alert.alert('Error', 'Failed to mark notification as read');
    }
  };

  // Handle mark all as read
  const handleMarkAllAsRead = async () => {
    if (unreadCount === 0) return;

    Alert.alert(
      'Mark All Read',
      `Mark all ${unreadCount} notifications as read?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Mark All Read',
          onPress: async () => {
            try {
              await notificationActions.markAllAsRead();
              // Provider system automatically updates all UI components
            } catch (error) {
              Alert.alert('Error', 'Failed to mark notifications as read');
            }
          },
        },
      ]
    );
  };

  // Handle delete notification
  const handleDelete = async (notificationId: string) => {
    try {
      await notificationActions.deleteNotification(notificationId);
      // Provider system automatically updates all UI components
    } catch (error) {
      Alert.alert('Error', 'Failed to delete notification');
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const now = new Date();
    const date = new Date(dateString);
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (days > 0) return `${days}d ago`;
    if (hours > 0) return `${hours}h ago`;
    if (minutes > 0) return `${minutes}m ago`;
    return 'Just now';
  };

  const getNotificationIcon = (type: string) => {
    if (type.includes('booking')) return '📅';
    if (type.includes('payment')) return '💳';
    if (type.includes('message')) return '💬';
    if (type.includes('review')) return '⭐';
    if (type.includes('promotion')) return '🎁';
    return '🔔';
  };

  const renderNotificationCard = (notification: MarketplaceNotification) => (
    <TouchableOpacity
      key={notification.id}
      style={[
        styles.notificationCard,
        !notification.read_at && styles.unreadCard
      ]}
      onPress={() => handleMarkAsRead(notification.id)}
    >
      <View style={styles.notificationHeader}>
        <Text style={styles.notificationIcon}>
          {getNotificationIcon(notification.type)}
        </Text>
        <View style={styles.notificationContent}>
          <Text style={[
            styles.notificationTitle,
            !notification.read_at && styles.unreadTitle
          ]}>
            {notification.title}
          </Text>
          <Text style={styles.notificationBody} numberOfLines={2}>
            {notification.body}
          </Text>
          <Text style={styles.notificationTime}>
            {formatTimeAgo(notification.created_at)}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDelete(notification.id)}
        >
          <Text style={styles.deleteButtonText}>✕</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const filteredNotifications = getFilteredNotifications();

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>Notifications</Text>
          {unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadBadgeText}>{unreadCount}</Text>
            </View>
          )}
        </View>

        {/* Provider System Benefits Indicator */}
        {__DEV__ && (
          <View style={styles.providerInfo}>
            <Text style={styles.providerInfoText}>
              ⚡ Real-time updates via Provider System • Role: {userRole?.role || 'Unknown'}
            </Text>
          </View>
        )}

        {/* Actions */}
        <View style={styles.headerActions}>
          {unreadCount > 0 && (
            <TouchableOpacity
              style={styles.headerAction}
              onPress={handleMarkAllAsRead}
            >
              <Text style={styles.headerActionText}>Mark All Read</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {[
            { id: 'all', name: 'All', count: roleBasedNotifications?.length || 0 },
            { id: 'booking', name: 'Bookings', count: bookingNotifications?.length || 0 },
            { id: 'payment', name: 'Payments', count: paymentNotifications?.length || 0 },
            { id: 'message', name: 'Messages', count: messageNotifications?.length || 0 },
          ].map((filter) => (
            <TouchableOpacity
              key={filter.id}
              style={[
                styles.filterTab,
                selectedFilter === filter.id && styles.activeFilterTab
              ]}
              onPress={() => setSelectedFilter(filter.id as any)}
            >
              <Text style={[
                styles.filterTabText,
                selectedFilter === filter.id && styles.activeFilterTabText
              ]}>
                {filter.name} ({filter.count})
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Notifications List */}
      <ScrollView style={styles.notificationsList} showsVerticalScrollIndicator={false}>
        {allNotifications.loading && (
          <View style={styles.loadingContainer}>
            <Text style={styles.loadingText}>Loading notifications...</Text>
          </View>
        )}

        {allNotifications.error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>Error loading notifications</Text>
            <TouchableOpacity
              style={styles.retryButton}
              onPress={() => allNotifications.refresh?.()}
            >
              <Text style={styles.retryButtonText}>Retry</Text>
            </TouchableOpacity>
          </View>
        )}

        {filteredNotifications.length === 0 && !allNotifications.loading && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyIcon}>🔔</Text>
            <Text style={styles.emptyTitle}>No Notifications</Text>
            <Text style={styles.emptyMessage}>
              You're all caught up! New notifications will appear here.
            </Text>
          </View>
        )}

        {filteredNotifications.map(renderNotificationCard)}
      </ScrollView>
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
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginRight: 12,
  },
  unreadBadge: {
    backgroundColor: '#FF3B30',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unreadBadgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  providerInfo: {
    backgroundColor: '#E3F2FD',
    padding: 8,
    borderRadius: 6,
    marginBottom: 8,
  },
  providerInfoText: {
    fontSize: 11,
    color: '#1976D2',
    textAlign: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  headerAction: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  headerActionText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  filterContainer: {
    backgroundColor: 'white',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  filterTab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginHorizontal: 4,
    borderRadius: 16,
    backgroundColor: '#F0F0F0',
  },
  activeFilterTab: {
    backgroundColor: '#007AFF',
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  activeFilterTabText: {
    color: 'white',
  },
  notificationsList: {
    flex: 1,
    padding: 16,
  },
  notificationCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  unreadCard: {
    borderLeftWidth: 3,
    borderLeftColor: '#007AFF',
  },
  notificationHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  notificationIcon: {
    fontSize: 20,
    marginRight: 12,
    marginTop: 2,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  unreadTitle: {
    color: '#007AFF',
  },
  notificationBody: {
    fontSize: 14,
    color: '#666',
    lineHeight: 18,
    marginBottom: 6,
  },
  notificationTime: {
    fontSize: 12,
    color: '#999',
  },
  deleteButton: {
    padding: 4,
    marginLeft: 8,
  },
  deleteButtonText: {
    fontSize: 16,
    color: '#999',
  },
  loadingContainer: {
    padding: 40,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  errorContainer: {
    padding: 40,
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#FF3B30',
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: 'white',
    fontWeight: '600',
  },
  emptyContainer: {
    padding: 40,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
    opacity: 0.5,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  emptyMessage: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
});