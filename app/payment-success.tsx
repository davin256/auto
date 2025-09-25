import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator, Linking, Platform } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Check, X, AlertCircle } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import Animated, { FadeIn, SlideInUp, ZoomIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ServiceFactory } from '@/src/services/ServiceFactory';
import { useAuth } from '@/src/hooks/useAuth';
import { FlutterwaveCheckoutService, VerifyPaymentResponse } from '@/src/services/FlutterwaveCheckoutService';

const colors = {
    primary: '#2563EB',
    white: '#FFFFFF',
    green: '#10B981',
    red: '#EF4444',
    yellow: '#F59E0B',
    gray: {
        100: '#F3F4F6',
        500: '#6B7280',
        600: '#4B5563',
        700: '#374151',
        800: '#1F2937',
        900: '#111827',
    },
};

const spacing = {
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    xxl: 32,
};

export default function PaymentSuccessScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { user } = useAuth();
    const params = useLocalSearchParams();
    
    const [verificationState, setVerificationState] = useState<'loading' | 'success' | 'failed' | 'cancelled'>('loading');
    const [verificationResult, setVerificationResult] = useState<VerifyPaymentResponse | null>(null);
    const [processing, setProcessing] = useState(false);

    // Extract payment parameters from URL
    const status = params.status as string;
    const tx_ref = params.tx_ref as string;
    const transaction_id = params.transaction_id as string;

    useEffect(() => {
        verifyPaymentFromParams();
    }, []);

    const verifyPaymentFromParams = async () => {
        try {
            console.log('Payment redirect params:', { status, tx_ref, transaction_id });

            if (!tx_ref) {
                console.error('Missing transaction reference');
                setVerificationState('failed');
                return;
            }

            // Quick status check from URL parameters
            if (status === 'cancelled') {
                setVerificationState('cancelled');
                return;
            }

            // Verify payment with Flutterwave
            const result = await FlutterwaveCheckoutService.verifyPayment(tx_ref, transaction_id);
            setVerificationResult(result);

            if (result.success && result.status === 'successful') {
                setVerificationState('success');
                // Process payment in our system
                await processPaymentInSystem(result);
            } else {
                setVerificationState('failed');
            }

        } catch (error) {
            console.error('Payment verification error:', error);
            setVerificationState('failed');
        }
    };

    const processPaymentInSystem = async (verificationResult: VerifyPaymentResponse) => {
        try {
            const paymentService = ServiceFactory.getPaymentService();

            const result = await paymentService.processPayment({
                userId: user?.id || 'anonymous',
                amount: verificationResult.amount * 100, // Convert to cents
                currency: verificationResult.currency,
                type: 'subscription',
                description: 'Provider Subscription Payment',
                metadata: {
                    tx_ref: verificationResult.txRef,
                    transaction_id: verificationResult.transactionId,
                    flutterwave_verified: true
                }
            });

            if (!result.success) {
                console.warn('Internal payment processing failed:', result);
            }

        } catch (error) {
            console.error('Internal payment processing error:', error);
        }
    };

    const handleContinue = () => {
        setProcessing(true);
        if (verificationState === 'success') {
            router.replace('/(tabs)');
        } else {
            router.replace('/payments');
        }
    };

    const handleContactSupport = () => {
        const subject = 'Payment Issue - Auto Swift';
        const body = `Transaction Reference: ${verificationResult?.txRef || 'Unknown'}\nTransaction ID: ${verificationResult?.transactionId || 'Unknown'}\nStatus: ${verificationResult?.status || 'Unknown'}\n\nPlease describe your issue:`;
        const mailto = `mailto:support@autoswift.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        Linking.openURL(mailto).catch(error => {
            console.error('Error opening email client:', error);
            Alert.alert('Error', 'Could not open email client. Please contact support@autoswift.com manually.');
        });
    };

    const renderContent = () => {
        switch (verificationState) {
            case 'loading':
                return (
                    <Animated.View entering={FadeIn.duration(300)} style={styles.content}>
                        <View style={[styles.iconContainer, { backgroundColor: colors.gray[100] }]}>
                            <ActivityIndicator size="large" color={colors.primary} />
                        </View>
                        <Text style={styles.title}>Verifying Payment</Text>
                        <Text style={styles.subtitle}>
                            Please wait while we verify your payment with Flutterwave...
                        </Text>
                    </Animated.View>
                );

            case 'success':
                return (
                    <Animated.View entering={FadeIn.duration(600)} style={styles.content}>
                        <Animated.View
                            entering={ZoomIn.duration(400).delay(200)}
                            style={[styles.iconContainer, { backgroundColor: colors.green }]}
                        >
                            <Check size={40} color={colors.white} />
                        </Animated.View>
                        <Text style={styles.title}>Payment Successful! 🎉</Text>
                        <Text style={styles.subtitle}>
                            Your subscription has been activated. You can now access all provider features on Auto Swift.
                        </Text>

                        {verificationResult && (
                            <View style={styles.detailsContainer}>
                                <Text style={styles.detailsTitle}>Transaction Details</Text>
                                <View style={styles.detailRow}>
                                    <Text style={styles.detailLabel}>Amount:</Text>
                                    <Text style={styles.detailValue}>{verificationResult.currency} {verificationResult.amount.toFixed(2)}</Text>
                                </View>
                                <View style={styles.detailRow}>
                                    <Text style={styles.detailLabel}>Reference:</Text>
                                    <Text style={[styles.detailValue, styles.monoText]}>{verificationResult.txRef}</Text>
                                </View>
                                {verificationResult.transactionId && (
                                    <View style={styles.detailRow}>
                                        <Text style={styles.detailLabel}>Transaction ID:</Text>
                                        <Text style={[styles.detailValue, styles.monoText]}>{verificationResult.transactionId}</Text>
                                    </View>
                                )}
                            </View>
                        )}

                        <TouchableOpacity
                            style={[styles.primaryButton, styles.successButton]}
                            onPress={handleContinue}
                            disabled={processing}
                        >
                            <Text style={styles.primaryButtonText}>
                                {processing ? 'Loading...' : 'Continue to Dashboard'}
                            </Text>
                        </TouchableOpacity>
                    </Animated.View>
                );

            case 'cancelled':
                return (
                    <Animated.View entering={FadeIn.duration(600)} style={styles.content}>
                        <View style={[styles.iconContainer, { backgroundColor: colors.yellow }]}>
                            <X size={40} color={colors.white} />
                        </View>
                        <Text style={styles.title}>Payment Cancelled</Text>
                        <Text style={styles.subtitle}>
                            You cancelled the payment process. Your subscription has not been activated.
                        </Text>

                        <View style={styles.buttonContainer}>
                            <TouchableOpacity
                                style={[styles.primaryButton, styles.retryButton]}
                                onPress={handleContinue}
                                disabled={processing}
                            >
                                <Text style={styles.primaryButtonText}>Try Again</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.secondaryButton}
                                onPress={() => router.replace('/(tabs)')}
                            >
                                <Text style={styles.secondaryButtonText}>Back to Home</Text>
                            </TouchableOpacity>
                        </View>
                    </Animated.View>
                );

            case 'failed':
            default:
                return (
                    <Animated.View entering={FadeIn.duration(600)} style={styles.content}>
                        <View style={[styles.iconContainer, { backgroundColor: colors.red }]}>
                            <AlertCircle size={40} color={colors.white} />
                        </View>
                        <Text style={styles.title}>Payment Failed</Text>
                        <Text style={styles.subtitle}>
                            {verificationResult?.processor_response || 'There was an issue processing your payment. Please try again or contact support.'}
                        </Text>

                        {verificationResult?.txRef && (
                            <View style={styles.detailsContainer}>
                                <Text style={styles.detailsTitle}>Reference Information</Text>
                                <View style={styles.detailRow}>
                                    <Text style={styles.detailLabel}>Reference:</Text>
                                    <Text style={[styles.detailValue, styles.monoText]}>{verificationResult.txRef}</Text>
                                </View>
                            </View>
                        )}

                        <View style={styles.buttonContainer}>
                            <TouchableOpacity
                                style={[styles.primaryButton, styles.retryButton]}
                                onPress={handleContinue}
                                disabled={processing}
                            >
                                <Text style={styles.primaryButtonText}>Try Again</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                style={styles.secondaryButton}
                                onPress={handleContactSupport}
                            >
                                <Text style={styles.secondaryButtonText}>Contact Support</Text>
                            </TouchableOpacity>
                        </View>
                    </Animated.View>
                );
        }
    };

    return (
        <View style={[styles.container, { paddingTop: insets.top }]}>
            <StatusBar style="dark" />
            {renderContent()}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
    },
    verifyingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: spacing.xl,
    },
    loadingIcon: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: colors.gray[100],
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.lg,
    },
    loadingText: {
        fontSize: 32,
    },
    verifyingTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.gray[900],
        marginBottom: spacing.sm,
        textAlign: 'center',
    },
    verifyingSubtitle: {
        fontSize: 16,
        color: colors.gray[600],
        textAlign: 'center',
        lineHeight: 24,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: spacing.xl,
    },
    iconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.xl,
    },
    successIcon: {
        backgroundColor: colors.green,
    },
    failureIcon: {
        backgroundColor: colors.red,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.gray[900],
        marginBottom: spacing.md,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 16,
        color: colors.gray[600],
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: spacing.xl,
    },
    detailsContainer: {
        width: '100%',
        backgroundColor: colors.gray[100],
        borderRadius: 12,
        padding: spacing.lg,
        marginBottom: spacing.xl,
    },
    detailsTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: colors.gray[800],
        marginBottom: spacing.md,
    },
    detailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    detailLabel: {
        fontSize: 14,
        color: colors.gray[600],
    },
    detailValue: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.gray[800],
    },
    successText: {
        color: colors.green,
    },
    buttonContainer: {
        width: '100%',
        gap: spacing.md,
    },
    primaryButton: {
        borderRadius: 12,
        padding: spacing.lg,
        alignItems: 'center',
        width: '100%',
    },
    successButton: {
        backgroundColor: colors.green,
    },
    retryButton: {
        backgroundColor: colors.primary,
    },
    primaryButtonText: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.white,
    },
    secondaryButton: {
        borderRadius: 12,
        padding: spacing.lg,
        alignItems: 'center',
        backgroundColor: colors.gray[100],
        width: '100%',
    },
    secondaryButtonText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.gray[800],
    },
    monoText: {
        fontFamily: Platform.select({
            ios: 'Courier',
            android: 'monospace',
            default: 'monospace'
        }),
        fontSize: 12,
    },
});
