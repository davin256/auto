import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { providerServiceService } from '@/src/services/providerServiceService';
import { CompactProviderCard } from '@/src/components/marketplace';
import { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { enhancedBookingService } from '@/src/services/enhancedBookingService';

export default function ProvidersScreen() {
  const { service_item_id, service_name } = useLocalSearchParams<{ service_item_id: string, service_name: string }>();
  const router = useRouter();
  const [providers, setProviders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterDate, setFilterDate] = useState<Date | null>(null);
  const [checking, setChecking] = useState(false);
  const [availabilityMap, setAvailabilityMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const fetchProviders = async () => {
      setLoading(true);
      const res = await providerServiceService.searchProvidersByService(String(service_item_id));
      setProviders(res.success ? (res.data || []) : []);
      setLoading(false);
    };
    fetchProviders();
  }, [service_item_id]);

  const checkAvailabilityForDate = async (date: Date) => {
    setChecking(true);
    try {
      const map: Record<string, boolean> = {};
      // In small batches; here simple sequential to keep code minimal
      for (const p of providers) {
        const res = await enhancedBookingService.getAvailableTimeSlots(p.provider_id, date.toISOString(), service_item_id as string);
        map[p.provider_id] = Boolean(res.success && res.data && res.data.some(s => s.available));
      }
      setAvailabilityMap(map);
    } finally {
      setChecking(false);
    }
  };

  const filteredProviders = useMemo(() => {
    if (!filterDate) return providers;
    return providers.filter(p => availabilityMap[p.provider_id]);
  }, [providers, filterDate, availabilityMap]);

  if (loading) return <ActivityIndicator style={{ marginTop: 40 }} />;
  if (!providers.length) return <Text style={{ color: '#fff', marginTop: 40 }}>No providers found for "{service_name}"</Text>;

  return (
    <View style={{ flex: 1, backgroundColor: '#000', padding: 16 }}>
      <Text style={{ color: '#fff', fontSize: 18, fontWeight: '700', marginBottom: 12 }}>Providers for "{service_name}"</Text>

      {/* Date filter */}
      <View style={{ backgroundColor: '#111', borderRadius: 8, padding: 12, marginBottom: 12 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={{ color: '#fff', fontWeight: '600' }}>Filter by Date</Text>
          <TouchableOpacity
            onPress={() => DateTimePickerAndroid.open({
              value: filterDate || new Date(),
              mode: 'date',
              is24Hour: true,
              onChange: async (e, d) => {
                if (!d) return;
                setFilterDate(d);
                await checkAvailabilityForDate(d);
              }
            })}
            style={{ backgroundColor: '#00BFFF', paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 }}
          >
            <Text style={{ color: '#fff', fontWeight: '700' }}>{filterDate ? filterDate.toLocaleDateString() : 'Pick Date'}</Text>
          </TouchableOpacity>
        </View>
        {filterDate && (
          <Text style={{ color: '#aaa', marginTop: 6 }}>
            Showing providers with available slots on {filterDate.toLocaleDateString()}{checking ? ' (checking...)' : ''}
          </Text>
        )}
      </View>
      <FlatList
        data={filteredProviders}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <CompactProviderCard
            provider={{
              id: item.provider_id,
              business_name: (item as any).provider?.provider_profiles?.business_name,
              full_name: (item as any).provider?.full_name,
              email: (item as any).provider?.email,
              city: (item as any).provider?.provider_profiles?.city,
              rating: (item as any).provider?.provider_profiles?.rating,
              price: item.price,
              avatar_url: (item as any).provider?.avatar_url,
            }}
            onPress={() => router.push({ pathname: '/(client)/provider-profile', params: { provider_id: item.provider_id, service_item_id, provider_service_id: item.id } } as never)}
          />
        )}
      />
    </View>
  );
}
