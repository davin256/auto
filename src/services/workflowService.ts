import { ApiResponse, OnboardingStatus, PaymentResult, WorkflowAction, WorkflowResult } from '@/src/types/models';
import { supabase } from '@/src/services/supabase';
import { enhancedBookingService } from '@/src/services/enhancedBookingService';

class WorkflowService {
  // Orchestrate booking lifecycle actions
  async processBookingWorkflow(
    bookingId: string,
    action: WorkflowAction,
    options?: { newDate?: string }
  ): Promise<ApiResponse<WorkflowResult>> {
    try {
      switch (action) {
        case 'confirm': {
          const res = await enhancedBookingService.updateBookingStatus(bookingId, 'confirmed');
          if (!res.success) throw new Error((res.error as any)?.message || 'Failed to confirm booking');
          return { success: true, data: { success: true, action, booking: res.data! } };
        }
        case 'cancel': {
          const res = await enhancedBookingService.cancelBooking(bookingId);
          if (!res.success) throw new Error((res.error as any)?.message || 'Failed to cancel booking');
          return { success: true, data: { success: true, action, booking: res.data! } };
        }
        case 'complete': {
          const res = await enhancedBookingService.completeBooking(bookingId);
          if (!res.success) throw new Error((res.error as any)?.message || 'Failed to complete booking');
          return { success: true, data: { success: true, action, booking: res.data! } };
        }
        case 'reschedule': {
          if (!options?.newDate) throw new Error('newDate is required to reschedule');
          const res = await enhancedBookingService.rescheduleBooking(bookingId, options.newDate);
          if (!res.success) throw new Error((res.error as any)?.message || 'Failed to reschedule booking');
          return { success: true, data: { success: true, action, booking: res.data! } };
        }
        default:
          return { success: false, error: { message: `Unsupported booking action: ${action}` } };
      }
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  // Provider onboarding flow
  async processProviderOnboarding(providerId: string): Promise<ApiResponse<OnboardingStatus>> {
    try {
      const steps: string[] = [];

      // Ensure profile exists
      const { data: profile, error } = await supabase
        .from('provider_profiles')
        .select('id, verification_status, user_id')
        .eq('id', providerId)
        .single();
      if (error) throw error;
      steps.push('profile_exists');

      // Ensure verification requested
      if (profile.verification_status === 'pending') {
        steps.push('verification_requested');
      } else if (profile.verification_status === 'approved') {
        steps.push('verification_approved');
      } else {
        await supabase
          .from('provider_profiles')
          .update({ verification_status: 'pending' as const })
          .eq('id', providerId);
        steps.push('verification_requested');
      }

      // Minimal onboarding completion when verified
      const status: OnboardingStatus = {
        provider_id: providerId,
        status: steps.includes('verification_approved') ? 'completed' : 'in_progress',
        steps_completed: steps,
        next_step: steps.includes('verification_approved') ? undefined : 'await_verification',
      };
      return { success: true, data: status };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }

  // Dispute workflow stub (no DB schema yet)
  async handleDisputeWorkflow(disputeId: string, action: 'open' | 'investigate' | 'resolve' | 'refund') {
    try {
      // In a full implementation, this would persist state transitions
      return {
        success: true,
        data: {
          dispute_id: disputeId,
          status: action === 'open' ? 'opened' : action === 'investigate' ? 'in_progress' : action === 'refund' ? 'refunded' : 'resolved',
          actions: [action],
        },
      } as ApiResponse<any>;
    } catch (error: any) {
      return { success: false, error: { message: error.message } } as ApiResponse<any>;
    }
  }

  // Payment workflow stub (no payments table here)
  async processPaymentWorkflow(paymentId: string): Promise<ApiResponse<PaymentResult>> {
    try {
      // Placeholder: mark as processed
      return { success: true, data: { payment_id: paymentId, status: 'processed' } };
    } catch (error: any) {
      return { success: false, error: { message: error.message } };
    }
  }
}

export const workflowService = new WorkflowService();

