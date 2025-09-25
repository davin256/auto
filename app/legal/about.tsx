import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About Auto Swift</Text>
      <Text style={styles.text}>Version 1.0.3 — Automotive marketplace built with Expo Router + Supabase.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 20, fontWeight: '800', marginBottom: 8 },
  text: { color: '#666' },
});

