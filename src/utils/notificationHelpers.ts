import { MarketplaceNotificationType } from '@/src/types/notifications';

/**
 * Auto Swift Marketplace Notification Helper Functions
 * Pre-configured templates for common marketplace scenarios
 */

// Booking Lifecycle Helpers
export const BookingNotifications = {
  /**
   * Send booking confirmation with service details
   */
  confirmed: (data: {
    serviceName: string;
    providerName: string;
    date: string;
    time: string;
    location: string;
    bookingId: string;
  }) => ({
    type: 'booking_confirmed' as MarketplaceNotificationType,
    data: {
      serviceName: data.serviceName,
      providerName: data.providerName,
      date: data.date,
      time: data.time,
      location: data.location,
      bookingId: data.bookingId,
      relatedId: data.bookingId,
      relatedType: 'booking' as const,
    },
  }),

  /**
   * Send appointment reminder (24h, 2h, 30min before)
   */
  reminder: (data: {
    serviceName: string;
    providerName: string;
    timeUntil: string;
    location: string;
    bookingId: string;
  }) => ({
    type: 'booking_reminder' as MarketplaceNotificationType,
    data: {
      serviceName: data.serviceName,
      providerName: data.providerName,
      timeUntil: data.timeUntil,
      location: data.location,
      bookingId: data.bookingId,
      relatedId: data.bookingId,
      relatedType: 'booking' as const,
    },
  }),

  /**
   * Notify service completion and request review
   */
  completed: (data: {
    serviceName: string;
    providerName: string;
    bookingId: string;
    totalAmount?: number;
  }) => ({
    type: 'booking_completed' as MarketplaceNotificationType,
    data: {
      serviceName: data.serviceName,
      providerName: data.providerName,
      bookingId: data.bookingId,
      totalAmount: data.totalAmount,
      relatedId: data.bookingId,
      relatedType: 'booking' as const,
    },
  }),

  /**
   * Notify booking cancellation
   */
  cancelled: (data: {
    serviceName: string;
    date: string;
    reason?: string;
    bookingId: string;
  }) => ({
    type: 'booking_cancelled' as MarketplaceNotificationType,
    data: {
      serviceName: data.serviceName,
      date: data.date,
      reason: data.reason || 'No reason provided',
      bookingId: data.bookingId,
      relatedId: data.bookingId,
      relatedType: 'booking' as const,
    },
  }),

  /**
   * Notify booking rescheduled
   */
  rescheduled: (data: {
    serviceName: string;
    oldDate: string;
    newDate: string;
    newTime: string;
    bookingId: string;
  }) => ({
    type: 'booking_rescheduled' as MarketplaceNotificationType,
    data: {
      serviceName: data.serviceName,
      oldDate: data.oldDate,
      newDate: data.newDate,
      newTime: data.newTime,
      bookingId: data.bookingId,
      relatedId: data.bookingId,
      relatedType: 'booking' as const,
    },
  }),
};

// Provider Business Helpers
export const ProviderNotifications = {
  /**
   * Alert provider of new booking request
   */
  newBooking: (data: {
    customerName: string;
    serviceName: string;
    requestedDate: string;
    requestedTime: string;
    location: string;
    bookingId: string;
    priority?: 'urgent' | 'standard';
  }) => ({
    type: 'provider_new_booking' as MarketplaceNotificationType,
    data: {
      customerName: data.customerName,
      serviceName: data.serviceName,
      requestedDate: data.requestedDate,
      requestedTime: data.requestedTime,
      location: data.location,
      priority: data.priority || 'standard',
      bookingId: data.bookingId,
      relatedId: data.bookingId,
      relatedType: 'booking' as const,
    },
  }),

  /**
   * Notify provider application status
   */
  applicationApproved: (data: {
    businessName: string;
    nextSteps?: string[];
  }) => ({
    type: 'provider_application_approved' as MarketplaceNotificationType,
    data: {
      businessName: data.businessName,
      nextSteps: data.nextSteps || [
        'Complete your business profile',
        'Add your first service listing',
        'Set up payment methods'
      ],
    },
  }),

  /**
   * Notify payment received
   */
  paymentReceived: (data: {
    amount: number;
    serviceName: string;
    customerName: string;
    paymentMethod: string;
    bookingId?: string;
  }) => ({
    type: 'provider_payment_received' as MarketplaceNotificationType,
    data: {
      amount: data.amount,
      serviceName: data.serviceName,
      customerName: data.customerName,
      paymentMethod: data.paymentMethod,
      bookingId: data.bookingId,
      relatedId: data.bookingId,
      relatedType: 'payment' as const,
    },
  }),

  /**
   * Alert about subscription expiring
   */
  subscriptionExpiring: (data: {
    planName: string;
    daysLeft: number;
    renewalUrl: string;
  }) => ({
    type: 'provider_subscription_expiring' as MarketplaceNotificationType,
    data: {
      planName: data.planName,
      daysLeft: data.daysLeft,
      renewalUrl: data.renewalUrl,
    },
  }),

  /**
   * Notify new review received
   */
  reviewReceived: (data: {
    rating: number;
    serviceName: string;
    customerName: string;
    reviewText?: string;
    reviewId: string;
  }) => ({
    type: 'provider_review_received' as MarketplaceNotificationType,
    data: {
      rating: data.rating,
      serviceName: data.serviceName,
      customerName: data.customerName,
      reviewText: data.reviewText,
      reviewId: data.reviewId,
      relatedId: data.reviewId,
      relatedType: 'review' as const,
    },
  }),
};

// Payment & Financial Helpers
export const PaymentNotifications = {
  /**
   * Confirm successful payment
   */
  successful: (data: {
    amount: number;
    serviceName: string;
    providerName: string;
    paymentMethod: string;
    transactionId: string;
  }) => ({
    type: 'payment_successful' as MarketplaceNotificationType,
    data: {
      amount: data.amount,
      serviceName: data.serviceName,
      providerName: data.providerName,
      paymentMethod: data.paymentMethod,
      transactionId: data.transactionId,
      relatedId: data.transactionId,
      relatedType: 'payment' as const,
    },
  }),

  /**
   * Alert payment failure
   */
  failed: (data: {
    amount: number;
    serviceName: string;
    reason: string;
    retryUrl?: string;
    bookingId: string;
  }) => ({
    type: 'payment_failed' as MarketplaceNotificationType,
    data: {
      amount: data.amount,
      serviceName: data.serviceName,
      reason: data.reason,
      retryUrl: data.retryUrl || '/payment-retry',
      bookingId: data.bookingId,
      relatedId: data.bookingId,
      relatedType: 'payment' as const,
    },
  }),

  /**
   * Confirm refund processed
   */
  refunded: (data: {
    amount: number;
    serviceName: string;
    reason: string;
    refundId: string;
    bookingId?: string;
  }) => ({
    type: 'payment_refunded' as MarketplaceNotificationType,
    data: {
      amount: data.amount,
      serviceName: data.serviceName,
      reason: data.reason,
      refundId: data.refundId,
      bookingId: data.bookingId,
      relatedId: data.refundId,
      relatedType: 'payment' as const,
    },
  }),
};

// Marketing & Engagement Helpers
export const MarketingNotifications = {
  /**
   * Send promotional offers
   */
  promotion: (data: {
    title: string;
    discount: number;
    serviceName?: string;
    expiryDate: string;
    promoCode?: string;
    categoryFilter?: string[];
  }) => ({
    type: 'promotional_offer' as MarketplaceNotificationType,
    data: {
      title: data.title,
      discount: data.discount,
      serviceName: data.serviceName || 'selected services',
      expiryDate: data.expiryDate,
      promoCode: data.promoCode,
      categoryFilter: data.categoryFilter,
    },
  }),

  /**
   * Loyalty rewards notification
   */
  loyaltyReward: (data: {
    points: number;
    rewardTier: string;
    benefit: string;
    expiryDate?: string;
  }) => ({
    type: 'loyalty_reward' as MarketplaceNotificationType,
    data: {
      points: data.points,
      rewardTier: data.rewardTier,
      benefit: data.benefit,
      expiryDate: data.expiryDate,
    },
  }),

  /**
   * Seasonal promotions
   */
  seasonal: (data: {
    season: string;
    services: string[];
    discount: number;
    endDate: string;
  }) => ({
    type: 'seasonal_promotion' as MarketplaceNotificationType,
    data: {
      season: data.season,
      services: data.services.join(', '),
      discount: data.discount,
      endDate: data.endDate,
    },
  }),
};

// Communication Helpers
export const MessageNotifications = {
  /**
   * New chat message received
   */
  newMessage: (data: {
    senderName: string;
    messagePreview: string;
    conversationId: string;
    isProvider?: boolean;
  }) => ({
    type: 'new_message' as MarketplaceNotificationType,
    data: {
      senderName: data.senderName,
      messagePreview: data.messagePreview,
      conversationId: data.conversationId,
      isProvider: data.isProvider || false,
      relatedId: data.conversationId,
      relatedType: 'message' as const,
    },
  }),

  /**
   * Review reminder after service
   */
  reviewReminder: (data: {
    providerName: string;
    serviceName: string;
    completedDate: string;
    bookingId: string;
  }) => ({
    type: 'review_reminder' as MarketplaceNotificationType,
    data: {
      providerName: data.providerName,
      serviceName: data.serviceName,
      completedDate: data.completedDate,
      bookingId: data.bookingId,
      relatedId: data.bookingId,
      relatedType: 'review' as const,
    },
  }),
};

// System & Maintenance Helpers
export const SystemNotifications = {
  /**
   * Scheduled maintenance notice
   */
  maintenance: (data: {
    startTime: string;
    endTime: string;
    affectedServices?: string[];
    alternativeAccess?: string;
  }) => ({
    type: 'maintenance_notice' as MarketplaceNotificationType,
    data: {
      startTime: data.startTime,
      endTime: data.endTime,
      affectedServices: data.affectedServices?.join(', ') || 'All services',
      alternativeAccess: data.alternativeAccess,
    },
  }),

  /**
   * New feature announcement
   */
  newFeature: (data: {
    featureName: string;
    featureDescription: string;
    learnMoreUrl?: string;
    targetUserType?: 'all' | 'providers' | 'clients';
  }) => ({
    type: 'feature_announcement' as MarketplaceNotificationType,
    data: {
      featureName: data.featureName,
      featureDescription: data.featureDescription,
      learnMoreUrl: data.learnMoreUrl,
      targetUserType: data.targetUserType || 'all',
    },
  }),

  /**
   * Security alerts
   */
  security: (data: {
    alertType: 'login' | 'password_changed' | 'suspicious_activity';
    location?: string;
    device?: string;
    timestamp: string;
    actionRequired?: string;
  }) => ({
    type: 'security_alert' as MarketplaceNotificationType,
    data: {
      alertType: data.alertType,
      location: data.location,
      device: data.device,
      timestamp: data.timestamp,
      actionRequired: data.actionRequired,
    },
  }),
};

// Utility Functions
export const NotificationUtils = {
  /**
   * Format currency for notifications
   */
  formatCurrency: (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  },

  /**
   * Format date for notifications
   */
  formatDate: (date: string | Date): string => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  },

  /**
   * Format time for notifications
   */
  formatTime: (time: string | Date): string => {
    const t = typeof time === 'string' ? new Date(time) : time;
    return t.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  },

  /**
   * Calculate time until appointment
   */
  timeUntilAppointment: (appointmentDate: string | Date): string => {
    const now = new Date();
    const appointment = typeof appointmentDate === 'string' ? new Date(appointmentDate) : appointmentDate;
    const diffMs = appointment.getTime() - now.getTime();
    
    if (diffMs < 0) return 'Past';
    
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return `${diffMins} minute${diffMins === 1 ? '' : 's'}`;
    if (diffHours < 24) return `${diffHours} hour${diffHours === 1 ? '' : 's'}`;
    return `${diffDays} day${diffDays === 1 ? '' : 's'}`;
  },

  /**
   * Get appropriate emoji for service type
   */
  getServiceEmoji: (serviceType: string): string => {
    const emojiMap: Record<string, string> = {
      'oil-change': '🛢️',
      'brake-service': '🛑',
      'tire-service': '🛞',
      'engine-repair': '🔧',
      'battery-replacement': '🔋',
      'transmission': '⚙️',
      'diagnostic': '🔍',
      'car-wash': '🧼',
      'detailing': '✨',
      'towing': '🚛',
      'insurance': '🛡️',
      'parts': '🔩',
    };
    
    return emojiMap[serviceType.toLowerCase()] || '🔧';
  },
};

// Quick Access Templates for Common Scenarios
export const QuickNotifications = {
  // Client receives booking confirmation
  bookingConfirmed: (serviceName: string, date: string, providerName: string, bookingId: string) =>
    BookingNotifications.confirmed({
      serviceName,
      providerName,
      date: NotificationUtils.formatDate(date),
      time: NotificationUtils.formatTime(date),
      location: 'Provider location',
      bookingId,
    }),

  // Provider gets new booking request
  newBookingRequest: (customerName: string, serviceName: string, date: string, bookingId: string) =>
    ProviderNotifications.newBooking({
      customerName,
      serviceName,
      requestedDate: NotificationUtils.formatDate(date),
      requestedTime: NotificationUtils.formatTime(date),
      location: 'Customer location',
      bookingId,
    }),

  // Payment successful
  paymentSuccess: (amount: number, serviceName: string, providerName: string, transactionId: string) =>
    PaymentNotifications.successful({
      amount,
      serviceName,
      providerName,
      paymentMethod: 'Card ending in ****',
      transactionId,
    }),

  // Service completed, ask for review
  serviceCompleted: (serviceName: string, providerName: string, bookingId: string) =>
    BookingNotifications.completed({
      serviceName,
      providerName,
      bookingId,
    }),
};