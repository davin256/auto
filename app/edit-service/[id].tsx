import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Switch, StyleSheet, Alert, ActivityIndicator } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '@/src/services/supabase';
import { Button } from '@/src/components/ui/Button';
import { colors, spacing, typography } from '@/src/constants/theme';

export default function EditServiceScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [price, setPrice] = useState('');
  const [isAvailable, setIsAvailable] = useState(true);
  const [serviceName, setServiceName] = useState('');
  const [serviceDescription, setServiceDescription] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchService();
  }, [id]);

  const fetchService = async () => {
    setLoading(true);
    setError('');
    try {
      const { data, error } = await supabase
        .from('provider_services')
        .select(`
          price,
          is_available,
          service_items (name, description)
        `)
        .eq('id', id)
        .single();

      if (error) throw error;
      setPrice(data.price?.toString() ?? '');
      setIsAvailable(data.is_available ?? true);
      setServiceName(data.service_items?.[0]?.name ?? '');
      setServiceDescription(data.service_items?.[0]?.description ?? '');
    } catch (err: any) {
      setError('Failed to load service.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!price) {
      setError('Price is required.');
      return;
    }
    setSaving(true);
    setError('');
    try {
      const { error } = await supabase
        .from('provider_services')
        .update({
          price: parseFloat(price),
          is_available: isAvailable,
        })
        .eq('id', id);

      if (error) {
        setError(error.message || 'Failed to update service.');
        setSaving(false);
        return;
      }
      Alert.alert('Success', 'Service updated!', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (err) {
      setError('An unexpected error occurred.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color={colors.primary[500]} />
        <Text style={styles.loadingText}>Loading service...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Edit Service</Text>
      </View>
      <View style={styles.content}>
        {error ? <Text style={styles.errorText}>{error}</Text> : null}
        <Text style={styles.label}>Service Name</Text>
        <Text style={styles.value}>{serviceName}</Text>
        <Text style={styles.label}>Description</Text>
        <Text style={styles.value}>{serviceDescription}</Text>
        <Text style={styles.label}>Price (UGX)</Text>
        <TextInput
          style={styles.input}
          value={price}
          onChangeText={setPrice}
          keyboardType="decimal-pad"
          placeholder="Enter price"
        />
        <View style={styles.switchRow}>
          <Text style={styles.label}>Available</Text>
          <Switch
            value={isAvailable}
            onValueChange={setIsAvailable}
            trackColor={{ false: colors.gray[300], true: colors.primary[500] }}
            thumbColor={isAvailable ? colors.primary[600] : colors.gray[400]}
          />
        </View>
        <Button
          title={saving ? 'Saving...' : 'Save Changes'}
          onPress={handleSave}
          disabled={saving}
          style={styles.saveButton}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.gray[50] },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.gray[50] },
  loadingText: { marginTop: spacing.lg, color: colors.gray[600], fontSize: 16 },
  header: {
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  headerTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.h2.fontSize,
    color: colors.gray[900],
  },
  content: {
    flex: 1,
    padding: spacing.xl,
  },
  label: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body2.fontSize,
    color: colors.gray[700],
    marginTop: spacing.lg,
    marginBottom: spacing.xs,
  },
  value: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body2.fontSize,
    color: colors.gray[900],
    marginBottom: spacing.sm,
  },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray[200],
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: typography.body2.fontSize,
    fontFamily: 'Inter-Regular',
    color: colors.gray[900],
    marginBottom: spacing.lg,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginVertical: spacing.lg,
  },
  saveButton: {
    marginTop: spacing.xl,
  },
  errorText: {
    color: colors.error,
    marginBottom: spacing.md,
    fontFamily: 'Inter-Medium',
  },
});
