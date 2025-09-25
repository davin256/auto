import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HelpCenterScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Help Center</Text>
      <Text style={styles.text}>FAQs and guides coming soon. For now, contact support from the profile screen.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 20, fontWeight: '800', marginBottom: 8 },
  text: { color: '#666' },
});

