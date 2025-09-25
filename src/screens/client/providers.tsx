import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { supabase } from '@/src/services/supabase';

export default function ProvidersScreen() {
  const { service_item_id, service_name } = useLocalSearchParams<{ service_item_id: string, service_name: string }>();
  const router = useRouter();
  const [providers, setProviders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProviders = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from('provider_services')
        .select('*, users:provider_id(*)')
        .eq('service_item_id', service_item_id)
        .eq('is_available', true);
      setProviders(data || []);
      setLoading(false);
    };
    fetchProviders();
  }, [service_item_id]);

  if (loading) return <ActivityIndicator style={{ marginTop: 40 }} />;
  if (!providers.length) return <Text style={{ color: '#fff', marginTop: 40 }}>No providers found for "{service_name}"</Text>;

  return (
    <View style={{ flex: 1, backgroundColor: '#000', padding: 16 }}>
      <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700', marginBottom: 12 }}>
        Providers for "{service_name}"
      </Text>
      <FlatList
        data={providers}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{
              backgroundColor: '#222',
              borderRadius: 8,
              padding: 14,
              marginBottom: 10,
              flexDirection: 'row',
              alignItems: 'center',
            }}
            onPress={() => router.push({ pathname: '/provider-profile', params: { provider_id: item.provider_id, service_item_id, provider_service_id: item.id } } as never)}
          >
            <Image
              source={item.users.avatar_url ? { uri: item.users.avatar_url } : require('@/assets/images/default-avatar.png')}
              style={{ width: 48, height: 48, borderRadius: 24, marginRight: 12 }}
            />
            <View>
              <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>{item.users.full_name}</Text>
              <Text style={{ color: '#aaa', fontSize: 13 }}>{item.users.email}</Text>
              <Text style={{ color: '#00BFFF', fontSize: 14, marginTop: 2 }}>KES {item.price}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
