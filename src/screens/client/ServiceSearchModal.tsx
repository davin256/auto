import React, { useState, useEffect } from 'react';
import {
  Modal,
  View,
  TextInput,
  FlatList,
  Text,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  BackHandler,
  Platform,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { supabase } from '@/src/services/supabase';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');
const isTablet = width >= 768;
const scale = width / 375;
const scaleFont = (size: number) => Math.round(size * scale);

interface Props {
  visible: boolean;
  onClose: () => void;
}

const recentSuggestions = ['Oil Change', 'Tire Repair', 'Car Wash', 'Insurance'];

export default function ServiceSearchModal({ visible, onClose }: Props) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [providers, setProviders] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (visible) {
        onClose();
        return true;
      }
      return false;
    });
    return () => backHandler.remove();
  }, [visible, onClose]);

  useEffect(() => {
    if (visible) {
      setQuery('');
      setProviders([]);
    }
  }, [visible]);

  const handleSearch = async (text: string) => {
    setQuery(text);
    if (text.trim().length < 3) {
      setProviders([]);
      return;
    }

    setLoading(true);

    const { data: items } = await supabase
      .from('service_items')
      .select('id, name, description, category_id')
      .ilike('name', `%${text}%`);

    if (!items || items.length === 0) {
      setProviders([]);
      setLoading(false);
      return;
    }

    const itemIds = items.map(i => i.id);
    const { data: providerServices } = await supabase
      .from('provider_services')
      .select('id, price, is_available, provider_id, service_item_id, users(full_name, avatar_url)')
      .in('service_item_id', itemIds)
      .eq('is_available', true);

    const categoryIds = Array.from(new Set(items.map(i => i.category_id)));
    const { data: categories } = await supabase
      .from('service_categories')
      .select('id, name')
      .in('id', categoryIds);

    const merged = (providerServices || []).map(ps => {
      const item = items.find(i => i.id === ps.service_item_id);
      const category = categories?.find(c => c.id === item?.category_id);
      return {
        ...ps,
        service_item: item,
        service_category: category,
      };
    });

    setProviders(merged);
    setLoading(false);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent={false} onRequestClose={onClose}>
      <SafeAreaView style={styles.fullScreen}>
        {/* Search Bar */}
        <View style={styles.searchBar}>
          <TextInput
            style={styles.input}
            placeholder="Search for any service..."
            placeholderTextColor="#999"
            value={query}
            onChangeText={handleSearch}
            autoFocus
          />
          <TouchableOpacity
            onPress={() => {
              if (query) setQuery('');
              else onClose();
            }}
            style={styles.clearButton}
          >
            <Ionicons name="close" size={22} color="#333" />
          </TouchableOpacity>
        </View>

        {/* Suggestions before typing */}
        {query.length < 1 && (
          <View style={styles.suggestionContainer}>
            <Text style={styles.suggestionTitle}>Recent Searches</Text>
            <View style={styles.suggestionsWrap}>
              {recentSuggestions.map(item => (
                <TouchableOpacity
                  key={item}
                  onPress={() => handleSearch(item)}
                  style={styles.suggestionPill}
                >
                  <Text style={styles.suggestionText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {loading && <ActivityIndicator color="#007AFF" style={{ marginTop: 12 }} />}

        {/* Search results */}
        <FlatList
          data={providers}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.providerCard}
              onPress={() => {
                onClose();
                router.push({
                  pathname: '/book-service',
                  params: { providerServiceId: item.id },
                });
              }}
            >
              <Text style={styles.providerName}>{item.users?.full_name || 'Provider'}</Text>
              <Text style={styles.serviceName}>
                {item.service_item?.name}
                {item.service_category ? ` (${item.service_category.name})` : ''}
              </Text>
              <Text style={styles.price}>${item.price}</Text>
            </TouchableOpacity>
          )}
          ListEmptyComponent={
            !loading && query.length > 2 ? (
              <Text style={styles.noResults}>No providers found.</Text>
            ) : null
          }
          contentContainerStyle={{ paddingBottom: 40 }}
          style={{ marginTop: 10 }}
        />
      </SafeAreaView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    backgroundColor: '#f8f9fa',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'android' ? 40 : 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'android' ? 8 : 12,
    borderWidth: 1,
    // borderColor: '#ccc',
    borderColor: 'black',
    shadowColor: '#000',
    marginBottom: 12,
  },
  input: {
    flex: 1,
    fontSize: scaleFont(16),
    color: '#333',
  },
  clearButton: {
    marginLeft: 8,
    padding: 6,
  },
  suggestionContainer: {
    marginTop: 4,
    marginBottom: 12,
  },
  suggestionTitle: {
    fontSize: scaleFont(14),
    color: '#333',
    fontWeight: '600',
    marginBottom: 6,
  },
  suggestionsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  suggestionPill: {
    backgroundColor: '#e2e8f0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  suggestionText: {
    fontSize: scaleFont(13),
    color: '#111',
  },
  providerCard: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: '#ddd',
    elevation: 1,
  },
  providerName: {
    fontSize: scaleFont(16),
    fontWeight: 'bold',
    color: '#111',
  },
  serviceName: {
    fontSize: scaleFont(14),
    color: '#555',
    marginTop: 2,
  },
  price: {
    fontSize: scaleFont(14),
    color: '#1E90FF',
    fontWeight: '600',
    marginTop: 2,
  },
  noResults: {
    textAlign: 'center',
    color: '#666',
    marginTop: 30,
    fontSize: scaleFont(14),
  },
});
