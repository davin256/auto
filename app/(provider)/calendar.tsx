import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography } from '@/src/constants/theme';
import { useAuth } from '@/src/hooks/useAuth';
import { ProviderService } from '@/src/services/ProviderService';
import { supabase } from '@/src/services/supabase';

function formatMonth(d: Date) {
  const y = d.getFullYear();
  const m = `${d.getMonth() + 1}`.padStart(2, '0');
  return `${y}-${m}`;
}

export default function ProviderCalendarScreen() {
  const { user, userRole } = useAuth();
  const [providerId, setProviderId] = useState<string | null>(null);
  const [monthDate, setMonthDate] = useState<Date>(new Date());
  const [loading, setLoading] = useState(true);
  const [days, setDays] = useState<Array<{ date: string; bookings: number; available: boolean; time_off?: boolean }>>([]);
  const providerService = useMemo(() => new ProviderService(), []);

  const load = async (d: Date, pid: string) => {
    setLoading(true);
    try {
      const res = await providerService.getProviderCalendar(pid, formatMonth(d));
      if (res.success && res.data) setDays(res.data.days);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user || userRole !== 'provider') return;
    (async () => {
      const { data: profile } = await supabase
        .from('provider_profiles')
        .select('id')
        .eq('user_id', user.id)
        .single();
      if (profile?.id) {
        setProviderId(profile.id);
        await load(monthDate, profile.id);
      }
    })();
  }, [user, userRole]);

  const nextMonth = async () => {
    const d = new Date(monthDate);
    d.setMonth(d.getMonth() + 1);
    setMonthDate(d);
    if (providerId) await load(d, providerId);
  };

  const prevMonth = async () => {
    const d = new Date(monthDate);
    d.setMonth(d.getMonth() - 1);
    setMonthDate(d);
    if (providerId) await load(d, providerId);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.nav} onPress={prevMonth}><Text style={styles.navText}>{'<'}</Text></TouchableOpacity>
        <Text style={styles.title}>{monthDate.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</Text>
        <TouchableOpacity style={styles.nav} onPress={nextMonth}><Text style={styles.navText}>{'>'}</Text></TouchableOpacity>
      </View>

      {loading ? (
        <ActivityIndicator style={{ marginTop: 24 }} />
      ) : (
        <FlatList
          data={days}
          keyExtractor={(item) => item.date}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Text style={styles.date}>{new Date(item.date).toLocaleDateString()}</Text>
              <Text style={styles.meta}>{item.bookings} bookings</Text>
              <View style={[styles.badge, { backgroundColor: item.time_off ? colors.error : (item.available ? colors.success : colors.gray[300]) }]}>
                <Text style={styles.badgeText}>{item.time_off ? 'Off' : (item.available ? 'Open' : 'Closed')}</Text>
              </View>
            </View>
          )}
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
          contentContainerStyle={{ padding: spacing.xl }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.gray[50] },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.xl },
  nav: { padding: spacing.md },
  navText: { fontSize: 18, color: colors.gray[800] },
  title: { fontFamily: 'Inter-SemiBold', fontSize: typography.h3.fontSize, color: colors.gray[900] },
  row: { backgroundColor: colors.white, borderRadius: 10, padding: spacing.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  date: { color: colors.gray[900] },
  meta: { color: colors.gray[600] },
  badge: { paddingHorizontal: spacing.md, paddingVertical: 6, borderRadius: 20 },
  badgeText: { color: colors.white, fontFamily: 'Inter-Medium' },
});

