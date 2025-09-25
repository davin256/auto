import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Switch, TextInput, ActivityIndicator, Alert, Platform } from 'react-native';
import DateTimePicker, { DateTimePickerAndroid } from '@react-native-community/datetimepicker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '@/src/hooks/useAuth';
import { colors, spacing, typography } from '@/src/constants/theme';
import { ProviderService } from '@/src/services/ProviderService';
import { supabase } from '@/src/services/supabase';

type DayKey = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
const DAY_KEYS: DayKey[] = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];

const defaultHours = { open: '09:00', close: '17:00', closed: false };

export default function ProviderAvailabilityScreen() {
  const { user, userRole } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [providerId, setProviderId] = useState<string | null>(null); // provider_profiles.id
  const [businessHours, setBusinessHours] = useState<Record<string, { open: string; close: string; closed: boolean }>>({});
  const [timeOff, setTimeOff] = useState<Array<{ id?: string; start: string; end: string; reason?: string }>>([]);
  const [vacStart, setVacStart] = useState<Date>(new Date());
  const [vacEnd, setVacEnd] = useState<Date>(new Date());
  const [vacReason, setVacReason] = useState<string>('Vacation');
  const [editingTimeOffId, setEditingTimeOffId] = useState<string | null>(null);

  const providerService = useMemo(() => new ProviderService(), []);

  useEffect(() => {
    if (!user || userRole !== 'provider') return;
    (async () => {
      setLoading(true);
      try {
        // Find provider profile by user_id
        const { data: profile, error } = await supabase
          .from('provider_profiles')
          .select('id, user_id, business_hours')
          .eq('user_id', user.id)
          .single();
        if (error) throw error;
        if (!profile) throw new Error('Provider profile not found');

        setProviderId(profile.id);
        // Normalize hours
        const hours = profile.business_hours || {};
        const normalized: any = { ...hours };
        for (const d of DAY_KEYS) {
          if (!normalized[d]) normalized[d] = { ...defaultHours };
        }
        setBusinessHours(normalized);

        // Load time off
        const avail = await providerService.getProviderAvailability(profile.id);
        if (avail.success && avail.data) setTimeOff(avail.data.time_off);
      } catch (e: any) {
        console.error('Availability load failed', e);
        Alert.alert('Error', e.message || 'Failed to load availability');
      } finally {
        setLoading(false);
      }
    })();
  }, [user, userRole, providerService]);

  const toggleDay = (day: DayKey, value: boolean) => {
    setBusinessHours(prev => ({ ...prev, [day]: { ...(prev as any)[day], closed: !value } }));
  };

  const parseTime = (t?: string) => {
    const now = new Date();
    const [hh, mm] = String(t || '09:00').split(':').map((x) => parseInt(x, 10));
    now.setHours(hh || 0, mm || 0, 0, 0);
    return now;
  };

  const timeToStr = (d: Date) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;

  const openTimePicker = (day: DayKey, field: 'open' | 'close') => {
    // Cross-platform inline time picker below the row
    setTimePicker({ day, field });
  };

  const [timePicker, setTimePicker] = useState<{ day: DayKey; field: 'open' | 'close' } | null>(null);

  const pickDate = (kind: 'start' | 'end') => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: kind === 'start' ? vacStart : vacEnd,
        onChange: (event, date) => { if (date) kind === 'start' ? setVacStart(date) : setVacEnd(date); },
        mode: 'date',
        is24Hour: true,
      });
    }
  };

  const saveAvailability = async () => {
    if (!providerId) return;
    setSaving(true);
    try {
      // basic validation: open < close when open
      for (const day of DAY_KEYS) {
        const entry = (businessHours as any)[day] || defaultHours;
        if (!entry.closed) {
          const o = parseTime(entry.open);
          const c = parseTime(entry.close);
          if (!(o < c)) {
            throw new Error(`Invalid hours for ${day}: open must be before close`);
          }
        }
      }
      const res = await providerService.updateAvailability(providerId, businessHours as any);
      if (!res.success) throw new Error(typeof res.error === 'string' ? res.error : res.error?.message || 'Failed');
      Alert.alert('Saved', 'Availability updated');
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const addVacation = async () => {
    if (!providerId) return;
    try {
      const start = new Date(vacStart); start.setHours(0,0,0,0);
      const end = new Date(vacEnd); end.setHours(23,59,59,999);
      const res = await providerService.setVacationMode(providerId, { start: start.toISOString(), end: end.toISOString() }, vacReason);
      if (!res.success) throw new Error(typeof res.error === 'string' ? res.error : res.error?.message || 'Failed');
      Alert.alert('Added', 'Time off added');
      // refresh list
      const avail = await providerService.getProviderAvailability(providerId);
      if (avail.success && avail.data) setTimeOff(avail.data.time_off);
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed to set vacation');
    }
  };

  const updateVacation = async () => {
    if (!providerId || !editingTimeOffId) return;
    try {
      const start = new Date(vacStart); start.setHours(0,0,0,0);
      const end = new Date(vacEnd); end.setHours(23,59,59,999);
      const res = await providerService.updateTimeOff(editingTimeOffId, { start: start.toISOString(), end: end.toISOString(), reason: vacReason });
      if (!res.success) throw new Error(typeof res.error === 'string' ? res.error : res.error?.message || 'Failed');
      Alert.alert('Updated', 'Time off updated');
      setEditingTimeOffId(null);
      const avail = await providerService.getProviderAvailability(providerId);
      if (avail.success && avail.data) setTimeOff(avail.data.time_off);
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed to update time off');
    }
  };

  const deleteVacation = async (id: string) => {
    try {
      const res = await providerService.deleteTimeOff(id);
      if (!res.success) throw new Error(typeof res.error === 'string' ? res.error : res.error?.message || 'Failed');
      const avail = await providerService.getProviderAvailability(providerId!);
      if (avail.success && avail.data) setTimeOff(avail.data.time_off);
    } catch (e: any) {
      Alert.alert('Error', e.message || 'Failed to delete time off');
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}><ActivityIndicator style={{ marginTop: 40 }} /></SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Availability</Text>
        <Text style={styles.subtitle}>Weekly Hours</Text>
        {DAY_KEYS.map((day) => {
          const entry = (businessHours as any)[day] || defaultHours;
          return (
            <View key={day} style={styles.dayRow}>
              <Text style={styles.dayName}>{day.charAt(0).toUpperCase() + day.slice(1)}</Text>
              <View style={styles.dayControls}>
                {entry.closed ? (
                  <Text style={styles.hoursText}>Closed</Text>
                ) : (
                  <View style={{ flexDirection: 'row', gap: 8 }}>
                    <TouchableOpacity style={styles.timeChip} onPress={() => openTimePicker(day, 'open')}>
                      <Text style={styles.chipText}>Open {entry.open}</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.timeChip} onPress={() => openTimePicker(day, 'close')}>
                      <Text style={styles.chipText}>Close {entry.close}</Text>
                    </TouchableOpacity>
                  </View>
                )}
                <Switch value={!entry.closed} onValueChange={(v) => toggleDay(day, v)} />
              </View>
              {timePicker && timePicker.day === day && !entry.closed && (
                <View style={{ marginTop: 8 }}>
                  <DateTimePicker
                    value={parseTime((businessHours as any)[day][timePicker.field])}
                    mode="time"
                    display="spinner"
                    onChange={(e, d) => {
                      if (!d) return;
                      setBusinessHours((prev) => ({
                        ...prev,
                        [day]: { ...(prev as any)[day], [timePicker.field]: timeToStr(d) },
                      }));
                      setTimePicker(null);
                    }}
                  />
                </View>
              )}
            </View>
          );
        })}

        <TouchableOpacity style={[styles.button, saving && { opacity: 0.7 }]} onPress={saveAvailability} disabled={saving}>
          <Text style={styles.buttonText}>{saving ? 'Saving...' : 'Save Availability'}</Text>
        </TouchableOpacity>

        <View style={{ height: 16 }} />
        <Text style={styles.subtitle}>Vacation / Time Off</Text>
        <View style={styles.row}>
          <View style={[styles.inputCard, { flex: 1 }] }>
            <Text style={styles.inputLabel}>Start</Text>
            <TouchableOpacity onPress={() => pickDate('start')}>
              <Text style={styles.inputValue}>{vacStart.toLocaleDateString()}</Text>
            </TouchableOpacity>
            {Platform.OS === 'ios' && (
              <DateTimePicker value={vacStart} mode="date" onChange={(e, d) => d && setVacStart(d)} />
            )}
          </View>
          <View style={{ width: 12 }} />
          <View style={[styles.inputCard, { flex: 1 }] }>
            <Text style={styles.inputLabel}>End</Text>
            <TouchableOpacity onPress={() => pickDate('end')}>
              <Text style={styles.inputValue}>{vacEnd.toLocaleDateString()}</Text>
            </TouchableOpacity>
            {Platform.OS === 'ios' && (
              <DateTimePicker value={vacEnd} mode="date" onChange={(e, d) => d && setVacEnd(d)} />
            )}
          </View>
        </View>
        <View style={styles.inputCard}>
          <Text style={styles.inputLabel}>Reason</Text>
          <TextInput style={styles.textInput} placeholder="Reason" placeholderTextColor="#999" value={vacReason} onChangeText={setVacReason} />
        </View>
        {editingTimeOffId ? (
          <TouchableOpacity style={styles.button} onPress={updateVacation}>
            <Text style={styles.buttonText}>Update Time Off</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity style={styles.button} onPress={addVacation}>
            <Text style={styles.buttonText}>Add Time Off</Text>
          </TouchableOpacity>
        )}

        <Text style={[styles.subtitle, { marginTop: 24 }]}>Upcoming Time Off</Text>
        {timeOff.length === 0 ? (
          <Text style={styles.muted}>No upcoming time off</Text>
        ) : (
          timeOff.map((r) => (
            <View key={`${r.id}-${r.start}`} style={styles.timeOffItem}>
              <View style={{ flex: 1 }}>
                <Text style={styles.timeOffText}>{new Date(r.start).toLocaleDateString()} - {new Date(r.end).toLocaleDateString()}</Text>
                {r.reason ? <Text style={styles.timeOffReason}>{r.reason}</Text> : null}
              </View>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <TouchableOpacity
                  style={[styles.smallBtn, { backgroundColor: '#f0ad4e' }]}
                  onPress={() => {
                    setEditingTimeOffId(r.id || null);
                    setVacStart(new Date(r.start));
                    setVacEnd(new Date(r.end));
                    setVacReason(r.reason || '');
                  }}
                >
                  <Text style={styles.smallBtnText}>Edit</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.smallBtn, { backgroundColor: '#d9534f' }]}
                  onPress={() => deleteVacation(r.id!)}
                >
                  <Text style={styles.smallBtnText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.gray[50] },
  content: { padding: spacing.xl },
  title: { fontFamily: 'Inter-SemiBold', fontSize: typography.h3.fontSize, color: colors.gray[900], marginBottom: spacing.md },
  subtitle: { fontFamily: 'Inter-SemiBold', fontSize: typography.body1.fontSize, color: colors.gray[800], marginBottom: spacing.sm },
  dayRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: colors.white, padding: spacing.md, borderRadius: 10, marginBottom: spacing.sm },
  dayName: { fontFamily: 'Inter-Medium', fontSize: typography.body2.fontSize, color: colors.gray[900] },
  dayControls: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  hoursText: { color: colors.gray[600], marginRight: spacing.md },
  timeChip: { backgroundColor: colors.white, borderWidth: 1, borderColor: colors.gray[200] ?? '#eee', paddingVertical: 6, paddingHorizontal: 10, borderRadius: 8 },
  chipText: { color: colors.gray[800] ?? '#333' },
  button: { backgroundColor: colors.primary, padding: spacing.md, borderRadius: 10, alignItems: 'center', marginTop: spacing.md },
  buttonText: { color: colors.white, fontFamily: 'Inter-SemiBold' },
  row: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.md },
  inputCard: { backgroundColor: colors.white, padding: spacing.md, borderRadius: 10, marginBottom: spacing.md },
  inputLabel: { color: colors.gray[700], marginBottom: 6 },
  inputValue: { color: colors.gray[900] },
  textInput: { color: colors.gray[900] },
  muted: { color: colors.gray[500] },
  timeOffItem: { backgroundColor: colors.white, padding: spacing.md, borderRadius: 10, marginBottom: spacing.sm },
  timeOffText: { color: colors.gray[900] },
  timeOffReason: { color: colors.gray[600] },
  smallBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 6 },
  smallBtnText: { color: '#fff', fontWeight: '700' },
});
