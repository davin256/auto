import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, Slot } from 'expo-router';
import ServiceSearchModal from './ServiceSearchModal';

export default function ClientLayout() {
  const [searchVisible, setSearchVisible] = useState(false);
  const router = useRouter();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <View style={styles.content}>
        <Slot />
      </View>
      <ServiceSearchModal visible={searchVisible} onClose={() => setSearchVisible(false)} />
      <View style={styles.tabBar}>
        <TouchableOpacity style={styles.tabItem} onPress={() => router.replace('/(client)')}>
          <Ionicons name="home" size={26} color="#fff" />
          <Text style={styles.tabLabel}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => setSearchVisible(true)}>
          <Ionicons name="search" size={26} color="#fff" />
          <Text style={styles.tabLabel}>Service</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.tabItem} onPress={() => router.replace('/(client)/profile')}>
          <Ionicons name="person" size={26} color="#fff" />
          <Text style={styles.tabLabel}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  content: { flex: 1 },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#111',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#222',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabItem: { alignItems: 'center', flex: 1 },
  tabLabel: { color: '#fff', fontSize: 12, marginTop: 2 },
});