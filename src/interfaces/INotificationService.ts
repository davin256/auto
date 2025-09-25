import { Notification } from '@/src/types/enhancedModels';
import { ApiResponse } from '@/src/types/models';

export interface INotificationService {
  // Notification management
  getUserNotifications(userId: string, filters?: {
    type?: string;
    unreadOnly?: boolean;
    limit?: number;
    offset?: number;
  }): Promise<ApiResponse<Notification[]>>;
  
  getNotificationById(notificationId: string): Promise<ApiResponse<Notification>>;
  
  // Create notifications
  createNotification(notification: {
    userId: string;
    type: 'booking' | 'review' | 'payment' | 'subscription' | 'verification' | 'promotional';
    title: string;
    message: string;
    actionUrl?: string;
    actionText?: string;
    priority?: 'low' | 'normal' | 'high' | 'urgent';
    expiresAt?: string;
    metadata?: { [key: string]: any };
  }): Promise<ApiResponse<Notification>>;
  
  // Bulk create notifications (for system-wide announcements)
  createBulkNotifications(notifications: Array<{
    userId: string;
    type: string;
    title: string;
    message: string;
    actionUrl?: string;
    actionText?: string;
    priority?: 'low' | 'normal' | 'high' | 'urgent';
    metadata?: { [key: string]: any };
  }>): Promise<ApiResponse<{ success: number; failed: number }>>;
  
  // Mark notifications as read/unread
  markAsRead(notificationId: string): Promise<ApiResponse<Notification>>;
  markAsUnread(notificationId: string): Promise<ApiResponse<Notification>>;
  markAllAsRead(userId: string): Promise<ApiResponse<{ updatedCount: number }>>;
  
  // Delete notifications
  deleteNotification(notificationId: string): Promise<ApiResponse<void>>;
  deleteAllRead(userId: string): Promise<ApiResponse<{ deletedCount: number }>>;
  
  // Notification preferences
  getUserPreferences(userId: string): Promise<ApiResponse<{
    email: {
      bookings: boolean;
      reviews: boolean;
      payments: boolean;
      subscription: boolean;
      promotional: boolean;
    };
    push: {
      bookings: boolean;
      reviews: boolean;
      payments: boolean;
      subscription: boolean;
      promotional: boolean;
    };
    frequency: {
      immediate: string[];
      daily_digest: string[];
      weekly_digest: string[];
      never: string[];
    };
  }>>;
  
  updateUserPreferences(userId: string, preferences: {
    email?: { [key: string]: boolean };
    push?: { [key: string]: boolean };
    frequency?: { [key: string]: string[] };
  }): Promise<ApiResponse<void>>;
  
  // Push notification management
  registerPushToken(userId: string, token: string, platform: 'ios' | 'android' | 'web'): Promise<ApiResponse<void>>;
  removePushToken(userId: string, token: string): Promise<ApiResponse<void>>;
  
  sendPushNotification(userId: string, notification: {
    title: string;
    body: string;
    data?: { [key: string]: any };
    badge?: number;
  }): Promise<ApiResponse<{ success: boolean; messageId?: string }>>;
  
  // Email notifications
  sendEmailNotification(userId: string, notification: {
    subject: string;
    template: string;
    variables: { [key: string]: any };
    priority?: 'low' | 'normal' | 'high';
  }): Promise<ApiResponse<{ success: boolean; messageId?: string }>>;
  
  // System notifications (for providers/admins)
  broadcastSystemNotification(notification: {
    title: string;
    message: string;
    targetUsers: 'all' | 'providers' | 'clients' | string[]; // specific user IDs
    type: 'info' | 'warning' | 'success' | 'error';
    actionUrl?: string;
    expiresAt?: string;
  }): Promise<ApiResponse<{ sent: number; failed: number }>>;
  
  // Analytics and insights
  getNotificationAnalytics(userId: string): Promise<ApiResponse<{
    totalSent: number;
    readRate: number;
    clickThroughRate: number;
    byType: Array<{
      type: string;
      sent: number;
      read: number;
      clicked: number;
    }>;
    engagementTrends: Array<{
      date: string;
      sent: number;
      read: number;
      clicked: number;
    }>;
  }>>;
  
  // Scheduled notifications
  scheduleNotification(notification: {
    userId: string;
    type: string;
    title: string;
    message: string;
    scheduledFor: string;
    actionUrl?: string;
    metadata?: { [key: string]: any };
  }): Promise<ApiResponse<{ scheduleId: string }>>;
  
  cancelScheduledNotification(scheduleId: string): Promise<ApiResponse<void>>;
  
  getScheduledNotifications(userId: string): Promise<ApiResponse<Array<{
    scheduleId: string;
    scheduledFor: string;
    title: string;
    message: string;
    status: 'pending' | 'sent' | 'cancelled';
  }>>>;
}