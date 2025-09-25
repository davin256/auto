import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { useNotifications } from '@/src/hooks/useNotifications';
import { useRouter } from 'expo-router';

interface NotificationBellProps {
  size?: number;
  color?: string;
  badgeColor?: string;
  showCount?: boolean;
  onPress?: () => void;
}

export const NotificationBell: React.FC<NotificationBellProps> = ({
  size = 24,
  color = '#333',
  badgeColor = '#E74C3C',
  showCount = true,
  onPress,
}) => {
  const { unreadCount } = useNotifications();
  const router = useRouter();

  const handlePress = () => {
    if (onPress) {
      onPress();
    } else {
      router.push('/(tabs)/notifications-screen' as any);
    }
  };

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <View style={styles.bellContainer}>
        {/* Bell Icon - You can replace with your preferred icon library */}
        <Text style={[styles.bellIcon, { fontSize: size, color }]}>🔔</Text>

        {/* Notification Badge */}
        {unreadCount > 0 && (
          <View style={[styles.badge, { backgroundColor: badgeColor }]}>
            <Text style={styles.badgeText}>
              {showCount ? (unreadCount > 99 ? '99+' : unreadCount.toString()) : ''}
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    padding: 4,
  },
  bellContainer: {
    position: 'relative',
  },
  bellIcon: {
    fontSize: 24,
  },
  badge: {
    position: 'absolute',
    top: -6,
    right: -6,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#E74C3C',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'white',
  },
  badgeText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingHorizontal: 2,
  },
});