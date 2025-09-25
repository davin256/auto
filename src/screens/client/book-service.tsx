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
import { useEffect, useState } from 'react';
import DateTimePicker, {
  DateTimePickerAndroid,
} from '@react-native-community/datetimepicker';
import { Session } from '@supabase/supabase-js';
import { enhancedBookingService } from '@/src/services/enhancedBookingService';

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
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [availableSlots, setAvailableSlots] = useState<Array<{ start: string; end: string; available: boolean }>>([]);
  const [selectedSlotStart, setSelectedSlotStart] = useState<string | null>(null);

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

        const [{ data: providerServices }, { data: userVehicles }] =
          await Promise.all([
            supabase
              .from('provider_services')
              .select(
                `
              id, 
              provider_id, 
              price, 
              provider:provider_id (
                full_name
              )
            `
              )
              .eq('service_item_id', serviceItemId),
            supabase
              .from('client_vehicles')
              .select('*')
              .eq('user_id', session.user.id),
          ]);

        const formattedProviders =
          providerServices?.map((service) => ({
            id: service.id,
            provider_id: service.provider_id,
            price: service.price,
            provider: {
              // @ts-expect-error: Expo Router dynamic route typing limitation
              full_name: service.provider?.full_name || 'Unknown Provider',
            },
          })) || [];

        setProviders(formattedProviders);
        setVehicles(userVehicles || []);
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
      setSelectedSlotStart(null);
      if (selectedProvider) {
        loadSlots(date, selectedProvider);
      }
    }
    if (Platform.OS === 'ios') {
      setShowPicker(false);
    }
  };

  const showDateTimePicker = () => {
  if (Platform.OS === 'android') {
    // Pick date only; time will be chosen from slots
    DateTimePickerAndroid.open({
      value: selectedDate,
      onChange: (event, date) => {
        if (date) {
          setSelectedDate(date);
          setSelectedSlotStart(null);
          if (selectedProvider) {
            loadSlots(date, selectedProvider);
          }
        }
      },
      mode: 'date',
      is24Hour: true,
    });
  } else {
    setShowPicker(true); // iOS uses inline picker (date only)
  }
};

  const loadSlots = async (date: Date, providerId: string) => {
    setSlotsLoading(true);
    try {
      const res = await enhancedBookingService.getAvailableTimeSlots(providerId, date.toISOString(), serviceItemId);
      if (res.success) {
        setAvailableSlots(res.data || []);
      } else {
        setAvailableSlots([]);
      }
    } catch (e) {
      console.error('Failed to load time slots', e);
      setAvailableSlots([]);
    } finally {
      setSlotsLoading(false);
    }
  };

  useEffect(() => {
    // Whenever provider changes, refresh slots for the selected date
    if (selectedProvider) {
      loadSlots(selectedDate, selectedProvider);
    } else {
      setAvailableSlots([]);
      setSelectedSlotStart(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProvider]);


  const handleBooking = async () => {
    if (!selectedProvider || !selectedVehicle || !selectedDate || !session) {
      Alert.alert('Incomplete', 'Please select a provider, vehicle, and time.');
      return;
    }
    if (!selectedSlotStart) {
      Alert.alert('Select Time', 'Please choose an available time slot.');
      return;
    }

    try {
      // Re-validate slot availability before booking
      const startISO = new Date(selectedSlotStart).toISOString();
      const slot = availableSlots.find(s => s.start === startISO);
      const slotEndISO = slot ? slot.end : new Date(new Date(selectedSlotStart).getTime() + 60*60*1000).toISOString();

      // Check overlapping bookings
      const { data: overlapping } = await supabase
        .from('bookings')
        .select('id, booking_date')
        .eq('provider_id', selectedProvider)
        .gte('booking_date', new Date(new Date(startISO).getTime() - 60*60*1000).toISOString())
        .lte('booking_date', slotEndISO);

      // Check time off overlaps
      const { data: offs } = await supabase
        .from('provider_time_off')
        .select('id')
        .eq('provider_user_id', selectedProvider)
        .lte('start_at', slotEndISO)
        .gte('end_at', startISO);

      if ((overlapping && overlapping.length > 0) || (offs && offs.length > 0)) {
        Alert.alert('Slot Unavailable', 'This time slot is no longer available. Please choose another.');
        await loadSlots(selectedDate, selectedProvider);
        return;
      }

      const { error } = await supabase.from('bookings').insert({
        client_id: session.user.id,
        provider_id: selectedProvider,
        service_item_id: serviceItemId,
        vehicle_id: selectedVehicle,
        booking_date: startISO,
        status: 'pending',
      });

      if (error) throw error;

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
          {/* Provider selection */}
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

          {/* Vehicle selection */}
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

          {/* Date selection */}
          <Text style={styles.subtitle}>Choose Date:</Text>
          <TouchableOpacity onPress={showDateTimePicker} style={styles.card}>
            <Text style={styles.cardText}>
              {selectedDate.toLocaleDateString()}
            </Text>
          </TouchableOpacity>

          {/* iOS only date picker */}
          {Platform.OS === 'ios' && showPicker && (
            <DateTimePicker
              value={selectedDate}
              mode="date"
              display="spinner"
              onChange={handleDateChange}
            />
          )}

          <Text style={styles.subtitle}>Available Time Slots:</Text>
          {slotsLoading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <FlatList
              data={availableSlots.filter(s => s.available)}
              keyExtractor={(item) => item.start}
              horizontal
              contentContainerStyle={{ paddingVertical: 8 }}
              renderItem={({ item }) => {
                const label = `${new Date(item.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - ${new Date(item.end).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
                const selected = selectedSlotStart === item.start;
                return (
                  <TouchableOpacity
                    style={[styles.slot, selected && styles.selected]}
                    onPress={() => setSelectedSlotStart(item.start)}
                  >
                    <Text style={styles.slotText}>{label}</Text>
                  </TouchableOpacity>
                );
              }}
              ListEmptyComponent={<Text style={styles.cardSubText}>No slots available for selected date.</Text>}
            />
          )}

          {/* Slot hint */}
          {!selectedSlotStart && availableSlots.some(s => s.available) && (
            <Text style={[styles.cardSubText, { marginTop: 6 }]}>Tap a time slot to select it.</Text>
          )}

          {(() => {
            const canBook = Boolean(selectedProvider && selectedVehicle && selectedSlotStart && session);
            return (
              <TouchableOpacity style={[styles.button, !canBook && { opacity: 0.5 }]} onPress={handleBooking} disabled={!canBook}>
                <Text style={styles.buttonText}>Confirm Booking</Text>
              </TouchableOpacity>
            );
          })()}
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
  slot: {
    backgroundColor: '#1f1f1f',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginRight: 8,
    borderColor: 'transparent',
    borderWidth: 2,
  },
  slotText: { color: '#fff', fontSize: 14 },
});
