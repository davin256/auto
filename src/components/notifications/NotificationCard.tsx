import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Animated,
} from 'react-native';
import { PanGestureHandler, State } from 'react-native-gesture-handler';
import { PanGestureHandlerGestureEvent, PanGestureHandlerStateChangeEvent } from 'react-native-gesture-handler';
import { MarketplaceNotification } from '@/src/types/notifications';
import { useNotifications } from '@/src/hooks/useNotifications';
import { useRouter } from 'expo-router';
import { ProviderNotificationActions } from '@/src/services/providerNotificationActions';

interface NotificationCardProps {
  notification: MarketplaceNotification;
  onPress?: (notification: MarketplaceNotification) => void;
  onDelete?: (notificationId: string) => void;
  showActions?: boolean;
  enableSwipeActions?: boolean;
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

export const NotificationCard: React.FC<NotificationCardProps> = ({
  notification,
  onPress,
  onDelete,
  showActions = true,
  enableSwipeActions = true,
}) => {
  const { markAsRead, deleteNotification } = useNotifications();
  const router = useRouter();

  // Animation values for swipe gestures
  const translateX = useRef(new Animated.Value(0)).current;
  const rowScale = useRef(new Animated.Value(1)).current;
  const rightActionsOpacity = useRef(new Animated.Value(0)).current;

  const isUnread = !notification.readAt;
  const timeAgo = getTimeAgo(notification.createdAt);
  const icon = getNotificationIcon(notification.type);
  const iconColor = getNotificationColor(notification.type);

  const handlePress = async () => {
    try {
      // Mark as read if unread and has valid ID
      if (isUnread && notification.id) {
        await markAsRead(notification.id);
      }

      // Custom handler or use notification actions service
      if (onPress) {
        onPress(notification);
      } else {
        ProviderNotificationActions.handleNotificationAction(notification);
      }
    } catch (error) {
      console.error('Error handling notification press:', error);
    }
  };

  const handleDelete = async () => {
    if (!notification.id) {
      Alert.alert('Error', 'Cannot delete notification: Invalid ID');
      return;
    }

    if (onDelete) {
      onDelete(notification.id);
    } else {
      Alert.alert(
        'Delete Notification',
        'Are you sure you want to delete this notification?',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Delete',
            style: 'destructive',
            onPress: async () => {
              try {
                const success = await deleteNotification(notification.id!);
                if (!success) {
                  Alert.alert('Error', 'Failed to delete notification');
                }
              } catch (error) {
                console.error('Error deleting notification:', error);
                Alert.alert('Error', 'Failed to delete notification');
              }
            },
          },
        ]
      );
    }
  };

  // Swipe gesture handlers
  const onGestureEvent = Animated.event(
    [{ nativeEvent: { translationX: translateX } }],
    { useNativeDriver: false }
  );

  const onHandlerStateChange = (event: PanGestureHandlerStateChangeEvent) => {
    if (!enableSwipeActions) return;

    const { state, translationX } = event.nativeEvent;

    if (state === State.ACTIVE) {
      const opacity = Math.min(Math.abs(translationX) / 100, 1);
      rightActionsOpacity.setValue(opacity);
    } else if (state === State.END) {
      const threshold = -80;

      if (translationX < threshold) {
        // Swipe left - trigger delete
        Animated.parallel([
          Animated.timing(translateX, {
            toValue: -200,
            duration: 200,
            useNativeDriver: false,
          }),
          Animated.timing(rowScale, {
            toValue: 0,
            duration: 200,
            useNativeDriver: false,
          }),
        ]).start(() => {
          handleDelete();
        });
      } else {
        // Snap back
        Animated.parallel([
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: false,
            tension: 100,
            friction: 8,
          }),
          Animated.timing(rightActionsOpacity, {
            toValue: 0,
            duration: 200,
            useNativeDriver: false,
          }),
        ]).start();
      }
    }
  };

  const handleQuickMarkRead = async () => {
    if (isUnread && notification.id) {
      try {
        await markAsRead(notification.id);
        // Reset swipe position
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: false,
        }).start();
      } catch (error) {
        console.error('Error marking as read:', error);
      }
    }
  };

  if (!enableSwipeActions) {
    return (
      <TouchableOpacity
        style={[
          styles.container,
          isUnread && styles.unreadContainer,
        ]}
        onPress={handlePress}
        activeOpacity={0.7}
      >
        {/* Unread Indicator */}
        {isUnread && <View style={styles.unreadIndicator} />}

        {/* Icon */}
        <View style={[styles.iconContainer, { backgroundColor: `${iconColor}20` }]}>
          <Text style={[styles.icon, { color: iconColor }]}>{icon}</Text>
        </View>

        {/* Content */}
        <View style={styles.contentContainer}>
          <View style={styles.header}>
            <Text style={[styles.title, isUnread && styles.unreadText]} numberOfLines={2}>
              {notification.title}
            </Text>
            <Text style={styles.timeAgo}>{timeAgo}</Text>
          </View>

          <Text style={styles.body} numberOfLines={3}>
            {notification.body}
          </Text>

          {/* Action buttons */}
          {showActions && (
            <View style={styles.actions}>
              {(notification.actionUrl || ProviderNotificationActions.shouldShowAction(notification.type)) && (
                <TouchableOpacity style={styles.actionButton} onPress={handlePress}>
                  <Text style={styles.actionButtonText}>
                    {ProviderNotificationActions.getActionText(notification.type)}
                  </Text>
                </TouchableOpacity>
              )}

              {isUnread && notification.id && (
                <TouchableOpacity
                  style={[styles.actionButton, styles.markReadButton]}
                  onPress={async () => {
                    try {
                      await markAsRead(notification.id!);
                    } catch (error) {
                      console.error('Error marking as read:', error);
                      Alert.alert('Error', 'Failed to mark as read');
                    }
                  }}
                >
                  <Text style={styles.markReadButtonText}>Mark Read</Text>
                </TouchableOpacity>
              )}

              {notification.id && (
                <TouchableOpacity
                  style={[styles.actionButton, styles.deleteButton]}
                  onPress={handleDelete}
                >
                  <Text style={styles.deleteButtonText}>Delete</Text>
                </TouchableOpacity>
              )}
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.swipeContainer}>
      {/* Background Actions */}
      <Animated.View
        style={[
          styles.rightActions,
          { opacity: rightActionsOpacity },
        ]}
      >
        {isUnread && notification.id && (
          <TouchableOpacity
            style={[styles.swipeAction, styles.markReadAction]}
            onPress={handleQuickMarkRead}
          >
            <Text style={styles.swipeActionText}>✓</Text>
            <Text style={styles.swipeActionLabel}>Read</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.swipeAction, styles.deleteAction]}
          onPress={handleDelete}
        >
          <Text style={styles.swipeActionText}>🗑</Text>
          <Text style={styles.swipeActionLabel}>Delete</Text>
        </TouchableOpacity>
      </Animated.View>

      {/* Main Card */}
      <PanGestureHandler
        onGestureEvent={onGestureEvent}
        onHandlerStateChange={onHandlerStateChange}
        activeOffsetX={[-10, 10]}
      >
        <Animated.View
          style={[
            { transform: [{ translateX }, { scale: rowScale }] },
          ]}
        >
          <TouchableOpacity
            style={[
              styles.container,
              isUnread && styles.unreadContainer,
            ]}
            onPress={handlePress}
            activeOpacity={0.7}
          >
            {/* Unread Indicator */}
            {isUnread && <View style={styles.unreadIndicator} />}

            {/* Icon */}
            <View style={[styles.iconContainer, { backgroundColor: `${iconColor}20` }]}>
              <Text style={[styles.icon, { color: iconColor }]}>{icon}</Text>
            </View>

            {/* Content */}
            <View style={styles.contentContainer}>
              <View style={styles.header}>
                <Text style={[styles.title, isUnread && styles.unreadText]} numberOfLines={2}>
                  {notification.title}
                </Text>
                <Text style={styles.timeAgo}>{timeAgo}</Text>
              </View>

              <Text style={styles.body} numberOfLines={3}>
                {notification.body}
              </Text>

              {/* Action buttons */}
              {showActions && (
                <View style={styles.actions}>
                  {(notification.actionUrl || ProviderNotificationActions.shouldShowAction(notification.type)) && (
                    <TouchableOpacity style={styles.actionButton} onPress={handlePress}>
                      <Text style={styles.actionButtonText}>
                        {ProviderNotificationActions.getActionText(notification.type)}
                      </Text>
                    </TouchableOpacity>
                  )}

                  {isUnread && notification.id && (
                    <TouchableOpacity
                      style={[styles.actionButton, styles.markReadButton]}
                      onPress={async () => {
                        try {
                          await markAsRead(notification.id!);
                        } catch (error) {
                          console.error('Error marking as read:', error);
                          Alert.alert('Error', 'Failed to mark as read');
                        }
                      }}
                    >
                      <Text style={styles.markReadButtonText}>Mark Read</Text>
                    </TouchableOpacity>
                  )}

                  {notification.id && (
                    <TouchableOpacity
                      style={[styles.actionButton, styles.deleteButton]}
                      onPress={handleDelete}
                    >
                      <Text style={styles.deleteButtonText}>Delete</Text>
                    </TouchableOpacity>
                  )}
                </View>
              )}
            </View>
          </TouchableOpacity>
        </Animated.View>
      </PanGestureHandler>
    </View>
  );
};

// Helper functions
function getTimeAgo(dateString: string | null | undefined): string {
  if (!dateString) return 'Unknown';

  try {
    const now = new Date();
    const date = new Date(dateString);

    // Check if date is valid
    if (isNaN(date.getTime())) {
      return 'Invalid date';
    }

    const diffMs = now.getTime() - date.getTime();

    // Handle future dates
    if (diffMs < 0) {
      return 'Just now';
    }

    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
    const diffWeeks = Math.floor(diffDays / 7);
    const diffMonths = Math.floor(diffDays / 30);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    if (diffWeeks < 4) return `${diffWeeks}w ago`;
    if (diffMonths < 12) return `${diffMonths}mo ago`;

    return date.toLocaleDateString();
  } catch (error) {
    console.error('Error parsing date:', dateString, error);
    return 'Unknown';
  }
}

function getNotificationIcon(type: string): string {
  const iconMap: Record<string, string> = {
    // Booking
    'booking_confirmed': '✅',
    'booking_cancelled': '❌',
    'booking_completed': '🎉',
    'booking_reminder': '⏰',
    'booking_payment_due': '💳',
    'booking_rescheduled': '📅',

    // Provider
    'provider_application_approved': '🎉',
    'provider_application_rejected': '❌',
    'provider_subscription_expiring': '⚠️',
    'provider_new_booking': '📅',
    'provider_payment_received': '💰',
    'provider_review_received': '⭐',

    // Payment
    'payment_successful': '💳',
    'payment_failed': '❌',
    'payment_refunded': '💰',
    'subscription_renewed': '🔄',
    'subscription_cancelled': '❌',

    // Social/Reviews
    'review_reminder': '⭐',
    'review_reply': '💬',
    'new_message': '💬',

    // Marketing
    'promotional_offer': '🎉',
    'seasonal_promotion': '🎊',
    'loyalty_reward': '🎁',

    // System
    'maintenance_notice': '🔧',
    'feature_announcement': '🆕',
    'security_alert': '🛡️',
  };

  return iconMap[type] || '📢';
}

function getNotificationColor(type: string): string {
  const colorMap: Record<string, string> = {
    // Success/Positive
    'booking_confirmed': colors.success,
    'booking_completed': colors.success,
    'provider_application_approved': colors.success,
    'provider_payment_received': colors.success,
    'payment_successful': colors.success,
    'payment_refunded': colors.success,

    // Warning/Attention
    'booking_reminder': colors.warning,
    'booking_payment_due': colors.warning,
    'provider_subscription_expiring': colors.warning,
    'review_reminder': colors.warning,

    // Error/Negative
    'booking_cancelled': colors.danger,
    'provider_application_rejected': colors.danger,
    'payment_failed': colors.danger,
    'subscription_cancelled': colors.danger,

    // Info/Neutral
    'provider_new_booking': colors.accent,
    'new_message': colors.accent,
    'promotional_offer': colors.accent,
    'feature_announcement': colors.accent,
  };

  return colorMap[type] || colors.gray;
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
    borderLeftWidth: 3,
    borderLeftColor: 'transparent',
  },
  unreadContainer: {
    backgroundColor: '#F8F9FA',
    borderLeftColor: colors.accent,
  },
  unreadIndicator: {
    position: 'absolute',
    top: 16,
    left: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  icon: {
    fontSize: 20,
  },
  contentContainer: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  title: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginRight: 8,
  },
  unreadText: {
    fontWeight: '700',
    color: colors.darkGray,
  },
  timeAgo: {
    fontSize: 12,
    color: colors.gray,
    fontWeight: '500',
  },
  body: {
    fontSize: 14,
    color: colors.gray,
    lineHeight: 20,
    marginBottom: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: colors.primary,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  actionButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.darkGray,
  },
  markReadButton: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  markReadButtonText: {
    color: colors.white,
  },
  deleteButton: {
    backgroundColor: colors.danger,
    borderColor: colors.danger,
  },
  deleteButtonText: {
    color: colors.white,
  },
  // Swipe action styles
  swipeContainer: {
    position: 'relative',
    marginBottom: 12,
  },
  rightActions: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingRight: 16,
    zIndex: 1,
  },
  swipeAction: {
    width: 60,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    borderRadius: 8,
  },
  markReadAction: {
    backgroundColor: colors.accent,
  },
  deleteAction: {
    backgroundColor: colors.danger,
  },
  swipeActionText: {
    fontSize: 18,
    color: colors.white,
    marginBottom: 2,
  },
  swipeActionLabel: {
    fontSize: 10,
    color: colors.white,
    fontWeight: '600',
  },
});