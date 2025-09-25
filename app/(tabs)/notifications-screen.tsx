import React from 'react';
import { View, Text, StyleSheet, StatusBar } from 'react-native';
import { NotificationList } from '@/src/components/notifications';

export default function NotificationsScreen() {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <Text style={styles.title}>Notifications</Text>
      <NotificationList showHeader={false} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 20, fontWeight: '800', marginBottom: 12 },
});
