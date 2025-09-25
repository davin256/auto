import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StyleProp, ViewStyle } from 'react-native';
import { Booking } from '../../types/models';
import { StatusBadge } from '../ui/StatusBadge';

interface BookingCardProps {
  booking: Booking & {
    service_item?: { name: string };
    client?: { full_name: string; email: string };
    provider?: { full_name: string; email: string };
    vehicle?: { model: string; year: number; color: string };
  };
  userRole: 'client' | 'provider';
  onPress?: () => void;
  onStatusUpdate?: (bookingId: string, newStatus: Booking['status']) => void;
  style?: StyleProp<ViewStyle>;
}

export const BookingCard: React.FC<BookingCardProps> = ({
  booking,
  userRole,
  onPress,
  onStatusUpdate,
  style,
}) => {
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch {
      return 'Invalid date';
    }
  };

  const formatTime = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });
    } catch {
      return 'Invalid time';
    }
  };

  const canConfirm = userRole === 'provider' && booking.status === 'pending';
  const canComplete = userRole === 'provider' && booking.status === 'confirmed';

  return (
    <TouchableOpacity
      style={[styles.container, style]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.header}>
        <Text style={styles.serviceName} numberOfLines={1}>
          {booking.service_item?.name || 'Service'}
        </Text>
        <StatusBadge status={booking.status} />
      </View>

      <View style={styles.content}>
        <View style={styles.dateTimeRow}>
          <View style={styles.dateTimeItem}>
            <Text style={styles.dateTimeLabel}>📅</Text>
            <Text style={styles.dateTimeText}>{formatDate(booking.booking_date)}</Text>
          </View>
          <View style={styles.dateTimeItem}>
            <Text style={styles.dateTimeLabel}>🕐</Text>
            <Text style={styles.dateTimeText}>{formatTime(booking.booking_date)}</Text>
          </View>
        </View>

        <View style={styles.participantRow}>
          <Text style={styles.participantLabel}>
            {userRole === 'client' ? '🔧 Provider:' : '👤 Client:'}
          </Text>
          <Text style={styles.participantName}>
            {userRole === 'client'
              ? booking.provider?.full_name || 'Unknown Provider'
              : booking.client?.full_name || 'Unknown Client'
            }
          </Text>
        </View>

        {userRole === 'client' && booking.vehicle && (
          <View style={styles.vehicleRow}>
            <Text style={styles.participantLabel}>🚗 Vehicle:</Text>
            <Text style={styles.participantName}>
              {booking.vehicle.color} {booking.vehicle.year} {booking.vehicle.model}
            </Text>
          </View>
        )}
      </View>

      {userRole === 'provider' && (canConfirm || canComplete) && (
        <View style={styles.actionButtons}>
          {canConfirm && (
            <TouchableOpacity
              style={[styles.actionButton, styles.confirmButton]}
              onPress={() => onStatusUpdate?.(booking.id, 'confirmed')}
            >
              <Text style={styles.actionButtonText}>Confirm</Text>
            </TouchableOpacity>
          )}
          {canComplete && (
            <TouchableOpacity
              style={[styles.actionButton, styles.completeButton]}
              onPress={() => onStatusUpdate?.(booking.id, 'completed')}
            >
              <Text style={styles.actionButtonText}>Complete</Text>
            </TouchableOpacity>
          )}
        </View>
      )}

      <View style={styles.footer}>
        <Text style={styles.viewDetailsText}>Tap to view details →</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  serviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    flex: 1,
    marginRight: 12,
  },
  content: {
    marginBottom: 12,
  },
  dateTimeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  dateTimeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  dateTimeLabel: {
    fontSize: 14,
    marginRight: 6,
  },
  dateTimeText: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  participantRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  vehicleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  participantLabel: {
    fontSize: 14,
    color: '#666666',
    marginRight: 8,
    minWidth: 80,
  },
  participantName: {
    fontSize: 14,
    color: '#333333',
    fontWeight: '500',
    flex: 1,
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12,
  },
  actionButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 6,
    flex: 1,
    alignItems: 'center',
  },
  confirmButton: {
    backgroundColor: '#007AFF',
  },
  completeButton: {
    backgroundColor: '#28A745',
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    paddingTop: 8,
    alignItems: 'flex-end',
  },
  viewDetailsText: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '500',
  },
});