import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  ActivityIndicator,
  Platform,
  Alert,
  Linking,
  Dimensions,
  Image,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useAuth } from '@/src/hooks/useAuth';
import type { Listing } from '@/src/types/models';
import { getListing as getListingApi, deleteListing as deleteListingApi } from '@/src/services/marketplace/api';
import { supabase } from '@/src/services/supabase';
import {
  startProviderConversation, 
  createServiceInquiry, 
  quickContactProvider,
  canContactProvider 
} from '@/src/utils/conversationHelpers';
import type { AlertButton } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const colors = {
  primary: '#f5f5f5',
  secondary: '#ffffff',
  gray: '#666666',
  lightGray: '#b0b0b0',
  darkGray: '#333333',
  white: '#ffffff',
  black: '#000000',
  accent: '#007AFF',
  success: '#27AE60',
  warning: '#F39C12',
  danger: '#E74C3C',
};

export default function ListingDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const { user, userRole } = useAuth();
  const isProvider = userRole === 'provider';
  
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  
  // Using Supabase-backed API

  useEffect(() => {
    if (id) {
      fetchListing();
    }
  }, [id]);

  const fetchListing = async () => {
    if (!id || Array.isArray(id)) return;
    
    setLoading(true);
    try {
      const response = await getListingApi(id);
      console.log(response);
      
      if (!response.error && response.data) {
        const base = response.data as Listing;
        const [{ data: prof }, { data: usr }] = await Promise.all([
          supabase.from('provider_profiles').select('business_name, phone_number, rating, total_reviews, city').eq('user_id', base.provider_id).maybeSingle(),
          supabase.from('users').select('full_name, phone_number, email').eq('id', base.provider_id).maybeSingle(),
        ]);
        console.log(prof, usr);
        const merged: any = {
          ...base,
          provider: {
            business_name: prof?.business_name || usr?.full_name || 'Provider',
            rating: prof?.rating || 0,
            total_reviews: prof?.total_reviews || 0,
            phone_number: prof?.phone_number || usr?.phone_number,
            email: usr?.email,
            city: prof?.city,
          },
        };
        setListing(merged as Listing);
        setIsOwner(base.provider_id === user?.id);
      } else {
        Alert.alert('Error', 'Listing not found');
        router.back();
      }
    } catch (error) {
      console.error('Error fetching listing:', error);
      Alert.alert('Error', 'Failed to load listing');
      router.back();
    } finally {
      setLoading(false);
    }
  };

  const handleContact = () => {
    if (!listing?.provider || !user?.id) return;

    // Check if user can contact this provider
    if (!canContactProvider(user.id, listing.provider_id)) {
      Alert.alert('Error', 'Unable to contact this provider.');
      return;
    }

    const contactOptions: AlertButton[] = [
      { text: 'Cancel', style: 'cancel' },
    ];

    // Add call option if phone number is available
    const provider = listing.provider!;
    if (provider?.phone_number) {
      contactOptions.push({
        text: 'Call',
        onPress: () => {
          Linking.openURL(`tel:${provider.phone_number}`);
        }
      });
    }

    // Always add message option
    contactOptions.push({
      text: 'Send Message',
      onPress: () => handleStartConversation()
    });

    Alert.alert(
      'Contact Provider',
      `How would you like to contact ${provider.business_name}?`,
      contactOptions
    );
  };

  const handleStartConversation = async () => {
    if (!listing?.provider || !user?.id) return;
    console.log('Starting conversation...');
    try {
      const provider = listing.provider!;
      const result = await quickContactProvider({
        providerId: listing.provider_id,
        providerName: provider.business_name,
        clientId: user.id,
        listingId: listing.id,
        listingTitle: listing.title
      });
      console.log(result);
      // Navigation happens automatically, no need for success alert
    } catch (error) {
      console.error('Failed to start conversation:', error);
      Alert.alert(
        'Unable to Start Chat', 
        'Could not start a conversation with this provider right now. Please try calling them directly or try again later.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleDetailedInquiry = async () => {
    if (!listing?.provider || !user?.id) return;

    const provider = listing.provider!;
    Alert.prompt(
      'Service Inquiry',
      'Tell the provider what you need:',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Send Inquiry',
          onPress: async (inquiryText) => {
            if (!inquiryText?.trim()) {
              Alert.alert('Empty Message', 'Please enter your inquiry message.');
              return;
            }
            
            try {
              const result = await createServiceInquiry({
                providerId: listing.provider_id,
                providerName: provider.business_name,
                clientId: user.id,
                listingId: listing.id,
                listingTitle: listing.title,
                serviceType: (typeof (listing as any).category === 'string'
                  ? (listing as any).category
                  : listing.category?.name) || 'Service',
                inquiryMessage: inquiryText.trim()
              });
              
              if (result) {
                Alert.alert(
                  'Inquiry Sent!', 
                  `Your detailed inquiry has been sent to ${provider.business_name}. They will respond soon.`
                );
              }
            } catch (error) {
              console.error('Failed to create service inquiry:', error);
              Alert.alert(
                'Send Failed', 
                'Could not send your inquiry right now. Please try again later or contact the provider directly.'
              );
            }
          }
        }
      ],
      'plain-text',
      '',
      'What specific service do you need?'
    );
  };

  const handleEdit = () => {
    if (!listing) return;
    router.push(`/provider/edit-listing/${listing.id}` as any);
  };

  const handleViewProviderProfile = () => {
    if (!listing?.provider_id) return;
    
    router.push(`/(client)/provider-profile?provider_id=${listing.provider_id}` as any);
  };

  const handleDelete = () => {
    if (!listing) return;

    Alert.alert(
      'Delete Listing',
      'Are you sure you want to delete this listing?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: async () => {
            try {
              const { error } = await deleteListingApi(listing.id);
              if (!error) {
                Alert.alert('Success', 'Listing deleted successfully');
                router.back();
              } else {
                Alert.alert('Error', error || 'Failed to delete listing');
              }
            } catch (error) {
              Alert.alert('Error', 'Failed to delete listing');
            }
          }
        },
      ]
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return colors.success;
      case 'paused': return colors.warning;
      case 'pending': return colors.accent;
      case 'rejected': return colors.danger;
      default: return colors.gray;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return '🟢';
      case 'paused': return '🟡';
      case 'pending': return '🔵';
      case 'rejected': return '🔴';
      default: return '⚫';
    }
  };

  const formatPrice = () => {
    if (!listing?.price) {
      return listing?.price_type === 'quote' ? 'Get Quote' : 'Price on request';
    }
    
    const formattedPrice = `UGX ${listing.price.toLocaleString()}`;
    return listing.price_type === 'negotiable' ? `${formattedPrice} (negotiable)` : formattedPrice;
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
        <Text style={styles.loadingText}>Loading listing...</Text>
      </View>
    );
  }

  if (!listing) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Listing not found</Text>
        <TouchableOpacity 
          style={styles.errorButton}
          onPress={() => router.back()}
        >
          <Text style={styles.errorButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>

          <View style={styles.statusContainer}>
            <Text style={styles.statusIcon}>{getStatusIcon(listing.status)}</Text>
            <Text style={[styles.statusText, { color: getStatusColor(listing.status) }]}>
              {listing.status.charAt(0).toUpperCase() + listing.status.slice(1)}
            </Text>
          </View>
        </View>

        {/* Images */}
        {listing.images && listing.images.length > 0 && (
          <View style={styles.imageContainer}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {listing.images.map((image, index) => (
                <Image
                  key={index}
                  source={{ uri: image }}
                  style={styles.image}
                  resizeMode="cover"
                />
              ))}
            </ScrollView>
          </View>
        )}

        {/* Main Content */}
        <View style={styles.content}>
          {/* Title and Price */}
          <View style={styles.titleSection}>
            <Text style={styles.title}>{listing.title}</Text>
            <Text style={styles.price}>{formatPrice()}</Text>
          </View>

          {/* Location */}
          {listing.location && (
            <View style={styles.locationContainer}>
              <Text style={styles.locationIcon}>📍</Text>
              <Text style={styles.location}>
                {typeof listing.location === 'string'
                  ? listing.location
                  : (listing.location as any)?.address || (listing.location as any)?.city || ''}
              </Text>
            </View>
          )}

          {/* Description */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.description}>{listing.description}</Text>
          </View>

          {/* Stats */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Statistics</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{listing.views}</Text>
                <Text style={styles.statLabel}>Views</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>{listing.contacts}</Text>
                <Text style={styles.statLabel}>Contacts</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statNumber}>
                  {new Date(listing.created_at).toLocaleDateString()}
                </Text>
                <Text style={styles.statLabel}>Listed</Text>
              </View>
            </View>
          </View>

          {/* Provider Info */}
          {listing.provider && (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Service Provider</Text>
                {!isOwner && (
                  <TouchableOpacity onPress={handleViewProviderProfile}>
                    <Text style={styles.viewProfileLink}>View Profile →</Text>
                  </TouchableOpacity>
                )}
              </View>
              
              <TouchableOpacity 
                style={styles.providerCard}
                onPress={!isOwner ? handleViewProviderProfile : undefined}
                disabled={isOwner}
              >
                <View style={styles.providerHeader}>
                  <View style={styles.providerAvatar}>
                    <Text style={styles.providerAvatarText}>
                      {listing.provider.business_name.charAt(0).toUpperCase()}
                    </Text>
                  </View>
                  
                  <View style={styles.providerInfo}>
                    <Text style={styles.providerName}>{listing.provider.business_name}</Text>
                    <Text style={styles.providerType}>Professional Service Provider</Text>
                    
                    {listing.provider.city && (
                      <View style={styles.providerLocationContainer}>
                        <Text style={styles.providerLocationIcon}>📍</Text>
                        <Text style={styles.providerLocation}>{listing.provider.city}</Text>
                      </View>
                    )}
                    
                    {listing.provider.rating > 0 && (
                      <View style={styles.ratingContainer}>
                        <Text style={styles.rating}>⭐ {listing.provider.rating.toFixed(1)}</Text>
                        <Text style={styles.reviews}>({listing.provider.total_reviews} reviews)</Text>
                      </View>
                    )}
                  </View>
                  
                  {!isOwner && (
                    <View style={styles.viewProfileIndicator}>
                      <Text style={styles.viewProfileText}>View</Text>
                    </View>
                  )}
                </View>
                
                {listing.provider.phone_number && (
                  <View style={styles.providerContactInfo}>
                    <Text style={styles.contactInfoLabel}>Contact Information Available</Text>
                    <Text style={styles.contactInfoText}>Phone • Message • Email</Text>
                  </View>
                )}
              </TouchableOpacity>
            </View>
          )}

          {/* Actions */}
          <View style={styles.actionsSection}>
            {isOwner ? (
              <View style={styles.ownerActions}>
                <TouchableOpacity 
                  style={styles.editButton}
                  onPress={handleEdit}
                >
                  <Text style={styles.editButtonText}>Edit Listing</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.deleteButton}
                  onPress={handleDelete}
                >
                  <Text style={styles.deleteButtonText}>Delete</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View style={styles.clientActions}>
                <TouchableOpacity 
                  style={styles.contactButton}
                  onPress={handleContact}
                >
                  <Text style={styles.contactButtonText}>Contact Provider</Text>
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.inquiryButton}
                  onPress={handleDetailedInquiry}
                >
                  <Text style={styles.inquiryButtonText}>💬 Quick Inquiry</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: colors.gray,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.primary,
    padding: 20,
  },
  errorText: {
    fontSize: 18,
    color: colors.gray,
    marginBottom: 20,
  },
  errorButton: {
    backgroundColor: colors.accent,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  errorButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: colors.accent,
    fontWeight: '600',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  statusIcon: {
    fontSize: 12,
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  imageContainer: {
    height: 250,
    marginBottom: 20,
  },
  image: {
    width: SCREEN_WIDTH,
    height: 250,
    marginRight: 1,
  },
  content: {
    padding: 20,
  },
  titleSection: {
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.darkGray,
    marginBottom: 8,
  },
  price: {
    fontSize: 22,
    fontWeight: '700',
    color: colors.accent,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  locationIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  location: {
    fontSize: 16,
    color: colors.gray,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.darkGray,
  },
  viewProfileLink: {
    fontSize: 14,
    color: colors.accent,
    fontWeight: '600',
  },
  description: {
    fontSize: 16,
    color: colors.gray,
    lineHeight: 24,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.accent,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: colors.gray,
    textAlign: 'center',
  },
  providerCard: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  providerHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  providerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  providerAvatarText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '700',
  },
  providerInfo: {
    flex: 1,
    alignItems: 'flex-start',
  },
  providerName: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.darkGray,
    marginBottom: 4,
  },
  providerType: {
    fontSize: 14,
    color: colors.gray,
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.warning,
    marginRight: 8,
  },
  reviews: {
    fontSize: 14,
    color: colors.gray,
  },
  providerLocationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  providerLocationIcon: {
    fontSize: 12,
    marginRight: 4,
  },
  providerLocation: {
    fontSize: 14,
    color: colors.gray,
  },
  viewProfileIndicator: {
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  viewProfileText: {
    fontSize: 12,
    color: colors.accent,
    fontWeight: '600',
  },
  providerContactInfo: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: colors.primary,
  },
  contactInfoLabel: {
    fontSize: 12,
    color: colors.darkGray,
    fontWeight: '600',
    marginBottom: 2,
  },
  contactInfoText: {
    fontSize: 12,
    color: colors.gray,
  },
  actionsSection: {
    marginTop: 20,
  },
  ownerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  editButton: {
    flex: 1,
    backgroundColor: colors.accent,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  editButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: colors.danger,
    paddingHorizontal: 24,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
  clientActions: {
    gap: 12,
  },
  contactButton: {
    backgroundColor: colors.accent,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  contactButtonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: '600',
  },
  inquiryButton: {
    backgroundColor: colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.accent,
  },
  inquiryButtonText: {
    color: colors.accent,
    fontSize: 14,
    fontWeight: '600',
  },
});
