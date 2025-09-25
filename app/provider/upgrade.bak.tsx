import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  TextInput,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '@/src/hooks/useAuth';
import * as WebBrowser from 'expo-web-browser';
import { HeaderWithBack } from '@/src/components/navigation/HeaderWithBack';
// Payment handled via Flutterwave hosted link (simple browser flow)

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
};

export default function ProviderUpgradeScreen() {
  const router = useRouter();
  const { user, upgradeToProvider } = useAuth();
  
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentCompleted, setPaymentCompleted] = useState(false);
  
  const [formData, setFormData] = useState({
    businessName: '',
    businessType: 'garage',
    description: '',
    phoneNumber: '',
    address: '',
    city: '',
    selectedPlan: 'professional',
  });

  const steps = [
    { number: 1, title: 'Business Info', description: 'Tell us about your business' },
    { number: 2, title: 'Location', description: 'Where do you operate?' },
    { number: 3, title: 'Payment', description: 'Subscribe and unlock provider access' },
    { number: 4, title: 'Verification', description: 'Complete setup' },
  ];

  const businessTypes = [
    { id: 'garage', name: 'Auto Garage', icon: '🏢' },
    { id: 'mobile', name: 'Mobile Service', icon: '🚗' },
    { id: 'parts', name: 'Parts Dealer', icon: '⚙️' },
    { id: 'body_shop', name: 'Body Shop', icon: '🎨' },
    { id: 'towing', name: 'Towing Service', icon: '🚛' },
    { id: 'other', name: 'Other', icon: '🔧' },
  ];

  // Provider registration fee
  const registrationFee = {
    id: 'provider_registration',
    name: 'Provider Registration',
    price: 150000, // UGX 150,000 (one-time fee)
    currency: 'UGX',
    features: [
      'Complete provider profile setup',
      'Unlimited service listings',
      'Customer messaging system', 
      'Advanced analytics dashboard',
      'Customer reviews management',
      'Priority search placement',
      'Promotional badges and features',
      'Dedicated support channel',
      'Business verification badge'
    ],
    description: 'Everything you need to start your service provider business on Auto Swift'
  };

  // Flutterwave sandbox payment link (demo)
  const flutterwavePaymentUrl = 'https://sandbox.flutterwave.com/pay/vileejlyarw4';

  // Handle payment processing
  const handlePayment = async () => {
    if (!user?.id) {
      Alert.alert('Authentication Required', 'Please log in to continue with registration.');
      return;
    }

    setPaymentProcessing(true);
    const txRef = generateTxRef();
    
    try {
      const paymentUrl = await createHostedPayment(txRef);
      
      console.log('Initiating provider registration payment with tx_ref:', txRef);

      // Open Flutterwave payment gateway
      const result = await WebBrowser.openBrowserAsync(paymentUrl, {
        toolbarColor: colors.accent,
        enableBarCollapsing: true,
        showTitle: true,
        controlsColor: colors.white,
        dismissButtonStyle: 'close',
      });

      console.log('WebBrowser result:', result);

      // Handle payment result
      if (result.type === 'cancel') {
        Alert.alert(
          'Payment Cancelled', 
          'You cancelled the payment process. Your provider registration has not been completed.'
        );
        return;
      }

      if (result.type === 'dismiss') {
        // Payment could be successful or failed - verify and process
        await handlePaymentResult(txRef);
      }

    } catch (error) {
      console.error('Payment error:', error);
      Alert.alert(
        'Payment Error',
        'An error occurred while processing your payment. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setPaymentProcessing(false);
    }
  };

  // Handle payment result and provider registration
  const handlePaymentResult = async (txRef: string) => {
    try {
      // Simulate payment verification (in production, verify with backend)
      Alert.alert(
        'Verifying Payment',
        'Please wait while we verify your payment...',
        [],
        { cancelable: false }
      );

      // Simulate verification delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Simulate successful payment 90% of the time
      const isPaymentSuccessful = Math.random() > 0.1;
      
      if (isPaymentSuccessful) {
        // Process payment with service layer
        const paymentService = ServiceFactory.getPaymentService();
        const paymentResult = await paymentService.processPayment({
          userId: user?.id || 'anonymous',
          amount: registrationFee.price,
          currency: registrationFee.currency,
          type: 'registration_fee',
          description: `${registrationFee.name} - Provider Registration Fee`,
          metadata: {
            tx_ref: txRef,
            business_name: formData.businessName,
            business_type: formData.businessType,
            payment_type: 'provider_registration'
          }
        });

        if (paymentResult.success) {
          Alert.alert(
            'Payment Successful! 🎉',
            'Your payment has been processed successfully. Let\'s complete your provider setup.',
            [
              {
                text: 'Continue',
                onPress: () => setCurrentStep(4) // Move to verification step
              }
            ]
          );
        } else {
          Alert.alert(
            'Payment Processing Issue',
            'Your payment was received but there was an issue processing it. Please contact support.',
            [
              {
                text: 'Contact Support',
                onPress: () => {
                  // In production, implement support contact
                  console.log('Contact support with tx_ref:', txRef);
                }
              }
            ]
          );
        }
      } else {
        Alert.alert(
          'Payment Verification Failed',
          'We could not verify your payment. If you were charged, please contact support.',
          [
            {
              text: 'Retry Payment',
              onPress: () => handlePayment()
            },
            {
              text: 'Contact Support',
              style: 'default'
            }
          ]
        );
      }
    } catch (error) {
      console.error('Payment result processing error:', error);
      Alert.alert(
        'Processing Error',
        'An error occurred while processing your payment result. Please contact support.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleNext = () => {
    if (currentStep === 3) {
      // Payment step - process payment instead of just moving to next step
      handlePayment();
    } else if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      router.back();
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const result = await upgradeToProvider({
        businessName: formData.businessName,
        businessType: formData.businessType,
        description: formData.description,
        phoneNumber: formData.phoneNumber,
        address: formData.address,
        city: formData.city,
        selectedPlan: formData.selectedPlan,
      });

      if (result.success) {
        Alert.alert(
          'Welcome, Provider!',
          'Your provider account has been created. You can now start adding listings and managing your business.',
          [
            {
              text: 'Get Started',
              onPress: () => router.replace('/(tabs)' as any),
            },
          ]
        );
      } else {
        Alert.alert('Error', result.error?.message || 'Failed to create provider account');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Failed to create provider account');
    } finally {
      setLoading(false);
    }
  };

  const renderStepIndicator = () => (
    <View style={styles.stepIndicator}>
      {steps.map((step) => (
        <View key={step.number} style={styles.stepContainer}>
          <View style={[
            styles.stepCircle,
            currentStep >= step.number && styles.stepCircleActive,
            currentStep > step.number && styles.stepCircleCompleted
          ]}>
            <Text style={[
              styles.stepNumber,
              currentStep >= step.number && styles.stepNumberActive
            ]}>
              {currentStep > step.number ? '✓' : step.number}
            </Text>
          </View>
          <Text style={styles.stepTitle}>{step.title}</Text>
        </View>
      ))}
    </View>
  );

  const renderBusinessInfoStep = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepMainTitle}>Tell us about your business</Text>
      <Text style={styles.stepDescription}>
        This information helps customers understand your services
      </Text>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Business Name *</Text>
        <TextInput
          style={styles.textInput}
          value={formData.businessName}
          onChangeText={(text) => setFormData(prev => ({ ...prev, businessName: text }))}
          placeholder="e.g., Mike's Auto Garage"
          autoCapitalize="words"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Business Type *</Text>
        <View style={styles.businessTypesGrid}>
          {businessTypes.map((type) => (
            <TouchableOpacity
              key={type.id}
              style={[
                styles.businessTypeCard,
                formData.businessType === type.id && styles.businessTypeCardSelected
              ]}
              onPress={() => setFormData(prev => ({ ...prev, businessType: type.id }))}
            >
              <Text style={styles.businessTypeIcon}>{type.icon}</Text>
              <Text style={styles.businessTypeName}>{type.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Description</Text>
        <TextInput
          style={[styles.textInput, styles.textArea]}
          value={formData.description}
          onChangeText={(text) => setFormData(prev => ({ ...prev, description: text }))}
          placeholder="Describe your services and specialties..."
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Phone Number *</Text>
        <TextInput
          style={styles.textInput}
          value={formData.phoneNumber}
          onChangeText={(text) => setFormData(prev => ({ ...prev, phoneNumber: text }))}
          placeholder="+1 (555) 123-4567"
          keyboardType="phone-pad"
        />
      </View>
    </View>
  );

  const renderLocationStep = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepMainTitle}>Where do you operate?</Text>
      <Text style={styles.stepDescription}>
        Help customers find you by providing your location
      </Text>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>Business Address</Text>
        <TextInput
          style={styles.textInput}
          value={formData.address}
          onChangeText={(text) => setFormData(prev => ({ ...prev, address: text }))}
          placeholder="123 Main Street"
          autoCapitalize="words"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.inputLabel}>City *</Text>
        <TextInput
          style={styles.textInput}
          value={formData.city}
          onChangeText={(text) => setFormData(prev => ({ ...prev, city: text }))}
          placeholder="Your city"
          autoCapitalize="words"
        />
      </View>

      <View style={styles.noteContainer}>
        <Text style={styles.noteIcon}>📍</Text>
        <Text style={styles.noteText}>
          Your exact address won't be public. Customers will only see your city and can contact you for specific locations.
        </Text>
      </View>
    </View>
  );

  const renderPaymentStep = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepMainTitle}>Pay one-time fee to become a provider</Text>
      <Text style={styles.stepDescription}>
        {registrationFee.description}
      </Text>

      <View style={styles.plansContainer}>
        <View style={[styles.planCard, styles.planCardSelected]}>
          <View style={styles.popularBadge}>
            <Text style={styles.popularBadgeText}>One-time Payment</Text>
          </View>
          
          <Text style={styles.planName}>{registrationFee.name}</Text>
          <View style={styles.planPriceContainer}>
            <Text style={styles.planPrice}>{registrationFee.currency} {registrationFee.price.toLocaleString()}</Text>
            <Text style={styles.planPeriod}>one-time</Text>
          </View>
          
          <View style={styles.planFeatures}>
            {registrationFee.features.map((feature, index) => (
              <View key={index} style={styles.planFeature}>
                <Text style={styles.planFeatureIcon}>✓</Text>
                <Text style={styles.planFeatureText}>{feature}</Text>
              </View>
            ))}
          </View>
        </View>
      </View>

      <View style={styles.paymentNotice}>
        <Text style={styles.paymentNoticeIcon}>🔒</Text>
        <View style={styles.paymentNoticeContent}>
          <Text style={styles.paymentNoticeTitle}>Secure Payment</Text>
          <Text style={styles.paymentNoticeText}>
            Your payment will be processed securely through Flutterwave. You will be redirected to complete the payment process.
          </Text>
        </View>
      </View>
    </View>
  );

  const renderVerificationStep = () => (
    <View style={styles.stepContent}>
      <Text style={styles.stepMainTitle}>Complete your setup</Text>
      <Text style={styles.stepDescription}>
        Review your information and complete the verification process
      </Text>

      <View style={styles.summaryContainer}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Business Name:</Text>
          <Text style={styles.summaryValue}>{formData.businessName}</Text>
        </View>
        
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Business Type:</Text>
          <Text style={styles.summaryValue}>
            {businessTypes.find(t => t.id === formData.businessType)?.name}
          </Text>
        </View>
        
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Location:</Text>
          <Text style={styles.summaryValue}>{formData.city}</Text>
        </View>
        
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Registration Fee:</Text>
          <Text style={styles.summaryValue}>
            {registrationFee.currency} {registrationFee.price.toLocaleString()} (paid)
          </Text>
        </View>
      </View>

      <View style={styles.verificationNotice}>
        <Text style={styles.verificationTitle}>What happens next?</Text>
        <View style={styles.verificationSteps}>
          <Text style={styles.verificationStep}>1. Account verification (24-48 hours)</Text>
          <Text style={styles.verificationStep}>2. Complete your business profile</Text>
          <Text style={styles.verificationStep}>3. Start creating service listings</Text>
        </View>
      </View>
    </View>
  );

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.businessName && formData.businessType && formData.phoneNumber;
      case 2:
        return formData.city;
      case 3:
        return true; // Payment step - can always proceed to payment
      case 4:
        return true; // Verification step - can complete
      default:
        return false;
    }
  };

  return (
    <View style={styles.container}>
      <HeaderWithBack 
        title="Become a Provider" 
        onBack={handleBack}
      />

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {renderStepIndicator()}
        
        {currentStep === 1 && renderBusinessInfoStep()}
        {currentStep === 2 && renderLocationStep()}
        {currentStep === 3 && renderPaymentStep()}
        {currentStep === 4 && renderVerificationStep()}
      </ScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={[styles.nextButton, (!canProceed() || paymentProcessing) && styles.nextButtonDisabled]}
          onPress={handleNext}
          disabled={!canProceed() || loading || paymentProcessing}
        >
          <Text style={styles.nextButtonText}>
            {paymentProcessing ? 'Processing Payment...' : 
             loading ? 'Processing...' : 
             currentStep === 3 ? 'Pay Registration Fee' :
             currentStep === 4 ? 'Complete Setup' : 'Continue'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primary,
  },
  scrollView: {
    flex: 1,
  },
  stepIndicator: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 24,
    backgroundColor: colors.white,
  },
  stepContainer: {
    alignItems: 'center',
    flex: 1,
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  stepCircleActive: {
    backgroundColor: colors.accent,
  },
  stepCircleCompleted: {
    backgroundColor: colors.success,
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.white,
  },
  stepNumberActive: {
    color: colors.white,
  },
  stepTitle: {
    fontSize: 12,
    color: colors.gray,
    fontWeight: '500',
    textAlign: 'center',
  },
  stepContent: {
    padding: 20,
  },
  stepMainTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.darkGray,
    marginBottom: 8,
  },
  stepDescription: {
    fontSize: 16,
    color: colors.gray,
    lineHeight: 24,
    marginBottom: 32,
  },
  inputContainer: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.darkGray,
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.darkGray,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  textArea: {
    height: 100,
    paddingTop: 12,
  },
  businessTypesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  businessTypeCard: {
    width: '48%',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: colors.lightGray,
  },
  businessTypeCardSelected: {
    borderColor: colors.accent,
  },
  businessTypeIcon: {
    fontSize: 24,
    marginBottom: 8,
  },
  businessTypeName: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.darkGray,
    textAlign: 'center',
  },
  noteContainer: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
  },
  noteIcon: {
    fontSize: 16,
    marginRight: 12,
  },
  noteText: {
    flex: 1,
    fontSize: 14,
    color: colors.gray,
    lineHeight: 20,
  },
  plansContainer: {
    gap: 16,
  },
  planCard: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    borderWidth: 2,
    borderColor: colors.lightGray,
    position: 'relative',
  },
  planCardSelected: {
    borderColor: colors.accent,
  },
  popularBadge: {
    position: 'absolute',
    top: -8,
    left: 20,
    backgroundColor: colors.success,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  popularBadgeText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  planName: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.darkGray,
    marginBottom: 8,
  },
  planPriceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 16,
  },
  planPrice: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.accent,
  },
  planPeriod: {
    fontSize: 16,
    color: colors.gray,
    marginLeft: 4,
  },
  planFeatures: {
    gap: 8,
  },
  planFeature: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  planFeatureIcon: {
    fontSize: 14,
    color: colors.success,
    marginRight: 12,
    width: 16,
  },
  planFeatureText: {
    flex: 1,
    fontSize: 14,
    color: colors.gray,
  },
  registrationFeeNotice: {
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: colors.warning,
  },
  registrationFeeText: {
    fontSize: 14,
    color: colors.warning,
    fontWeight: '600',
    textAlign: 'center',
  },
  paymentNotice: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: colors.success,
  },
  paymentNoticeIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  paymentNoticeContent: {
    flex: 1,
  },
  paymentNoticeTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.success,
    marginBottom: 4,
  },
  paymentNoticeText: {
    fontSize: 13,
    color: colors.gray,
    lineHeight: 18,
  },
  summaryContainer: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    gap: 16,
  },
  summaryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  summaryLabel: {
    fontSize: 14,
    color: colors.gray,
    fontWeight: '500',
  },
  summaryValue: {
    fontSize: 14,
    color: colors.darkGray,
    fontWeight: '600',
    textAlign: 'right',
    flex: 1,
    marginLeft: 16,
  },
  verificationNotice: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 20,
  },
  verificationTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.darkGray,
    marginBottom: 12,
  },
  verificationSteps: {
    gap: 8,
  },
  verificationStep: {
    fontSize: 14,
    color: colors.gray,
    lineHeight: 20,
  },
  footer: {
    padding: 20,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.lightGray,
  },
  nextButton: {
    backgroundColor: colors.accent,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  nextButtonDisabled: {
    backgroundColor: colors.lightGray,
  },
  nextButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
});

