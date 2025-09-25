import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  StatusBar,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  Dimensions,
  ScrollView,
  Platform,
  PixelRatio,
} from 'react-native';
import { Link, useRouter } from 'expo-router';
import { supabase } from '@/src/services/supabase'; 
import { useAuth } from '@/src/hooks/useAuth';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const scale = SCREEN_WIDTH / 375;
const normalize = (size: number) =>
  Platform.OS === 'ios'
    ? Math.round(PixelRatio.roundToNearestPixel(size * scale))
    : Math.round(PixelRatio.roundToNearestPixel(size * scale)) - 2;

const colors = {
  primary: '#f5f5f5',
  secondary: '#ffffff',
  gray: '#666666',
  lightGray: '#b0b0b0',
  darkGray: '#333333',
  white: '#ffffff',
  black: '#000000',
};

export default function HomeScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [fullName, setFullName] = useState<string>('');
  const [search, setSearch] = useState('');
  const [serviceResults, setServiceResults] = useState<any[]>([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (user?.id) {
          const { data: userData } = await supabase
            .from('users')
            .select('full_name')
            .eq('id', user.id)
            .single();
          setFullName(userData?.full_name || '');

          const { data: vehicleData } = await supabase
            .from('client_vehicles')
            .select('*')
            .eq('user_id', user.id)
            .order('created_at', { ascending: false });
          setVehicles(vehicleData || []);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const handleSearch = async (text: string) => {
    setSearch(text);
    if (text.length < 2) {
      setServiceResults([]);
      return;
    }
    setSearching(true);
    const { data } = await supabase
      .from('service_items')
      .select('*')
      .ilike('name', `%${text}%`);
    setServiceResults(data || []);
    setSearching(false);
  };

  const serviceData = [
    { image: require('../../../assets/images/d.jpg'), label: 'Garage', screen: 'garages', icon: '🏢' },
    { image: require('../../../assets/images/b.jpg'), label: 'Service Bay', screen: 'serviceBay', icon: '🔧' },
    { image: require('../../../assets/images/e.jpg'), label: 'Spare Parts', screen: 'SpareParts', icon: '⚙️' },
    { image: require('../../../assets/images/f.jpg'), label: 'Insurance', screen: 'insurance', icon: '🛡️' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.contentWrapper}>
          {/* Greeting - moved above logo */}
          <Text style={styles.greeting}>
            {fullName ? `Welcome back, ${fullName.split(' ')[0]}!` : 'Welcome!'}
          </Text>
          <Text style={styles.subGreeting}>How can we assist you today?</Text>

          {/* Logo - positioned after greeting but before search */}
          <View style={styles.logoWrapper}>
            <Image
              source={require('../../../assets/images/a.jpg')}
              style={styles.logoImage}
              resizeMode="cover"
            />
          </View>

          {/* Search */}
          <View style={styles.searchContainer}>
            <TextInput
              placeholder="Search services..."
              placeholderTextColor={colors.gray}
              value={search}
              onChangeText={handleSearch}
              style={styles.searchInput}
              autoCorrect={false}
              autoCapitalize="none"
            />
            <View style={styles.searchIconContainer}>
              <Text style={styles.searchIcon}>⌕</Text>
            </View>
          </View>

          {/* Search Results */}
          {searching && (
            <View style={styles.searchingContainer}>
              <ActivityIndicator color={colors.darkGray} size="small" />
              <Text style={styles.searchingText}>Searching...</Text>
            </View>
          )}
          {serviceResults.length > 0 && (
            <FlatList
              data={serviceResults}
              keyExtractor={item => item.id}
              style={styles.searchResultsList}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.searchResultItem}
                  onPress={() =>
                    router.push({
                      pathname: '/providers',
                      params: { service_item_id: item.id, service_name: item.name },
                    } as never)
                  }
                >
                  <Text style={styles.searchResultTitle}>{item.name}</Text>
                  <Text style={styles.searchResultDesc}>{item.description}</Text>
                </TouchableOpacity>
              )}
            />
          )}

          {/* Vehicles */}
          <Text style={styles.sectionTitle}>Your Vehicles</Text>
          {loading ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator color={colors.darkGray} />
              <Text style={styles.loadingText}>Loading vehicles...</Text>
            </View>
          ) : vehicles.length > 0 ? (
            <FlatList
              data={vehicles}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={item => item.id}
              contentContainerStyle={styles.vehiclesList}
              renderItem={({ item }) => (
                <View style={styles.vehicleCard}>
                  <Text style={styles.vehicleEmoji}>🚗</Text>
                  <Text style={styles.vehicleModel}>{item.model}</Text>
                  <Text style={styles.vehicleYear}>({item.year})</Text>
                  <Text style={styles.vehicleColor}>{item.color}</Text>
                </View>
              )}
            />
          ) : (
            <View style={styles.noVehicleContainer}>
              <Text style={styles.noVehicleIcon}>🚗</Text>
              <Text style={styles.noVehicleText}>No vehicles added yet</Text>
              <TouchableOpacity
                style={styles.addVehicleButton}
                onPress={() => router.push('/add-vehicle' as never)}
              >
                <Text style={styles.addVehicleButtonText}>+ Add Vehicle</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Services */}
          <Text style={styles.sectionTitle}>Our Services</Text>
          <View style={styles.servicesGrid}>
            {serviceData.map(item => (
              <View key={item.label} style={styles.serviceItemWrapper}>
                <Link href={`/${item.screen}` as never} style={styles.serviceItem}>
                  <View style={styles.serviceImageContainer}>
                    <Image source={item.image} style={styles.serviceIcon} />
                    <Text style={styles.serviceEmojiTop}>{item.icon}</Text>
                  </View>
                  <Text style={styles.serviceLabel}>{item.label}</Text>
                </Link>
              </View>
            ))}
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerTitle}>AUTO SWIFT</Text>
            <Text style={styles.footerSubtitle}>Excellence in Every Drive</Text>
            <Text style={styles.footerCopyright}>
              © 2025 Auto Swift. All rights reserved.
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.primary },
  scrollView: { flex: 1 },
  contentWrapper: { padding: normalize(20), paddingTop: normalize(60) },
  logoWrapper: { alignItems: 'center', marginBottom: normalize(20) },
  logoImage: {
    width: normalize(100),
    height: normalize(100),
    borderRadius: normalize(50),
    borderWidth: 3,
    borderColor: colors.black,
  },
  greeting: {
    color: colors.darkGray,
    fontSize: normalize(29),
    fontWeight: '800',
    marginBottom: normalize(6),
  },
  subGreeting: {
    color: colors.gray,
    fontSize: normalize(18),
    marginBottom: normalize(20),
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.secondary,
    borderRadius: 16,
    paddingHorizontal: 6,
    marginBottom: normalize(20),
    borderWidth: 1,
    borderColor: colors.black,
    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 2,
  },
  searchInput: {
    flex: 1,
    height: normalize(48),
    fontSize: normalize(16),
    color: colors.darkGray,
    paddingHorizontal: normalize(12),
  },
  searchIconContainer: {
    width: normalize(48),
    height: normalize(48),
    backgroundColor: colors.white,
    borderRadius: normalize(24),
    justifyContent: 'center',
    alignItems: 'center',
    margin: 4,
    borderWidth: 1,
    borderColor: colors.black,
  },
  searchIcon: { fontSize: normalize(18), color: colors.black },
  searchingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: normalize(10),
  },
  searchingText: {
    color: colors.gray,
    marginLeft: 8,
    fontSize: normalize(14),
  },
  searchResultsList: {
    maxHeight: 200,
    marginBottom: normalize(16),
  },
  searchResultItem: {
    padding: normalize(16),
    backgroundColor: colors.secondary,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: colors.black,
  },
  searchResultTitle: {
    color: colors.darkGray,
    fontSize: normalize(16),
    fontWeight: '600',
    marginBottom: 4,
  },
  searchResultDesc: {
    color: colors.gray,
    fontSize: normalize(14),
  },
  sectionTitle: {
    fontSize: normalize(20),
    fontWeight: '700',
    color: colors.darkGray,
    marginBottom: normalize(12),
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
  },
  loadingText: {
    marginLeft: 10,
    fontSize: normalize(14),
    color: colors.gray,
  },
  vehiclesList: { paddingLeft: 4 },
  vehicleCard: {
    backgroundColor: colors.secondary,
    borderRadius: 16,
    padding: normalize(16),
    marginRight: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.black,
    width: normalize(120),
    elevation: 3,
  },
  vehicleEmoji: { fontSize: normalize(20), marginBottom: 6 },
  vehicleModel: {
    color: colors.darkGray,
    fontSize: normalize(14),
    fontWeight: '600',
    textAlign: 'center',
  },
  vehicleYear: { color: colors.gray, fontSize: normalize(12) },
  vehicleColor: { color: colors.darkGray, fontSize: normalize(12), fontWeight: '500' },
  noVehicleContainer: {
    backgroundColor: colors.secondary,
    alignItems: 'center',
    padding: normalize(24),
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.black,
  },
  noVehicleIcon: { fontSize: normalize(40), marginBottom: 12 },
  noVehicleText: { color: colors.gray, fontSize: normalize(16), marginBottom: 16 },
  addVehicleButton: {
    backgroundColor: colors.black,
    paddingHorizontal: normalize(20),
    paddingVertical: normalize(10),
    borderRadius: 25,
  },
  addVehicleButtonText: {
    color: colors.white,
    fontSize: normalize(16),
    fontWeight: '600',
  },
  servicesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  serviceItemWrapper: {
    width: '48%',
    marginBottom: normalize(20),
  },
  serviceItem: {
    backgroundColor: colors.secondary,
    borderRadius: 16,
    padding: normalize(16),
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.black,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    minHeight: normalize(120),
    position: 'relative',
  },
  serviceImageContainer: {
    position: 'relative',
    marginBottom: 8,
  },
  serviceIcon: {
    width: normalize(60),
    height: normalize(60),
    borderRadius: normalize(30),
  },
  serviceEmojiTop: {
    position: 'absolute',
    top: -6,
    right: -5,
    fontSize: normalize(8),
    backgroundColor: colors.white,
    padding: 4,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: colors.black,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 1 },
    elevation: 2,
  },
  serviceLabel: {
    color: colors.darkGray,
    fontSize: normalize(14),
    fontWeight: '600',
    textAlign: 'center',
  },
  footer: {
    alignItems: 'center',
    marginTop: 40,
    marginBottom: 20,
    paddingTop: 30,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
  },
  footerTitle: {
    fontSize: normalize(22),
    fontWeight: '800',
    color: colors.darkGray,
    marginBottom: 4,
  },
  footerSubtitle: {
    fontSize: normalize(14),
    color: colors.darkGray,
    fontWeight: '600',
    marginBottom: 16,
  },
  footerCopyright: {
    fontSize: normalize(12),
    color: colors.gray,
    fontWeight: '500',
  },
});
