import React, { useState } from 'react';
import { StatusBar, View, StyleSheet, TouchableOpacity, Text } from 'react-native';
import { Stack, useRouter, useSegments } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import ServiceSearchModal from './ServiceSearchModal';

export default function ClientLayout() {
  const [searchVisible, setSearchVisible] = useState(false);
  const router = useRouter();
  const segments = useSegments();

  // Determine the current route (last segment)
  const currentRoute = `/${segments[1] || ''}`;

  const isActive = (route: string) => route === currentRoute;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: '#000' },
        }}
      />
      <ServiceSearchModal visible={searchVisible} onClose={() => setSearchVisible(false)} />

      <View style={styles.tabBar}>
        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.replace('/')}
        >
          <Ionicons name="home" size={26} color={isActive('/') ? '#f00' : '#fff'} />
          <Text style={[styles.tabLabel, isActive('/') && styles.activeTabLabel]}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => setSearchVisible(true)}
        >
          <Ionicons name="search" size={26} color={searchVisible ? '#f00' : '#fff'} />
          <Text style={[styles.tabLabel, searchVisible && styles.activeTabLabel]}>Service</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tabItem}
          onPress={() => router.replace('/profile')}
        >
          <Ionicons name="person" size={26} color={isActive('/profile') ? '#f00' : '#fff'} />
          <Text style={[styles.tabLabel, isActive('/profile') && styles.activeTabLabel]}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#111',
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: '#222',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  tabItem: {
    alignItems: 'center',
    flex: 1,
    paddingVertical: 6,
  },
  tabLabel: {
    color: '#fff',
    fontSize: 12,
    marginTop: 2,
  },
  activeTabLabel: {
    color: '#f00',
  },
});
