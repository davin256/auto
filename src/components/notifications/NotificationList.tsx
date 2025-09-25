import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useNotifications } from '@/src/hooks/useNotifications';
import { NotificationCard } from './NotificationCard';
import { MarketplaceNotification, NotificationCategory } from '@/src/types/notifications';

interface NotificationListProps {
  filter?: NotificationCategory | 'all';
  showHeader?: boolean;
  showFilters?: boolean;
  maxItems?: number;
  onNotificationPress?: (notification: MarketplaceNotification) => void;
  emptyStateMessage?: string;
}

const colors = {
  primary: '#f5f5f5',
  secondary: '#ffffff',
  gray: '#666666',
  lightGray: '#b0b0b0',
  darkGray: '#333333',
  white: '#ffffff',
  accent: '#007AFF',
  success: '#27AE60',
  warning: '#F39C12',
  danger: '#E74C3C',
};

export const NotificationList: React.FC<NotificationListProps> = ({
  filter = 'all',
  showHeader = true,
  showFilters = true,
  maxItems,
  onNotificationPress,
  emptyStateMessage = 'No notifications yet',
}) => {
  const {
    notifications,
    unreadCount,
    loading,
    refreshNotifications,
    markAllAsRead,
    clearAllNotifications,
  } = useNotifications();

  const [selectedFilter, setSelectedFilter] = useState<NotificationCategory | 'all'>(filter);
  const [refreshing, setRefreshing] = useState(false);

  // Filter notifications
  const filteredNotifications = React.useMemo(() => {
    let filtered = notifications;

    if (selectedFilter !== 'all') {
      // Map notification types to categories
      filtered = notifications.filter(notification => {
        const category = getNotificationCategory(notification.type);
        return category === selectedFilter;
      });
    }

    if (maxItems) {
      filtered = filtered.slice(0, maxItems);
    }

    return filtered;
  }, [notifications, selectedFilter, maxItems]);

  const handleRefresh = async () => {
    setRefreshing(true);
    await refreshNotifications();
    setRefreshing(false);
  };

  const handleMarkAllRead = () => {
    if (unreadCount === 0) return;

    Alert.alert(
      'Mark All Read',
      `Mark all ${unreadCount} notifications as read?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Mark All Read',
          onPress: async () => {
            const success = await markAllAsRead();
            if (!success) {
              Alert.alert('Error', 'Failed to mark notifications as read');
            }
          },
        },
      ]
    );
  };

  const handleClearAll = () => {
    Alert.alert(
      'Clear All Notifications',
      'This will permanently delete all your notifications. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear All',
          style: 'destructive',
          onPress: async () => {
            const success = await clearAllNotifications();
            if (!success) {
              Alert.alert('Error', 'Failed to clear notifications');
            }
          },
        },
      ]
    );
  };

  const renderHeader = () => {
    if (!showHeader) return null;

    return (
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>Notifications</Text>
          {unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadBadgeText}>{unreadCount}</Text>
            </View>
          )}
        </View>

        <View style={styles.headerActions}>
          {unreadCount > 0 && (
            <TouchableOpacity
              style={styles.headerAction}
              onPress={handleMarkAllRead}
            >
              <Text style={styles.headerActionText}>Mark All Read</Text>
            </TouchableOpacity>
          )}

          {notifications.length > 0 && (
            <TouchableOpacity
              style={[styles.headerAction, styles.clearAction]}
              onPress={handleClearAll}
            >
              <Text style={styles.clearActionText}>Clear All</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  const renderFilters = () => {
    if (!showFilters) return null;

    const filterOptions: Array<{ id: NotificationCategory | 'all'; name: string }> = [
      { id: 'all', name: 'All' },
      { id: 'booking_updates', name: 'Bookings' },
      { id: 'payment_updates', name: 'Payments' },
      { id: 'messages', name: 'Messages' },
      { id: 'reviews', name: 'Reviews' },
      { id: 'promotions', name: 'Offers' },
      { id: 'system_updates', name: 'System' },
    ];

    return (
      <View style={styles.filtersContainer}>
        <FlatList
          data={filterOptions}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.filterChip,
                selectedFilter === item.id && styles.filterChipActive,
              ]}
              onPress={() => setSelectedFilter(item.id)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  selectedFilter === item.id && styles.filterChipTextActive,
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.filtersContent}
        />
      </View>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Text style={styles.emptyStateIcon}>🔔</Text>
      <Text style={styles.emptyStateTitle}>No Notifications</Text>
      <Text style={styles.emptyStateMessage}>{emptyStateMessage}</Text>
    </View>
  );

  const renderNotificationItem = ({ item }: { item: MarketplaceNotification }) => (
    <NotificationCard
      notification={item}
      onPress={onNotificationPress}
      showActions={true}
    />
  );

  if (loading && notifications.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.loadingText}>Loading notifications...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {renderHeader()}
      {renderFilters()}

      <FlatList
        data={filteredNotifications}
        keyExtractor={(item, index) => item.id || `notification-${index}-${item.createdAt || Date.now()}`}
        renderItem={renderNotificationItem}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.listContent,
          filteredNotifications.length === 0 && styles.emptyListContent,
        ]}
        ListEmptyComponent={renderEmptyState}
      />
    </View>
  );
};

// Helper function to map notification types to categories
function getNotificationCategory(type: string): NotificationCategory {
  const categoryMap: Record<string, NotificationCategory> = {
    // Booking
    'booking_confirmed': 'booking_updates',
    'booking_cancelled': 'booking_updates',
    'booking_completed': 'booking_updates',
    'booking_reminder': 'booking_updates',
    'booking_payment_due': 'booking_updates',
    'booking_rescheduled': 'booking_updates',

    // Provider
    'provider_application_approved': 'provider_updates',
    'provider_application_rejected': 'provider_updates',
    'provider_subscription_expiring': 'provider_updates',
    'provider_new_booking': 'booking_updates',
    'provider_payment_received': 'payment_updates',
    'provider_review_received': 'reviews',

    // Payment
    'payment_successful': 'payment_updates',
    'payment_failed': 'payment_updates',
    'payment_refunded': 'payment_updates',
    'subscription_renewed': 'payment_updates',
    'subscription_cancelled': 'payment_updates',

    // Social/Reviews
    'review_reminder': 'reviews',
    'review_reply': 'reviews',
    'new_message': 'messages',

    // Marketing
    'promotional_offer': 'promotions',
    'seasonal_promotion': 'promotions',
    'loyalty_reward': 'promotions',

    // System
    'maintenance_notice': 'system_updates',
    'feature_announcement': 'system_updates',
    'security_alert': 'system_updates',
  };

  return categoryMap[type] || 'system_updates';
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
  header: {
    backgroundColor: colors.white,
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.darkGray,
    marginRight: 12,
  },
  unreadBadge: {
    backgroundColor: colors.accent,
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    minWidth: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unreadBadgeText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 16,
  },
  headerAction: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: colors.accent,
  },
  headerActionText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  clearAction: {
    backgroundColor: colors.danger,
  },
  clearActionText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  filtersContainer: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.lightGray,
  },
  filtersContent: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    gap: 12,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.primary,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  filterChipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '500',
    color: colors.darkGray,
  },
  filterChipTextActive: {
    color: colors.white,
  },
  listContent: {
    padding: 20,
  },
  emptyListContent: {
    flex: 1,
    justifyContent: 'center',
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyStateIcon: {
    fontSize: 48,
    marginBottom: 16,
    opacity: 0.5,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 8,
  },
  emptyStateMessage: {
    fontSize: 14,
    color: colors.gray,
    textAlign: 'center',
    lineHeight: 20,
  },
});