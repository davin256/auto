import { Transaction } from '@/src/types/enhancedModels';
import { ApiResponse } from '@/src/types/models';

export interface IPaymentService {
  // Payment processing
  processPayment(payment: {
    userId: string;
    amount: number;
    currency: string;
    type: 'subscription' | 'boost' | 'featured_listing' | 'registration_fee';
    description: string;
    paymentMethodId?: string;
    metadata?: { [key: string]: any };
  }): Promise<ApiResponse<Transaction>>;
  
  processRefund(transactionId: string, amount?: number, reason?: string): Promise<ApiResponse<Transaction>>;
  
  // Payment methods
  addPaymentMethod(userId: string, paymentMethod: {
    type: 'card' | 'bank_account' | 'digital_wallet';
    token: string; // from payment processor (Stripe, PayPal, etc.)
    isDefault?: boolean;
  }): Promise<ApiResponse<{
    paymentMethodId: string;
    last4?: string;
    brand?: string;
    expiryMonth?: number;
    expiryYear?: number;
  }>>;
  
  getPaymentMethods(userId: string): Promise<ApiResponse<Array<{
    id: string;
    type: string;
    last4?: string;
    brand?: string;
    expiryMonth?: number;
    expiryYear?: number;
    isDefault: boolean;
    isValid: boolean;
  }>>>;
  
  updatePaymentMethod(paymentMethodId: string, updates: {
    isDefault?: boolean;
    billingAddress?: {
      line1: string;
      line2?: string;
      city: string;
      state: string;
      postalCode: string;
      country: string;
    };
  }): Promise<ApiResponse<void>>;
  
  removePaymentMethod(paymentMethodId: string): Promise<ApiResponse<void>>;
  
  // Transaction history
  getUserTransactions(userId: string, filters?: {
    type?: string;
    status?: string;
    dateFrom?: string;
    dateTo?: string;
    page?: number;
    limit?: number;
  }): Promise<ApiResponse<{
    transactions: Transaction[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }>>;
  
  getTransactionById(transactionId: string): Promise<ApiResponse<Transaction>>;
  
  // Financial reporting
  getFinancialSummary(userId: string, period?: {
    start: string;
    end: string;
  }): Promise<ApiResponse<{
    totalSpent: number;
    totalRefunds: number;
    netSpend: number;
    transactionCount: number;
    averageTransaction: number;
    byCategory: Array<{
      category: string;
      amount: number;
      count: number;
    }>;
    monthlyBreakdown: Array<{
      month: string;
      spent: number;
      refunds: number;
      net: number;
    }>;
  }>>;
  
  // Subscription billing
  createSubscriptionPayment(subscriptionId: string): Promise<ApiResponse<Transaction>>;
  handleFailedSubscriptionPayment(subscriptionId: string, retryAttempt: number): Promise<ApiResponse<{
    success: boolean;
    nextRetryAt?: string;
    suspendSubscription: boolean;
  }>>;
  
  // Invoicing
  generateInvoice(transactionId: string): Promise<ApiResponse<{
    invoiceId: string;
    downloadUrl: string;
    invoiceNumber: string;
  }>>;
  
  getInvoices(userId: string): Promise<ApiResponse<Array<{
    invoiceId: string;
    invoiceNumber: string;
    amount: number;
    currency: string;
    status: 'paid' | 'pending' | 'overdue' | 'cancelled';
    createdAt: string;
    dueDate: string;
    downloadUrl: string;
  }>>>;
  
  sendInvoiceEmail(invoiceId: string, emailAddress?: string): Promise<ApiResponse<{ sent: boolean }>>;
  
  // Payment disputes and chargebacks
  handleDispute(transactionId: string, evidence: {
    type: 'chargeback' | 'inquiry';
    evidence: { [key: string]: any };
  }): Promise<ApiResponse<{
    disputeId: string;
    status: 'received' | 'under_review' | 'won' | 'lost';
  }>>;
  
  getDisputes(userId: string): Promise<ApiResponse<Array<{
    disputeId: string;
    transactionId: string;
    amount: number;
    reason: string;
    status: string;
    createdAt: string;
    dueBy: string;
  }>>>;
  
  // Payment analytics
  getPaymentAnalytics(userId: string): Promise<ApiResponse<{
    successRate: number;
    averageProcessingTime: number;
    failureReasons: Array<{
      reason: string;
      count: number;
      percentage: number;
    }>;
    paymentMethodPerformance: Array<{
      method: string;
      successRate: number;
      averageAmount: number;
      usage: number;
    }>;
    monthlyTrends: Array<{
      month: string;
      successRate: number;
      totalAmount: number;
      failureCount: number;
    }>;
  }>>;
  
  // Currency and pricing
  convertCurrency(amount: number, fromCurrency: string, toCurrency: string): Promise<ApiResponse<{
    convertedAmount: number;
    exchangeRate: number;
    fees: number;
    total: number;
  }>>;
  
  getSupportedCurrencies(): Promise<ApiResponse<Array<{
    code: string;
    name: string;
    symbol: string;
    decimalPlaces: number;
  }>>>;
  
  // Fraud prevention
  validateTransaction(transaction: {
    userId: string;
    amount: number;
    paymentMethodId: string;
    ipAddress?: string;
    deviceFingerprint?: string;
  }): Promise<ApiResponse<{
    riskScore: number;
    riskLevel: 'low' | 'medium' | 'high';
    requiresVerification: boolean;
    recommendedAction: 'approve' | 'review' | 'decline';
    reasons?: string[];
  }>>;
  
  // Webhooks and notifications
  handleWebhook(provider: 'stripe' | 'paypal', payload: any, signature: string): Promise<ApiResponse<{
    processed: boolean;
    actions: string[];
  }>>;
  
  // Marketplace features (if taking commissions in future)
  calculateMarketplaceFees(amount: number, providerType: string): Promise<ApiResponse<{
    subtotal: number;
    platformFee: number;
    processingFee: number;
    total: number;
    providerReceives: number;
  }>>;
  
  // Payout management (for future marketplace commission model)
  initiatePayout(providerId: string, amount: number): Promise<ApiResponse<{
    payoutId: string;
    estimatedArrival: string;
    fees: number;
    netAmount: number;
  }>>;
  
  getPayouts(providerId: string): Promise<ApiResponse<Array<{
    payoutId: string;
    amount: number;
    status: 'pending' | 'in_transit' | 'paid' | 'failed';
    createdAt: string;
    arrivalDate: string;
  }>>>;
}