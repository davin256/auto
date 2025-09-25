import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
  Alert,
  Platform,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { supabase } from '@/src/services/supabase';
import { enhancedBookingService } from '@/src/services/enhancedBookingService';
import { providerServiceService } from '@/src/services/providerServiceService';
import { clientVehicleService } from '@/src/services/clientVehicleService';
import { useEffect, useState } from 'react';
import DateTimePicker, {
  DateTimePickerAndroid,
} from '@react-native-community/datetimepicker';
import { Session } from '@supabase/supabase-js';

type Provider = {
  id: string;
  provider_id: string;
  price: number;
  provider: {
    full_name: string;
  };
};

type Vehicle = {
  id: string;
  model: string;
  year: number;
  color: string;
};

export default function BookService() {
  const { serviceItemId, serviceItemName } =
    useLocalSearchParams<{ serviceItemId: string; serviceItemName: string }>();
  const router = useRouter();
  const [providers, setProviders] = useState<Provider[]>([]);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (!session?.user) {
          setLoading(false);
          return;
        }

        setSession(session);

        const [provRes, vehRes] = await Promise.all([
          providerServiceService.searchProvidersByService(String(serviceItemId)),
          clientVehicleService.getUserVehicles(session.user.id),
        ]);

        const formattedProviders = (provRes.success ? provRes.data : [])?.map((service: any) => ({
          id: service.id,
          provider_id: service.provider_id,
          price: service.price,
          provider: {
            full_name: service.provider?.full_name || service.provider?.provider_profiles?.business_name || 'Unknown Provider',
          },
        })) || [];

        setProviders(formattedProviders);
        setVehicles(vehRes.success ? (vehRes.data || []) : []);
      } catch (error) {
        console.error('Error fetching data:', error);
        Alert.alert('Error', 'Failed to load data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [serviceItemId]);

  const handleDateChange = (event: any, date?: Date) => {
    if (date) {
      setSelectedDate(date);
    }
    if (Platform.OS === 'ios') {
      setShowPicker(false);
    }
  };

  const showDateTimePicker = () => {
  if (Platform.OS === 'android') {
    // First, pick the date
    DateTimePickerAndroid.open({
      value: selectedDate,
      onChange: (event, date) => {
        if (date) {
          // Then, pick the time
          DateTimePickerAndroid.open({
            value: date,
            mode: 'time',
            is24Hour: true,
            onChange: (event, time) => {
              if (time) {
                const finalDate = new Date(date);
                finalDate.setHours(time.getHours());
                finalDate.setMinutes(time.getMinutes());
                setSelectedDate(finalDate);
              }
            },
          });
        }
      },
      mode: 'date',
      is24Hour: true,
    });
  } else {
    setShowPicker(true); // iOS uses inline picker
  }
};


  const handleBooking = async () => {
    if (!selectedProvider || !selectedVehicle || !selectedDate || !session) {
      Alert.alert('Incomplete', 'Please select a provider, vehicle, and time.');
      return;
    }

    try {
      const res = await enhancedBookingService.createBooking({
        providerId: String(selectedProvider),
        serviceItemId: String(serviceItemId),
        vehicleId: String(selectedVehicle),
        bookingDate: selectedDate.toISOString(),
      } as any);
      if (!res.success) {
        const errorMessage = typeof res.error === 'string' ? res.error : res.error?.message || 'Failed to create booking';
        throw new Error(errorMessage);
      }

      Alert.alert('Success', 'Your service has been booked.');
      router.back();
    } catch (error) {
      console.error('Booking error:', error);
      Alert.alert('Error', 'Failed to book service. Please try again.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Book: {serviceItemName}</Text>

      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <>
          <Text style={styles.subtitle}>Select a Provider:</Text>
          <FlatList
            data={providers}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.card,
                  selectedProvider === item.provider_id && styles.selected,
                ]}
                onPress={() => setSelectedProvider(item.provider_id)}
              >
                <Text style={styles.cardText}>{item.provider.full_name}</Text>
                <Text style={styles.cardSubText}>Price: ${item.price}</Text>
              </TouchableOpacity>
            )}
          />

          <Text style={styles.subtitle}>Select Your Vehicle:</Text>
          <FlatList
            data={vehicles}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={[
                  styles.card,
                  selectedVehicle === item.id && styles.selected,
                ]}
                onPress={() => setSelectedVehicle(item.id)}
              >
                <Text style={styles.cardText}>
                  {item.model} ({item.year})
                </Text>
              </TouchableOpacity>
            )}
          />

          <Text style={styles.subtitle}>Choose Time:</Text>
          <TouchableOpacity onPress={showDateTimePicker} style={styles.card}>
            <Text style={styles.cardText}>
              {selectedDate.toLocaleString()}
            </Text>
          </TouchableOpacity>

          {/* iOS only picker */}
          {Platform.OS === 'ios' && showPicker && (
            <DateTimePicker
              value={selectedDate}
              mode="datetime"
              display="spinner"
              onChange={handleDateChange}
            />
          )}

          <TouchableOpacity style={styles.button} onPress={handleBooking}>
            <Text style={styles.buttonText}>Confirm Booking</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#000' },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#00BFFF',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginTop: 12,
  },
  card: {
    padding: 12,
    backgroundColor: '#111',
    borderRadius: 8,
    marginVertical: 6,
  },
  selected: { borderColor: '#00BFFF', borderWidth: 2 },
  cardText: { color: '#fff', fontSize: 16 },
  cardSubText: { color: '#ccc', fontSize: 14 },
  button: {
    backgroundColor: '#00BFFF',
    padding: 14,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});
