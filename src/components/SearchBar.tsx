// components/SearchBar.tsx
import { useState } from 'react';
import { View, TextInput, StyleSheet, Text, ActivityIndicator } from 'react-native';
import { Link } from 'expo-router';
import { supabase } from '@/src/services/supabase';

export default function ServiceSearch() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const searchServices = async (text: string) => {
    setQuery(text);
    if (text.length > 2) {
      setLoading(true);
      const { data, error } = await supabase
        .from('service_items')
        .select('*, service_categories(name)')
        .ilike('name', `%${text}%`);
      
      if (!error) setResults(data || []);
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search for services..."
        placeholderTextColor="#888"
        style={styles.input}
        value={query}
        onChangeText={searchServices}
      />
      
      {loading && <ActivityIndicator color="#007AFF" />}
      
     // ...existing code...
{results.map(service => (
  <Link
    key={service.id}
    
    href={{
        // @ts-expect-error: Dynamic routes are allowed by Expo Router, TypeScript may not infer them
      pathname: '/providers/[id]',
      params: { id: service.id?.toString() },
    }}
    style={styles.resultItem}
  >
    <Text style={styles.serviceName}>{service.name}</Text>
    <Text style={styles.category}>{service.service_categories.name}</Text>
  </Link>
))}
// ...existing code...
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  input: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    color: '#fff',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
  },
  resultItem: {
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  serviceName: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  category: {
    color: '#888',
    fontSize: 14,
  },
});
