import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { supabase } from '@/src/services/supabase';
import { useAuth } from '@/src/hooks/useAuth';
import { Button } from '@/src/components/ui/Button';
import { colors, spacing, typography } from '@/src/constants/theme';

// Type definitions for better type safety
type ServiceCategory = {
  id: string;
  name: string;
  description: string;
  icon: string;
};

type ServiceItem = {
  id: string;
  name: string;
  description: string;
  category_id: string;
};

export default function AddServiceScreen() {
  const router = useRouter();
  const { user } = useAuth();

  const [categories, setCategories] = useState<ServiceCategory[]>([]);
  const [serviceItems, setServiceItems] = useState<ServiceItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedServiceItem, setSelectedServiceItem] = useState<string | null>(null);
  const [price, setPrice] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      fetchServiceItems(selectedCategory);
    } else {
      setServiceItems([]);
      setSelectedServiceItem(null);
    }
  }, [selectedCategory]);

  const fetchCategories = async () => {
    setFetching(true);
    try {
      const { data, error } = await supabase
        .from('service_categories')
        .select('*')
        .order('name');
      if (error) throw error;
      setCategories((data as ServiceCategory[]) || []);
    } catch (err) {
      setError('Failed to load categories');
    } finally {
      setFetching(false);
    }
  };

  const fetchServiceItems = async (categoryId: string) => {
    setFetching(true);
    try {
      const { data, error } = await supabase
        .from('service_items')
        .select('*')
        .eq('category_id', categoryId)
        .order('name');
      if (error) throw error;
      setServiceItems((data as ServiceItem[]) || []);
    } catch (err) {
      setError('Failed to load service items');
    } finally {
      setFetching(false);
    }
  };

  const handleAddService = async () => {
    if (!selectedCategory || !selectedServiceItem || !price) {
      setError('Please select a category, service, and enter a price.');
      return;
    }
    if (!user?.id) {
      setError('User not authenticated.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const { error: insertError } = await supabase.from('provider_services').insert([
        {
          provider_id: user.id,
          service_item_id: selectedServiceItem,
          price: parseFloat(price),
          is_available: true,
        },
      ]);
      if (insertError) {
        if (insertError.code === '23505') {
          setError('You already offer this service.');
        } else {
          setError(insertError.message || 'Failed to add service.');
        }
        setLoading(false);
        return;
      }
      Alert.alert('Success', 'Service added successfully!', [
        { text: 'OK', onPress: () => router.back() },
      ]);
    } catch (err) {
      setError('An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Add Service</Text>
      </View>
      <View style={styles.content}>
        {fetching ? (
          <ActivityIndicator size="large" color={colors.primary[500]} />
        ) : (
          <>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}

            <Text style={styles.label}>Category</Text>
            <View style={styles.selectContainer}>
              {categories.map((cat) => (
                <TouchableOpacity
                  key={cat.id}
                  style={[
                    styles.selectOption,
                    selectedCategory === cat.id && styles.selectedOption,
                  ]}
                  onPress={() => setSelectedCategory(cat.id)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      selectedCategory === cat.id && styles.selectedOptionText,
                    ]}
                  >
                    {cat.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {selectedCategory && (
              <>
                <Text style={styles.label}>Service</Text>
                <View style={styles.selectContainer}>
                  {serviceItems.map((item) => (
                    <TouchableOpacity
                      key={item.id}
                      style={[
                        styles.selectOption,
                        selectedServiceItem === item.id && styles.selectedOption,
                      ]}
                      onPress={() => setSelectedServiceItem(item.id)}
                    >
                      <Text
                        style={[
                          styles.optionText,
                          selectedServiceItem === item.id && styles.selectedOptionText,
                        ]}
                      >
                        {item.name}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </>
            )}

            {selectedServiceItem && (
              <>
                <Text style={styles.label}>Price (UGX)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Enter price"
                  value={price}
                  onChangeText={setPrice}
                  keyboardType="decimal-pad"
                />
              </>
            )}

            <Button
              title={loading ? 'Adding...' : 'Add Service'}
              onPress={handleAddService}
              disabled={loading}
              style={styles.addButton}
            />
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.gray[50] },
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
    marginBottom: spacing.sm,
  },
  selectContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: spacing.md,
  },
  selectOption: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray[200],
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
  },
  selectedOption: {
    backgroundColor: colors.primary[50],
    borderColor: colors.primary[500],
  },
  optionText: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body2.fontSize,
    color: colors.gray[700],
  },
  selectedOptionText: {
    color: colors.primary[700],
    fontFamily: 'Inter-SemiBold',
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
  addButton: {
    marginTop: spacing.xl,
  },
  errorText: {
    color: colors.error,
    marginBottom: spacing.md,
    fontFamily: 'Inter-Medium',
  },
});
