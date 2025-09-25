import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useProvider, useProviderState } from '@/src/providers/core';
import { bookingActionsProvider } from '@/src/providers/booking/bookingProviders';
import { authStateProvider, userRoleProvider } from '@/src/providers/auth/authProviders';
import type { Booking } from '@/src/types/models';

interface EnhancedBookingCardProps {
  booking: Booking;
  onPress?: () => void;
}

/**
 * Enhanced BookingCard that uses the provider system for actions
 * This eliminates multiple database calls and provides real-time updates
 */
export const EnhancedBookingCard: React.FC<EnhancedBookingCardProps> = ({
  booking,
  onPress
}) => {
  const authState = useProvider(authStateProvider);
  const userRole = useProvider(userRoleProvider);
  const [bookingActions] = useProviderState(bookingActionsProvider);

  // Determine available actions based on user role and booking status
  const getAvailableActions = () => {
    const actions = [];

    if (userRole.data?.isClient && booking.client_id === authState.data?.user?.id) {
      // Client actions
      if (booking.status === 'pending') {
        actions.push({
          label: 'Cancel',
          action: () => handleCancel(),
          style: 'danger'
        });
      }
      if (['pending', 'confirmed'].includes(booking.status)) {
        actions.push({
          label: 'Reschedule',
          action: () => handleReschedule(),
          style: 'secondary'
        });
      }
    }

    if (userRole.data?.isProvider && booking.provider_id === authState.data?.user?.id) {
      // Provider actions
      if (booking.status === 'pending') {
        actions.push(
          {
            label: 'Accept',
            action: () => handleAccept(),
            style: 'success'
          },
          {
            label: 'Reject',
            action: () => handleReject(),
            style: 'danger'
          }
        );
      }
      if (booking.status === 'confirmed') {
        actions.push({
          label: 'Start Service',
          action: () => handleStartService(),
          style: 'primary'
        });
      }
      if (booking.status === 'in_progress') {
        actions.push({
          label: 'Complete',
          action: () => handleComplete(),
          style: 'success'
        });
      }
    }

    return actions;
  };

  // Action handlers using provider actions (no direct database calls)
  const handleAccept = async () => {
    try {
      await bookingActions.acceptBooking(booking.id);
      // Provider system automatically updates all dependent UI components
    } catch (error) {
      console.error('Error accepting booking:', error);
    }
  };

  const handleReject = async () => {
    try {
      await bookingActions.rejectBooking(booking.id, 'Provider unavailable');
      // Provider system automatically updates all dependent UI components
    } catch (error) {
      console.error('Error rejecting booking:', error);
    }
  };

  const handleStartService = async () => {
    try {
      await bookingActions.startService(booking.id);
      // Provider system automatically updates all dependent UI components
    } catch (error) {
      console.error('Error starting service:', error);
    }
  };

  const handleComplete = async () => {
    try {
      await bookingActions.completeService(booking.id, 'Service completed successfully');
      // Provider system automatically updates all dependent UI components
    } catch (error) {
      console.error('Error completing service:', error);
    }
  };

  const handleCancel = async () => {
    try {
      await bookingActions.cancelBooking(booking.id, 'Client cancellation');
      // Provider system automatically updates all dependent UI components
    } catch (error) {
      console.error('Error cancelling booking:', error);
    }
  };

  const handleReschedule = async () => {
    try {
      const newDate = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(); // Tomorrow
      await bookingActions.rescheduleBooking(booking.id, newDate);
      // Provider system automatically updates all dependent UI components
    } catch (error) {
      console.error('Error rescheduling booking:', error);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return '#FFA500';
      case 'confirmed': return '#007AFF';
      case 'in_progress': return '#34C759';
      case 'completed': return '#00C896';
      case 'cancelled': return '#FF3B30';
      default: return '#8E8E93';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const availableActions = getAvailableActions();

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <Text style={styles.serviceType}>{booking.service_type}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(booking.status) }]}>
          <Text style={styles.statusText}>{booking.status.toUpperCase()}</Text>
        </View>
      </View>

      <View style={styles.details}>
        <Text style={styles.date}>{formatDate(booking.scheduled_date)}</Text>
        {booking.description && (
          <Text style={styles.description} numberOfLines={2}>
            {booking.description}
          </Text>
        )}
        {booking.location && (
          <Text style={styles.location}>{booking.location}</Text>
        )}
        {booking.total_amount && (
          <Text style={styles.amount}>${booking.total_amount}</Text>
        )}
      </View>

      {availableActions.length > 0 && (
        <View style={styles.actions}>
          {availableActions.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.actionButton, styles[`${action.style}Button`]]}
              onPress={action.action}
            >
              <Text style={[styles.actionText, styles[`${action.style}Text`]]}>
                {action.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Provider Performance Benefits Indicator */}
      {__DEV__ && (
        <View style={styles.devIndicator}>
          <Text style={styles.devText}>
            ⚡ Provider System: No duplicate DB calls
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  serviceType: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    flex: 1,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  details: {
    marginBottom: 16,
  },
  date: {
    fontSize: 16,
    fontWeight: '500',
    color: '#007AFF',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
    lineHeight: 18,
  },
  location: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  amount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#00C896',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  actionButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    minWidth: 80,
    alignItems: 'center',
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
  },
  // Action button styles
  primaryButton: { backgroundColor: '#007AFF' },
  primaryText: { color: 'white' },
  secondaryButton: { backgroundColor: '#F0F0F0', borderWidth: 1, borderColor: '#CCC' },
  secondaryText: { color: '#333' },
  successButton: { backgroundColor: '#34C759' },
  successText: { color: 'white' },
  dangerButton: { backgroundColor: '#FF3B30' },
  dangerText: { color: 'white' },
  // Dev indicator
  devIndicator: {
    marginTop: 8,
    padding: 6,
    backgroundColor: '#E8F5E8',
    borderRadius: 4,
    borderLeftWidth: 3,
    borderLeftColor: '#34C759',
  },
  devText: {
    fontSize: 11,
    color: '#666',
    fontStyle: 'italic',
  },
});