import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Alert, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Check, Shield, CreditCard, Zap } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as WebBrowser from 'expo-web-browser';
import * as ExpoLinking from 'expo-linking';
import { ServiceFactory } from '@/src/services/ServiceFactory';
import { useAuth } from '@/src/hooks/useAuth';
import { HeaderWithBack } from '@/src/components/navigation/HeaderWithBack';
import { FlutterwaveCheckoutService } from '@/src/services/FlutterwaveCheckoutService';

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
    green: {
        500: '#10B981',
    },
    yellow: {
        500: '#F59E0B',
    }
};

// Spacing
const spacing = {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
};

export default function PaymentScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { user } = useAuth();
    const [processing, setProcessing] = useState(false);

    // Plan definition
    const plan = {
        id: 'provider',
        name: 'Provider Payment',
        price: 'Ugx 50,000',
        price_value: 14.00,
        currency: 'USD',
        features: [
            'List your services',
            'Receive client requests',
            'Manage appointments',
            'Customer messaging',
            'Performance analytics',
            '24/7 support',
        ]
    };

    // Generate unique transaction reference
    const generateTxRef = () => `AS_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    // Get user-friendly error messages based on payment status
    const getErrorMessage = (status: string, processorResponse?: string) => {
        switch (status) {
            case 'cancelled':
                return 'Payment was cancelled. You can try again or contact support if you need assistance.';
            case 'failed':
                if (processorResponse?.toLowerCase().includes('insufficient')) {
                    return 'Payment failed due to insufficient funds. Please check your account balance and try again.';
                } else if (processorResponse?.toLowerCase().includes('declined')) {
                    return 'Payment was declined by your bank. Please try a different payment method or contact your bank.';
                } else {
                    return `Payment failed: ${processorResponse || 'Unknown error'}. Please try again or contact support.`;
                }
            case 'pending':
                return 'Payment is still processing. Please wait a moment and check your account, or contact support if the issue persists.';
            default:
                return 'Payment verification failed. If you were charged, please contact support with your transaction reference.';
        }
    };

    const createHostedPayment = async (txRef: string) => {
        const redirectUrl = ExpoLinking.createURL('/payment-success');
        const { link } = await FlutterwaveCheckoutService.createPaymentLink({
            txRef,
            amount: plan.price_value,
            currency: plan.currency,
            redirectUrl,
            customer: {
                email: user?.email || 'customer@autoswift.com',
                name: user?.full_name || 'Auto Swift Customer',
            },
            meta: {
                user_id: user?.id,
                plan_id: plan.id,
                plan_name: plan.name,
                purpose: 'provider_subscription',
            },
            customizations: {
                title: 'Auto Swift Subscription Payment',
                description: `${plan.name}`,
            },
        });
        return link;
    };

    // Process payment with proper service integration
    const processPaymentWithService = async (txRef: string) => {
        try {
            const paymentService = ServiceFactory.getPaymentService();
            
            const result = await paymentService.processPayment({
                userId: user?.id || 'anonymous',
                amount: plan.price_value * 100, // Convert to cents
                currency: plan.currency,
                type: 'subscription',
                description: `${plan.name} - Monthly Subscription`,
                metadata: {
                    tx_ref: txRef,
                    plan_id: plan.id,
                    plan_name: plan.name,
                    billing_cycle: 'monthly'
                }
            });

            return result;
        } catch (error) {
            console.error('Payment service error:', error);
            return {
                success: false,
                error: 'Payment service unavailable'
            };
        }
    };

    // Verify payment status with proper Flutterwave verification
    const verifyPayment = async (txRef: string, transactionId?: string) => {
        try {
            const result = await FlutterwaveCheckoutService.verifyPayment(txRef, transactionId);
            return result;
        } catch (error) {
            console.error('Payment verification error:', error);
            return {
                success: false,
                status: 'failed' as const,
                amount: 0,
                currency: 'USD',
                txRef,
                processor_response: 'Verification failed due to network error'
            };
        }
    };

    const handlePayment = async () => {
        if (!user?.id) {
            Alert.alert('Authentication Required', 'Please log in to continue with payment.');
            return;
        }

        setProcessing(true);
        const txRef = generateTxRef();
        
        try {
            const paymentUrl = await createHostedPayment(txRef);
            
            console.log('Initiating payment with tx_ref:', txRef);

            // Open Flutterwave payment gateway
            const result = await WebBrowser.openBrowserAsync(paymentUrl, {
                toolbarColor: colors.primary,
                enableBarCollapsing: true,
                showTitle: true,
                controlsColor: colors.white,
                dismissButtonStyle: 'close',
            });

            console.log('WebBrowser result:', result);

            // Handle different result types
            if (result.type === 'cancel') {
                Alert.alert(
                    'Payment Cancelled', 
                    'You cancelled the payment process. Your subscription has not been activated.'
                );
                return;
            }

            // For redirect results, we need to parse the URL for payment status
            if (result.type === 'dismiss') {
                // User closed browser - could be success or failure
                // Show verification loading state

                Alert.alert(
                    'Verify Payment Status',
                    'Please wait while we verify your payment...',
                    [],
                    { cancelable: false }
                );

                // Verify payment with proper Flutterwave verification
                const verificationResult = await verifyPayment(txRef);

                if (verificationResult.success && verificationResult.status === 'successful') {
                    await handlePaymentSuccess(txRef, verificationResult);
                } else {
                    // Handle different failure scenarios
                    const errorMessage = getErrorMessage(verificationResult.status, verificationResult.processor_response);
                    handlePaymentFailure(errorMessage);
                }
            }

        } catch (error) {
            console.error('Payment error:', error);
            handlePaymentFailure('An unexpected error occurred during payment processing.');
        } finally {
            setProcessing(false);
        }
    };

    const handlePaymentSuccess = async (txRef: string, verificationResult?: any) => {
        try {
            // Process payment in our system
            const paymentResult = await processPaymentWithService(txRef);
            
            if (paymentResult.success) {
                Alert.alert(
                    'Payment Successful! 🎉',
                    'Your subscription has been activated. You can now access Auto Swift as a service provider.',
                    [
                        {
                            text: 'Continue to Dashboard',
                            onPress: () => {
                                router.replace('/(tabs)');
                            }
                        }
                    ]
                );
            } else {
                // Payment was successful on Flutterwave but failed in our system
                Alert.alert(
                    'Payment Processing Issue',
                    'Your payment was received but there was an issue activating your subscription. Our support team will contact you shortly.',
                    [
                        {
                            text: 'Contact Support',
                            onPress: () => {
                                // Navigate to support or open email
                                Linking.openURL('mailto:support@autoswift.com?subject=Payment Processing Issue&body=Transaction Reference: ' + txRef);
                            }
                        },
                        {
                            text: 'OK',
                            style: 'default'
                        }
                    ]
                );
            }
        } catch (error) {
            console.error('Post-payment processing error:', error);
            Alert.alert(
                'Subscription Activation Issue',
                'Your payment was successful, but we encountered an issue activating your subscription. Please contact support.',
                [
                    {
                        text: 'Contact Support',
                        onPress: () => {
                            Linking.openURL('mailto:support@autoswift.com?subject=Subscription Activation Issue&body=Transaction Reference: ' + txRef);
                        }
                    }
                ]
            );
        }
    };

    const handlePaymentFailure = (message: string) => {
        Alert.alert(
            'Payment Failed',
            message,
            [
                {
                    text: 'Try Again',
                    onPress: () => {
                        // Allow user to retry payment
                    }
                },
                {
                    text: 'Cancel',
                    style: 'cancel'
                }
            ]
        );
    };

    return (
        <View style={styles.container}>
            <HeaderWithBack 
                title="Subscription" 
                onBack={() => router.back()}
            />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <Animated.View entering={FadeIn.duration(600)} style={styles.content}>
                    <View style={styles.iconContainer}>
                        <Zap size={40} color={colors.primary} />
                    </View>

                    <Text style={styles.title}>Become a Provider</Text>
                    <Text style={styles.subtitle}>
                        Pay a one time fee to start offering your services on Auto Swift
                    </Text>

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

                    <TouchableOpacity
                        style={[styles.payButton, processing && styles.payButtonDisabled]}
                        onPress={handlePayment}
                        activeOpacity={0.8}
                        disabled={processing}
                    >
                        <CreditCard size={20} color={colors.white} style={{ marginRight: spacing.sm }} />
                        <Text style={styles.payButtonText}>
                            {processing ? 'Processing...' : 'Subscribe Now'}
                        </Text>
                    </TouchableOpacity>

                    <View style={styles.noteContainer}>
                        <Text style={styles.note}>
                            You will be redirected to Flutterwave's secure payment gateway to complete your subscription.
                        </Text>
                        <Text style={[styles.note, { marginTop: spacing.sm }]}>
                            Your subscription will automatically renew each month until canceled.
                        </Text>
                    </View>
                </Animated.View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },
    scrollContent: {
        flexGrow: 1,
        padding: spacing.xl,
    },
    content: {
        flex: 1,
        alignItems: 'center',
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: colors.gray[100],
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.lg,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.gray[900],
        marginBottom: spacing.xs,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: colors.gray[600],
        marginBottom: spacing.xl,
        textAlign: 'center',
        lineHeight: 24,
    },
    plansContainer: {
        marginBottom: spacing.xl,
        width: '100%',
    },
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
    planCardSelected: {
        borderColor: colors.primary,
        shadowColor: colors.primary,
        shadowOpacity: 0.1,
    },
    planHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: spacing.md,
    },
    planSelection: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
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
    radioSelected: {
        backgroundColor: colors.primary,
        borderColor: colors.primary,
    },
    planName: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.gray[800],
    },
    planPrice: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.primary,
    },
    features: {
        marginLeft: spacing.xs,
    },
    feature: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    featureText: {
        fontSize: 14,
        color: colors.gray[700],
        marginLeft: spacing.sm,
    },
    securityNote: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.lg,
        padding: spacing.md,
        backgroundColor: colors.gray[100],
        borderRadius: 8,
    },
    securityText: {
        fontSize: 14,
        color: colors.gray[600],
        marginLeft: spacing.sm,
    },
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
    payButtonDisabled: {
        backgroundColor: colors.gray[400],
        shadowOpacity: 0,
    },
    payButtonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.white,
    },
    noteContainer: {
        backgroundColor: colors.gray[100],
        padding: spacing.md,
        borderRadius: 8,
        width: '100%',
    },
    note: {
        fontSize: 12,
        color: colors.gray[500],
        textAlign: 'center',
        lineHeight: 18,
    },
});
