// app/(client)/serviceBay.tsx
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { supabase } from '@/src/services/supabase';
import { useRouter } from 'expo-router';

export default function ServiceBayScreen() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true);
      const { data: category, error: catError } = await supabase
        .from('service_categories')
        .select('id')
        .eq('name', 'Service Bays')
        .single();

      if (catError) {
        console.error(catError);
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('service_items')
        .select('*')
        .eq('category_id', category.id);

      if (!error) setServices(data || []);
      else console.error(error);

      setLoading(false);
    };

    fetchServices();
  }, []);

  const handlePress = async (item: any) => {
    const { data: providers } = await supabase
      .from('provider_services')
      .select('id')
      .eq('service_item_id', item.id);

    if (providers && providers.length > 0) {
      router.push({
        pathname: '/(client)/book-service',
        params: {
          serviceItemId: item.id,
          serviceItemName: item.name,
        },
      });
    } else {
      Alert.alert('No Provider', 'No service provider available for this item.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Service Bays</Text>
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <FlatList
          data={services}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.item} onPress={() => handlePress(item)}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.desc}>{item.description}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', padding: 16 },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 16,
  },
  item: {
    marginBottom: 12,
    padding: 12,
    backgroundColor: '#111',
    borderRadius: 6,
  },
  name: { color: '#00BFFF', fontSize: 18, fontWeight: '600' },
  desc: { color: '#ccc', fontSize: 14 },
});
