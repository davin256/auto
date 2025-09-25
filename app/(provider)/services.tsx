import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { supabase } from '@/src/services/supabase';
import { useAuth } from '@/src/hooks/useAuth';
import { Card } from '@/src/components/ui/Card';
import { Button } from '@/src/components/ui/Button';
import { colors, spacing, typography } from '@/src/constants/theme';
import { Search, Plus, Filter, PenTool as Tool, Wrench, Package, Shield, ChevronRight, Trash2 } from 'lucide-react-native';
import { StarRating } from '@/src/components/ui/StarRating';
import Animated, { FadeIn } from 'react-native-reanimated';
// Minimal local types used in queries
type ServiceCategory = { id: string; name: string; icon: string };
type ServiceItem = { id: string; name: string; description?: string; category_id?: string };

type ServiceItemWithCategory = ServiceItem & {
  service_categories: Pick<ServiceCategory, 'name' | 'icon'>;
};

type ProviderService = {
  id: string;
  provider_id: string;
  service_item_id: string;
  price: number;
  is_available: boolean;
  service_items: Pick<ServiceItem, 'name' | 'description'>;
};

export default function ServicesScreen() {
  const router = useRouter();
  const { userRole } = useAuth();
  const [serviceCategories, setServiceCategories] = useState<ServiceCategory[]>([]);
  const [serviceItems, setServiceItems] = useState<ServiceItemWithCategory[]>([]);
  const [providerServices, setProviderServices] = useState<ProviderService[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServiceCategories();
    if (userRole === 'client') {
      fetchServiceItems();
    } else {
      fetchProviderServices();
    }
  }, [userRole]);

  const fetchServiceCategories = async () => {
    try {
      const { data, error } = await supabase
        .from('service_categories')
        .select('*')
        .order('name');

      if (error) throw error;
      setServiceCategories(data || []);
    } catch (error) {
      console.error('Error fetching service categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchServiceItems = async () => {
    try {
      let query = supabase
        .from('service_items')
        .select(`
          *,
          service_categories (name, icon)
        `);

      if (selectedCategory) {
        query = query.eq('category_id', selectedCategory);
      }

      const { data, error } = await query.order('name');

      if (error) throw error;
      setServiceItems(data || []);
    } catch (error) {
      console.error('Error fetching service items:', error);
    }
  };

  const fetchProviderServices = async () => {
    try {
      const { data: userData } = await supabase.auth.getUser();
      if (!userData?.user?.id) return;

      const { data, error } = await supabase
        .from('provider_services')
        .select(`
          *,
          service_items (name, description)
        `)
        .eq('provider_id', userData.user.id);

      if (error) throw error;
      setProviderServices(data || []);
    } catch (error) {
      console.error('Error fetching provider services:', error);
    }
  };

  useEffect(() => {
    if (userRole === 'client') {
      fetchServiceItems();
    }
  }, [selectedCategory]);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(prevId => prevId === categoryId ? null : categoryId);
  };

  const handleDeleteService = async (serviceId: string) => {
    Alert.alert(
      'Delete Service',
      'Are you sure you want to delete this service?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const { error } = await supabase
                .from('provider_services')
                .delete()
                .eq('id', serviceId);
              if (error) {
                Alert.alert('Error', error.message);
                return;
              }
              fetchProviderServices();
            } catch (err) {
              Alert.alert('Error', 'An unexpected error occurred.');
            }
          },
        },
      ]
    );
  };

  const renderIcon = (iconName: string) => {
    switch (iconName) {
      case 'tool':
        return <Tool size={20} color={colors.primary[500]} />;
      case 'wrench':
        return <Wrench size={20} color={colors.primary[500]} />;
      case 'package':
        return <Package size={20} color={colors.primary[500]} />;
      case 'shield':
        return <Shield size={20} color={colors.primary[500]} />;
      default:
        return <Tool size={20} color={colors.primary[500]} />;
    }
  };

  const filteredServiceItems = searchQuery
    ? serviceItems.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.description?.toLowerCase() || '').includes(searchQuery.toLowerCase())
      )
    : serviceItems;

  const filteredProviderServices = searchQuery
    ? providerServices.filter(service => 
        service.service_items.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (service.service_items.description?.toLowerCase() || '').includes(searchQuery.toLowerCase())
      )
    : providerServices;

  const renderClientServices = () => (
    <>
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Search size={20} color={colors.gray[500]} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search services..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.gray[400]}
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={20} color={colors.gray[700]} />
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Categories</Text>
      <FlatList
        data={serviceCategories}
        keyExtractor={(item) => item.id}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.categoriesList}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[
              styles.categoryChip,
              selectedCategory === item.id && styles.selectedCategoryChip,
            ]}
            onPress={() => handleCategorySelect(item.id)}
          >
            {renderIcon(item.icon)}
            <Text
              style={[
                styles.categoryChipText,
                selectedCategory === item.id && styles.selectedCategoryChipText,
              ]}
            >
              {item.name}
            </Text>
          </TouchableOpacity>
        )}
      />

      <View style={styles.servicesContainer}>
        <Text style={styles.sectionTitle}>
          {selectedCategory 
            ? `${serviceCategories.find(c => c.id === selectedCategory)?.name || 'Services'}`
            : 'All Services'}
        </Text>
        
        {filteredServiceItems.length === 0 ? (
          <Text style={styles.emptyText}>No services found</Text>
        ) : (
          <FlatList
            data={filteredServiceItems}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Animated.View entering={FadeIn.delay(100).duration(400)}>
                <Card
                  style={styles.serviceCard}
                  // @ts-expect-error: Expo Router dynamic route typing limitation
                  onPress={() => router.push(`/service-item/${item.id}`)}
                >
                  <View style={styles.serviceHeader}>
                    {renderIcon(item.service_categories?.icon || 'tool')}
                    <Text style={styles.serviceCategory}>
                      {item.service_categories?.name || 'Service'}
                    </Text>
                  </View>
                  <Text style={styles.serviceName}>{item.name}</Text>
                  <Text style={styles.serviceDescription}>{item.description}</Text>
                  
                  <View style={styles.serviceProviders}>
                    <Text style={styles.providersCount}>15 providers available</Text>
                    <ChevronRight size={16} color={colors.gray[400]} />
                  </View>
                </Card>
              </Animated.View>
            )}
          />
        )}
      </View>
    </>
  );

  const renderProviderServices = () => (
    <>
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Search size={20} color={colors.gray[500]} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search your services..."
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholderTextColor={colors.gray[400]}
          />
        </View>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => router.push('/add-service')}
        >
          <Plus size={20} color={colors.white} />
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Your Services</Text>
      {/* Always show the Add Service button below the title */}
      <Button
        title="Add Service"
        onPress={() => router.push('/add-service')}
        style={styles.addServiceButton}
        icon={<Plus size={18} color={colors.white} />}
      />

      {filteredProviderServices.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>You haven't added any services yet</Text>
        </View>
      ) : (
        <FlatList
          data={filteredProviderServices}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Animated.View entering={FadeIn.delay(100).duration(400)}>
              <Card
                style={styles.providerServiceCard}
                // Edit: tap card
                onPress={() => router.push(`/edit-service/${item.id}`)}
              >
                <View style={styles.serviceCardHeader}>
                  <Text style={styles.serviceName}>{item.service_items.name}</Text>
                  <Text style={styles.servicePrice}>${item.price.toFixed(2)}</Text>
                </View>
                <Text style={styles.serviceDescription}>
                  {item.service_items.description}
                </Text>
                
                <View style={styles.serviceStatusContainer}>
                  <View style={styles.statusBadge}>
                    <Text 
                      style={[
                        styles.statusText, 
                        item.is_available ? styles.availableText : styles.unavailableText
                      ]}
                    >
                      {item.is_available ? 'Available' : 'Unavailable'}
                    </Text>
                  </View>
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <TouchableOpacity
                      style={{ marginRight: 16 }}
                      onPress={() => router.push(`/edit-service/${item.id}`)}
                    >
                      <Text style={{ color: colors.primary[600] }}>Edit</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => handleDeleteService(item.id)}
                    >
                      <Trash2 size={18} color={colors.error} />
                    </TouchableOpacity>
                  </View>
                </View>
              </Card>
            </Animated.View>
          )}
        />
      )}
    </>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          {userRole === 'client' ? 'Services' : 'My Services'}
        </Text>
      </View>
      
      <View style={styles.content}>
        {userRole === 'client' ? renderClientServices() : renderProviderServices()}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray[50],
  },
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
  searchContainer: {
    flexDirection: 'row',
    marginBottom: spacing.xl,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 8,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderWidth: 1,
    borderColor: colors.gray[200],
  },
  searchInput: {
    flex: 1,
    marginLeft: spacing.sm,
    fontSize: typography.body2.fontSize,
    fontFamily: 'Inter-Regular',
    color: colors.gray[900],
    paddingVertical: spacing.sm,
  },
  filterButton: {
    marginLeft: spacing.md,
    width: 44,
    height: 44,
    backgroundColor: colors.white,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray[200],
  },
  addButton: {
    marginLeft: spacing.md,
    width: 44,
    height: 44,
    backgroundColor: colors.primary[500],
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sectionTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.h3.fontSize,
    color: colors.gray[900],
    marginBottom: spacing.md,
  },
  categoriesList: {
    paddingRight: spacing.xl,
    marginBottom: spacing.xl,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
    marginRight: spacing.md,
    borderWidth: 1,
    borderColor: colors.gray[200],
  },
  selectedCategoryChip: {
    backgroundColor: colors.primary[50],
    borderColor: colors.primary[200],
  },
  categoryChipText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.body2.fontSize,
    color: colors.gray[700],
    marginLeft: spacing.sm,
  },
  selectedCategoryChipText: {
    color: colors.primary[700],
  },
  servicesContainer: {
    flex: 1,
  },
  serviceCard: {
    marginBottom: spacing.md,
  },
  serviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  serviceCategory: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.caption.fontSize,
    color: colors.primary[600],
    marginLeft: spacing.sm,
  },
  serviceName: {
    fontFamily: 'Inter-SemiBold',
    fontSize: typography.body1.fontSize,
    color: colors.gray[900],
    marginBottom: spacing.xs,
  },
  serviceDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.caption.fontSize,
    color: colors.gray[600],
    marginBottom: spacing.md,
  },
  serviceProviders: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.gray[50],
    padding: spacing.sm,
    borderRadius: 4,
  },
  providersCount: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.caption.fontSize,
    color: colors.gray[700],
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.body2.fontSize,
    color: colors.gray[500],
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  addServiceButton: {
    marginTop: spacing.md,
  },
  providerServiceCard: {
    marginBottom: spacing.md,
  },
  serviceCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  servicePrice: {
    fontFamily: 'Inter-Bold',
    fontSize: typography.body1.fontSize,
    color: colors.primary[600],
  },
  serviceStatusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.sm,
  },
  statusBadge: {
    borderRadius: 4,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  statusText: {
    fontFamily: 'Inter-Medium',
    fontSize: typography.caption.fontSize,
  },
  availableText: {
    color: colors.success[600],
    backgroundColor: colors.success[50],
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 4,
  },
  unavailableText: {
    color: colors.error[600],
    backgroundColor: colors.error[50],
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontFamily: 'Inter-Regular',
    fontSize: typography.caption.fontSize,
    color: colors.gray[600],
    marginLeft: spacing.xs,
  },
});
