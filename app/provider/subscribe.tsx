import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Check, Shield, CreditCard, Zap } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as WebBrowser from 'expo-web-browser';

// Colors
const colors = {
  primary: '#2563EB',
  primaryDark: '#1D4ED8',
  white: '#FFFFFF',
  gray: {
    100: '#F3F4F6',
    200: '#E5E7EB',
    300: '#D1D5DB',
    400: '#9CA3AF',
    500: '#6B7280',
    600: '#4B5563',
    700: '#374151',
    800: '#1F2937',
    900: '#111827',
  },
  green: { 500: '#10B981' },
  yellow: { 500: '#F59E0B' },
};

// Spacing
const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

export default function PaymentScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [processing, setProcessing] = useState(false);

  // Plan definition
  const plan = {
    id: 'provider',
    name: 'Provider Registration',
    price: 'UGX 150,000 (one-time)',
    price_value: 150000,
    features: [
      'List your services',
      'Receive client requests',
      'Manage appointments',
      'Customer messaging',
      'Performance analytics',
      '24/7 support',
    ],
  };

  // Flutterwave sandbox payment link
  const flutterwavePaymentUrl = 'https://sandbox.flutterwave.com/pay/vileejlyarw4';

  const handlePayment = async () => {
    setProcessing(true);
    try {
      const result = await WebBrowser.openBrowserAsync(flutterwavePaymentUrl, {
        toolbarColor: colors.primary,
        enableBarCollapsing: true,
        showTitle: true,
        controlsColor: colors.white,
        dismissButtonStyle: 'close',
      });

      if (result.type === 'cancel') {
        Alert.alert('Payment Cancelled', 'You cancelled the payment process.');
      } else {
        Alert.alert(
          'Payment Successful!',
          'Your registration payment was successful. Your provider access is now unlocked.',
          [
            {
              text: 'Continue',
              onPress: () => router.replace('/(tabs)' as any),
            },
          ]
        );
      }
    } catch (error) {
      console.error('Payment error:', error);
      Alert.alert('Payment Error', 'Failed to process payment. Please try again.', [{ text: 'OK' }]);
    } finally {
      setProcessing(false);
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="dark" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color={colors.gray[800]} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Registration</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeIn.duration(600)} style={styles.content}>
          <View style={styles.iconContainer}>
            <Zap size={40} color={colors.primary} />
          </View>

          <Text style={styles.title}>Become a Provider</Text>
          <Text style={styles.subtitle}>Pay a one-time registration fee to start offering your services on Auto Swift</Text>

          <View style={styles.plansContainer}>
            <View style={[styles.planCard, styles.planCardSelected]}>
              <View style={styles.planHeader}>
                <View style={styles.planSelection}>
                  <View style={[styles.radio, styles.radioSelected]}>
                    <Check size={16} color={colors.white} />
                  </View>
                  <Text style={styles.planName}>{plan.name}</Text>
                </View>
                <Text style={styles.planPrice}>{plan.price}</Text>
              </View>
              <View style={styles.features}>
                {plan.features.map((feature, index) => (
                  <View key={index} style={styles.feature}>
                    <Check size={18} color={colors.primary} />
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <View style={styles.securityNote}>
            <Shield size={18} color={colors.green[500]} />
            <Text style={styles.securityText}>Secure payment processed by Flutterwave</Text>
          </View>

          <TouchableOpacity style={[styles.payButton, processing && styles.payButtonDisabled]} onPress={handlePayment} activeOpacity={0.8} disabled={processing}>
            <CreditCard size={20} color={colors.white} style={{ marginRight: spacing.sm }} />
            <Text style={styles.payButtonText}>{processing ? 'Processing...' : 'Pay Registration Fee'}</Text>
          </TouchableOpacity>

          <View style={styles.noteContainer}>
            <Text style={styles.note}>You will be redirected to Flutterwave's secure payment gateway to complete your registration.</Text>
            <Text style={[styles.note, { marginTop: spacing.sm }]}>This is a one-time registration payment. No recurring charges.</Text>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.white },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray[200],
  },
  backButton: { padding: spacing.xs },
  headerTitle: { fontSize: 20, fontWeight: '600', color: colors.gray[800] },
  scrollContent: { flexGrow: 1, padding: spacing.xl },
  content: { flex: 1, alignItems: 'center' },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  title: { fontSize: 28, fontWeight: 'bold', color: colors.gray[900], marginBottom: spacing.xs, textAlign: 'center' },
  subtitle: { fontSize: 16, color: colors.gray[600], marginBottom: spacing.xl, textAlign: 'center', lineHeight: 24 },
  plansContainer: { marginBottom: spacing.xl, width: '100%' },
  planCard: {
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.gray[300],
    borderRadius: 16,
    padding: spacing.lg,
    marginBottom: spacing.md,
    shadowColor: colors.gray[900],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  planCardSelected: { borderColor: colors.primary, shadowColor: colors.primary, shadowOpacity: 0.1 },
  planHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: spacing.md },
  planSelection: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.gray[400],
    marginRight: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioSelected: { backgroundColor: colors.primary, borderColor: colors.primary },
  planName: { fontSize: 18, fontWeight: '600', color: colors.gray[800] },
  planPrice: { fontSize: 20, fontWeight: 'bold', color: colors.primary },
  features: { marginLeft: spacing.xs },
  feature: { flexDirection: 'row', alignItems: 'center', marginBottom: spacing.sm },
  featureText: { fontSize: 14, color: colors.gray[700], marginLeft: spacing.sm },
  securityNote: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.lg,
    padding: spacing.md,
    backgroundColor: colors.gray[100],
    borderRadius: 8,
  },
  securityText: { fontSize: 14, color: colors.gray[600], marginLeft: spacing.sm },
  payButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    padding: spacing.lg,
    alignItems: 'center',
    marginBottom: spacing.md,
    flexDirection: 'row',
    justifyContent: 'center',
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
    width: '100%',
  },
  payButtonDisabled: { backgroundColor: colors.gray[400], shadowOpacity: 0 },
  payButtonText: { fontSize: 18, fontWeight: 'bold', color: colors.white },
  noteContainer: { backgroundColor: colors.gray[100], padding: spacing.md, borderRadius: 8, width: '100%' },
  note: { fontSize: 12, color: colors.gray[500], textAlign: 'center', lineHeight: 18 },
});
