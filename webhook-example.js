// Flutterwave Webhook Handler Example
// This is a sample implementation for handling Flutterwave webhooks
// Place this on your backend server

const express = require('express');
const crypto = require('crypto');
const app = express();

// Middleware to capture raw body for signature verification
app.use('/webhooks/flutterwave', express.raw({ type: 'application/json' }));
app.use(express.json());

// Your Flutterwave secret hash from environment variables
const FLW_SECRET_HASH = process.env.FLW_SECRET_HASH;

// Webhook endpoint for Flutterwave
app.post('/webhooks/flutterwave', async (req, res) => {
    try {
        // Verify webhook signature
        const hash = req.headers['verif-hash'];

        if (!hash) {
            console.log('No hash provided');
            return res.status(400).send('No hash provided');
        }

        // Verify the signature using your secret hash
        if (hash !== FLW_SECRET_HASH) {
            console.log('Invalid signature');
            return res.status(400).send('Invalid signature');
        }

        const payload = JSON.parse(req.body);
        console.log('Webhook received:', payload);

        // Handle different event types
        switch (payload.event) {
            case 'charge.completed':
                await handlePaymentCompleted(payload.data);
                break;

            case 'transfer.completed':
                await handleTransferCompleted(payload.data);
                break;

            default:
                console.log(`Unhandled event type: ${payload.event}`);
        }

        // Respond with 200 to acknowledge receipt
        res.status(200).send('OK');

    } catch (error) {
        console.error('Webhook processing error:', error);
        res.status(500).send('Webhook processing failed');
    }
});

async function handlePaymentCompleted(data) {
    try {
        console.log('Processing completed payment:', data);

        // Only process successful payments
        if (data.status !== 'successful') {
            console.log('Payment not successful, status:', data.status);
            return;
        }

        // Extract payment details
        const {
            id: transactionId,
            tx_ref: txRef,
            amount,
            currency,
            customer: { email, name },
            meta
        } = data;

        // Find user from metadata or email
        const userId = meta?.user_id;
        if (!userId) {
            console.error('No user ID in payment metadata');
            return;
        }

        // Update user subscription in your database
        await updateUserSubscription({
            userId,
            transactionId,
            txRef,
            amount,
            currency,
            status: 'active',
            planId: meta?.plan_id || 'provider',
            paidAt: new Date(),
        });

        // Send confirmation email to user
        await sendPaymentConfirmationEmail({
            email,
            name,
            amount,
            currency,
            txRef
        });

        // Send in-app notification
        await createInAppNotification({
            userId,
            type: 'payment_success',
            title: 'Payment Successful!',
            message: `Your subscription has been activated. Welcome to Auto Swift!`,
            actionUrl: '/dashboard',
            metadata: { txRef, transactionId }
        });

        console.log('Payment processed successfully for user:', userId);

    } catch (error) {
        console.error('Error processing payment:', error);
        // In production, you might want to:
        // 1. Add to retry queue
        // 2. Send alert to admin
        // 3. Log to monitoring system
    }
}

async function updateUserSubscription(paymentData) {
    // Implementation depends on your database
    // Example with a hypothetical database service:

    const subscription = {
        userId: paymentData.userId,
        planId: paymentData.planId,
        status: 'active',
        currentPeriodStart: new Date(),
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
        paymentHistory: [{
            transactionId: paymentData.transactionId,
            txRef: paymentData.txRef,
            amount: paymentData.amount,
            currency: paymentData.currency,
            paidAt: paymentData.paidAt,
            status: 'successful'
        }]
    };

    // Update or create subscription record
    await database.subscriptions.upsert(
        { userId: paymentData.userId },
        subscription
    );

    // Update user role/permissions
    await database.users.update(
        { id: paymentData.userId },
        {
            role: 'provider',
            subscriptionStatus: 'active',
            updatedAt: new Date()
        }
    );
}

async function sendPaymentConfirmationEmail(emailData) {
    // Implementation with your email service
    // Example:
    const emailContent = {
        to: emailData.email,
        subject: 'Payment Confirmation - Auto Swift',
        template: 'payment-confirmation',
        data: {
            name: emailData.name,
            amount: emailData.amount,
            currency: emailData.currency,
            txRef: emailData.txRef,
            dashboardUrl: 'https://app.autoswift.com/dashboard'
        }
    };

    await emailService.send(emailContent);
}

async function createInAppNotification(notificationData) {
    // Implementation with your notification service
    await notificationService.create({
        userId: notificationData.userId,
        type: notificationData.type,
        title: notificationData.title,
        message: notificationData.message,
        actionUrl: notificationData.actionUrl,
        metadata: notificationData.metadata,
        createdAt: new Date()
    });
}

async function handleTransferCompleted(data) {
    // Handle transfer completions (for payouts to providers)
    console.log('Transfer completed:', data);
    // Implement transfer handling logic here
}

// Health check endpoint
app.get('/webhooks/flutterwave/health', (req, res) => {
    res.status(200).json({
        status: 'healthy',
        service: 'flutterwave-webhook-handler',
        timestamp: new Date().toISOString()
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Webhook server running on port ${PORT}`);
    console.log('Flutterwave webhook endpoint: /webhooks/flutterwave');
});

module.exports = app;