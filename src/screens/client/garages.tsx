import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { supabase } from '@/src/services/supabase';
import { useRouter } from 'expo-router';

export default function GaragesScreen() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const fetchServices = async () => {
      setLoading(true);
      const { data: category, error: catError } = await supabase
        .from('service_categories')
        .select('id')
        .eq('name', 'Garages')
        .single();

      if (catError) {
        console.error('Error fetching category:', catError);
        setLoading(false);
        return;
      }

      if (category?.id) {
        const { data, error } = await supabase
          .from('service_items')
          .select('*')
          .eq('category_id', category.id);

        if (error) {
          console.error('Error fetching services:', error);
        } else {
          setServices(data || []);
        }
      }

      setLoading(false);
    };

    fetchServices();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Garage Services</Text>
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <FlatList
          data={services}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.item}
              onPress={() =>
                router.push({
                  pathname: '/(client)/providers',
                  params: {
                    serviceItemId: item.id,
                    serviceItemName: item.name,
                  },
                })
              }
            >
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
