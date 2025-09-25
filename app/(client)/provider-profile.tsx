// (client)/provider-profile.tsx
import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, ImageBackground, TouchableOpacity, Image, ActivityIndicator, Alert, Linking } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { supabase } from '@/src/services/supabase';
import { useAuth } from '@/src/hooks/useAuth';
import { 
  quickContactProvider,
  canContactProvider 
} from '@/src/utils/conversationHelpers';
import { HeaderWithBack } from '@/src/components/navigation/HeaderWithBack';

type ProviderUser = { id: string; full_name: string; email: string; avatar_url?: string };
type ProviderProfile = { business_name: string; business_type?: string; city?: string; verification_status?: string; description?: string; };
type ProviderServiceRow = { id: string; price: number; provider_id: string; service_items: { id: string; name: string; description?: string } };

export default function ProviderProfile() {
  const { provider_id } = useLocalSearchParams<{ provider_id: string }>();
  const router = useRouter();
  const { user: currentUser } = useAuth();

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<ProviderUser | null>(null);
  const [profile, setProfile] = useState<ProviderProfile | null>(null);
  const [services, setServices] = useState<ProviderServiceRow[]>([]);

  useEffect(() => {
    if (!provider_id) return;
    (async () => {
      setLoading(true);
      try {
        const [{ data: userRow }, { data: profileRow }, { data: serviceRows }] = await Promise.all([
          supabase.from('users').select('id, full_name, email, avatar_url').eq('id', provider_id).single(),
          supabase.from('provider_profiles').select('*').eq('user_id', provider_id).maybeSingle(),
          supabase
            .from('provider_services')
            .select('id, price, provider_id, service_items:service_item_id(id, name, description)')
            .eq('provider_id', provider_id)
            .eq('is_available', true)
            .limit(6),
        ]);
        setUser(userRow as any);
        setProfile((profileRow as any) || null);
        setServices((serviceRows as any) || []);
      } finally {
        setLoading(false);
      }
    })();
  }, [provider_id]);

  const displayName = profile?.business_name || user?.full_name || 'Provider';

  const topServices = useMemo(() => services.slice(0, 3), [services]);

  const handleBookNow = (item: ProviderServiceRow) => {
    router.push({
      pathname: '/(client)/book-service',
      params: { serviceItemId: item.service_items.id, serviceItemName: item.service_items.name },
    } as never);
  };

  const handleContactProvider = async () => {
    if (!currentUser?.id || !provider_id || !user) return;

    // Check if user can contact this provider
    if (!canContactProvider(currentUser.id, provider_id)) {
      Alert.alert('Error', 'Unable to contact this provider.');
      return;
    }

    try {
      await quickContactProvider({
        providerId: provider_id,
        providerName: displayName,
        clientId: currentUser.id
      });
    } catch (error) {
      console.error('Failed to start conversation:', error);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingWrap}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <HeaderWithBack 
        title={displayName}
        onBack={() => router.back()}
      />
      
      <ScrollView style={styles.scrollContent} contentContainerStyle={{ paddingBottom: 24 }}>
        {/* Header hero */}
        <ImageBackground
          source={{ uri: user?.avatar_url || 'https://images.unsplash.com/photo-1542367597-8849eb90143f?q=80&w=2070&auto=format&fit=crop' }}
          style={styles.hero}
          imageStyle={{ opacity: 0.85 }}
        >
          <View style={styles.heroBadge}>
            <Text style={styles.heroText}>{displayName}</Text>
          </View>
        </ImageBackground>

      {/* Badges */}
      <View style={styles.badgesRow}>
        <View style={styles.badgeItem}>
          <Text style={styles.badgeIcon}>✓</Text>
          <Text style={styles.badgeText}>AUTO SWIFT Verified</Text>
        </View>
        <View style={styles.badgeItem}>
          <Text style={styles.badgeIcon}>🏅</Text>
          <Text style={styles.badgeText}>ASE Certified</Text>
        </View>
        <View style={styles.badgeItem}>
          <Text style={styles.badgeIcon}>🏬</Text>
          <Text style={styles.badgeText}>In business 10+ years</Text>
        </View>
      </View>

      {/* Services cards */}
      <View style={styles.cardsRow}>
        {topServices.map((s) => (
          <View key={s.id} style={styles.card}>
            <Text style={styles.cardIcon}>🛠️</Text>
            <Text style={styles.cardTitle}>{s.service_items.name}</Text>
            <Text style={styles.cardPrice}>${s.price}</Text>
            <Text style={styles.cardSub}>Frm 45 min</Text>
            <TouchableOpacity style={styles.cardCta} onPress={() => handleBookNow(s)}>
              <Text style={styles.cardCtaText}>Book Now</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>

      {/* Contact Provider Section */}
      <View style={{ paddingHorizontal: 16, marginTop: 16 }}>
        <TouchableOpacity style={styles.contactButton} onPress={handleContactProvider}>
          <Text style={styles.contactButtonText}>💬 Message Provider</Text>
        </TouchableOpacity>
      </View>

      {/* Why choose us */}
      <View style={{ paddingHorizontal: 16, marginTop: 16 }}>
        <Text style={styles.sectionTitle}>Why Choose Us?</Text>
        <View style={styles.whyBox}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=1887&auto=format&fit=crop' }}
            style={{ width: 56, height: 56, borderRadius: 28, marginRight: 12 }}
          />
          <Text style={styles.whyText}>Maria saved a family road trip by replacing their alternator at 2 AM!</Text>
        </View>
      </View>

      {/* Live availability (placeholder) */}
      <View style={{ paddingHorizontal: 16, marginTop: 16 }}>
        <Text style={styles.sectionTitle}>Live Availability</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.availRow}>
            {['Wed 22', 'Thu 23', 'Fri 24', 'Sat 25'].map((d) => (
              <View key={d} style={styles.availCol}>
                <Text style={styles.availDay}>{d}</Text>
                <View style={styles.slot}><Text style={styles.slotText}>9:00 AM</Text></View>
                <View style={styles.slot}><Text style={styles.slotText}>11:00 AM</Text></View>
                <View style={styles.slot}><Text style={styles.slotText}>4:00 PM</Text></View>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { flex: 1 },
  loadingWrap: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  hero: { height: 220, justifyContent: 'flex-end' },
  heroBadge: { backgroundColor: 'rgba(21,43,71,0.95)', alignSelf: 'flex-start', margin: 16, paddingHorizontal: 14, paddingVertical: 10, borderRadius: 12 },
  heroText: { color: '#fff', fontSize: 24, fontWeight: '800' },
  badgesRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 16, paddingTop: 12 },
  badgeItem: { flexDirection: 'row', alignItems: 'center', marginVertical: 6, width: '48%' },
  badgeIcon: { marginRight: 8, fontSize: 16 },
  badgeText: { color: '#1a1a1a', fontSize: 14, fontWeight: '600' },
  cardsRow: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 16, marginTop: 12 },
  card: { width: '31%', backgroundColor: '#fff', borderRadius: 12, padding: 12, borderWidth: 1, borderColor: '#e6e6e6' },
  cardIcon: { fontSize: 22, marginBottom: 4 },
  cardTitle: { fontSize: 14, fontWeight: '700', color: '#111', marginBottom: 6 },
  cardPrice: { fontSize: 20, fontWeight: '800', color: '#111' },
  cardSub: { fontSize: 12, color: '#777', marginBottom: 8 },
  cardCta: { backgroundColor: '#1c6cff', paddingVertical: 10, borderRadius: 10, alignItems: 'center' },
  cardCtaText: { color: '#fff', fontWeight: '800' },
  sectionTitle: { fontSize: 20, fontWeight: '800', color: '#111', marginBottom: 10 },
  whyBox: { backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: '#eee', padding: 12, flexDirection: 'row', alignItems: 'center' },
  whyText: { flex: 1, color: '#111', fontSize: 16, fontWeight: '600' },
  availRow: { flexDirection: 'row', gap: 12, paddingBottom: 8 },
  availCol: { width: 200, backgroundColor: '#fff', borderRadius: 12, borderWidth: 1, borderColor: '#eee', padding: 12, marginRight: 12 },
  availDay: { fontSize: 18, fontWeight: '800', color: '#111', marginBottom: 8 },
  slot: { backgroundColor: '#f3f6ff', paddingVertical: 8, borderRadius: 10, marginBottom: 8, alignItems: 'center' },
  slotText: { color: '#1c6cff', fontWeight: '700' },
  contactButton: {
    backgroundColor: '#1c6cff',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  contactButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '700',
  },
});
