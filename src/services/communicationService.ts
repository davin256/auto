import type { ApiResponse } from '@/src/types/models';

export interface EmailAttachment {
  filename: string;
  content?: string; // base64 or plain text
  url?: string;     // remote file URL
  contentType?: string;
}

export interface EmailData {
  to: string | string[];
  subject: string;
  html?: string;
  text?: string;
  cc?: string[];
  bcc?: string[];
  attachments?: EmailAttachment[];
}

export interface EmailTemplate {
  id?: string;
  name: string;
  subject: string;
  html: string;
  text?: string;
}

export interface BulkCommunication {
  type: 'sms' | 'email';
  target: string; // phone number or email
  payload: {
    message?: string; // for SMS
    email?: EmailData; // for email
  };
}

export interface BulkResult {
  sent: number;
  failed: number;
  errors: Array<{ target: string; error: string }>;
}

class CommunicationService {
  async sendSMS(phoneNumber: string, message: string): Promise<ApiResponse<void>> {
    try {
      // Placeholder implementation: integrate with backend/Twilio provider later
      console.log('[CommunicationService] sendSMS (dev stub):', { phoneNumber, message });
      return { success: true, data: undefined, message: 'SMS queued (dev stub)' };
    } catch (error: any) {
      return { success: false, error: { message: error.message || 'Failed to send SMS' } };
    }
  }

  async sendEmail(emailData: EmailData): Promise<ApiResponse<void>> {
    try {
      // Placeholder implementation: integrate with backend email provider later
      console.log('[CommunicationService] sendEmail (dev stub):', {
        to: emailData.to,
        subject: emailData.subject,
        hasHtml: !!emailData.html,
        hasText: !!emailData.text,
      });
      return { success: true, data: undefined, message: 'Email queued (dev stub)' };
    } catch (error: any) {
      return { success: false, error: { message: error.message || 'Failed to send email' } };
    }
  }

  async createEmailTemplate(template: EmailTemplate): Promise<ApiResponse<EmailTemplate>> {
    try {
      // In a real implementation, persist to DB. For now, return an ID.
      const withId: EmailTemplate = { ...template, id: template.id || `tmpl_${Date.now()}` };
      return { success: true, data: withId };
    } catch (error: any) {
      return { success: false, error: { message: error.message || 'Failed to create template' } };
    }
  }

  async sendBulkCommunications(communications: BulkCommunication[]): Promise<ApiResponse<BulkResult>> {
    const result: BulkResult = { sent: 0, failed: 0, errors: [] };
    for (const item of communications) {
      try {
        if (item.type === 'sms' && item.payload.message) {
          const res = await this.sendSMS(item.target, item.payload.message);
          if (!res.success) throw new Error(typeof res.error === 'string' ? res.error : res.error?.message);
        } else if (item.type === 'email' && item.payload.email) {
          const res = await this.sendEmail(item.payload.email);
          if (!res.success) throw new Error(typeof res.error === 'string' ? res.error : res.error?.message);
        } else {
          throw new Error('Invalid bulk payload');
        }
        result.sent += 1;
      } catch (e: any) {
        result.failed += 1;
        result.errors.push({ target: item.target, error: e?.message || 'Unknown error' });
      }
    }
    return { success: true, data: result };
  }
}

export const communicationService = new CommunicationService();

