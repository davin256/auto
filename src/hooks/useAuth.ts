import { useEffect, useState } from 'react';
import { useRouter, useSegments } from 'expo-router';
import { supabase } from '@/src/services/supabase';
import { pushTokenService } from '@/src/services/pushTokenService';
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import { Platform } from 'react-native';
import type { User } from '@/src/models/User';

// Ensure WebBrowser is properly configured
WebBrowser.maybeCompleteAuthSession();

let googleConfigured = false;
function configureGoogle(webClientId?: string, iosClientId?: string) {
  if (googleConfigured) return;
  if (!webClientId) {
    console.warn('[Auth] Google web client ID missing (EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID).');
  }
  console.log('[Auth] Configuring Google Sign-In');
  GoogleSignin.configure({
    scopes: ['email', 'profile'],
    webClientId,
    ...(iosClientId ? { iosClientId } : {}),
  });
  googleConfigured = true;
  console.log('[Auth] Google Sign-In configured');
}

export type UserRole = 'client' | 'provider';

interface SignUpResult {
  success: boolean;
  error?: {
    message: string;
  };
}

interface SignInResult {
  success: boolean;
  error?: {
    message: string;
  };
}

interface VerifyOtpResult {
  success: boolean;
  error?: {
    message: string;
  };
}

interface ResetPasswordResult {
  success: boolean;
  error?: {
    message: string;
  };
}

interface UpgradeToProviderResult {
  success: boolean;
  error?: {
    message: string;
  };
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    (async () => {
      try {
        const { data, error } = await supabase.auth.getSession();
        if (error) {
          await supabase.auth.signOut();
          setUser(null);
          setLoading(false);
          return;
        }
        const session = data.session;
        if (session?.user) {
          fetchUser(session.user.id);
        } else {
          setLoading(false);
        }
      } catch {
        await supabase.auth.signOut();
        setUser(null);
        setLoading(false);
      }
    })();

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      try {
        if (session?.user) {
          fetchUser(session.user.id);
        } else {
          setUser(null);
          setLoading(false);
        }
      } catch {
        await supabase.auth.signOut();
        setUser(null);
        setLoading(false);
      }
    });

    return () => {
      listener?.subscription.unsubscribe();
    };
  }, []);

  async function fetchUser(userId: string) {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error && error.code === 'PGRST116') {
      setUser(null); // No user profile yet, not a fatal error
      return;
    }
    if (error) throw error;
    setUser(data);

    // Attach/reactivate push token for authenticated user
    if (data) {
      try {
        await pushTokenService.attachTokenToUser(data.id);
      } catch (tokenError) {
        console.error('Error managing push token during user fetch:', tokenError);
        // Don't fail the entire login flow for push token issues
      }
    }
  } catch (error) {
    console.error('Error fetching user:', error);
  } finally {
    setLoading(false);
  }
}

  const signUp = async (
    email: string,
    password: string,
    fullName: string,
    phoneNumber: string
  ): Promise<SignUpResult> => {
    try {
      // 1. Sign up with Supabase Auth (everyone starts as client)
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            phone_number: phoneNumber,
            role: 'client',
          },
        },
      });

      if (error) throw error;

      if (data.user) {
        // 2. Insert user profile into users table
        const { error: userError } = await supabase.from('users').insert([
          {
            id: data.user.id,
            email: data.user.email,
            full_name: fullName,
            phone_number: phoneNumber,
            role: 'client', // Everyone starts as client
          },
        ]);
        if (userError) throw userError;
      }

      return { success: true };
    } catch (error: any) {
      console.error('Sign up error:', error);
      return {
        success: false,
        error: {
          message: error.message || 'Failed to sign up. Please try again.',
        },
      };
    }
  };

  const signInWithGoogle = async (): Promise<SignInResult> => {
    try {
      console.log('[Auth] Starting Google OAuth (browser) flow');
      const redirectUri = AuthSession.makeRedirectUri({
        scheme: 'myapp',
        path: 'auth/callback',
      });
      console.log('[Auth] Using redirect URI:', redirectUri);
      // Use Supabase's built-in OAuth handling for Expo
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: redirectUri,
          scopes: 'email profile',
          queryParams: {
            // Force the Google account chooser
            prompt: 'select_account',
          },
        },
      });

      if (error) {
        console.error('[Auth] Supabase OAuth error:', error);
        throw error;
      }

      console.log('[Auth] Browser OAuth initiated successfully');
      // The OAuth flow will be handled by Supabase and the browser
      // The callback will be handled by the auth callback route
      return { success: true };
    } catch (error: any) {
      console.error('[Auth] Google browser sign-in error:', error);
      return {
        success: false,
        error: {
          message: error.message || 'Failed to sign in with Google. Please try again.',
        },
      };
    }
  };

  const signInWithGoogleIdToken = async (idToken: string): Promise<SignInResult> => {
    try {
      console.log('[Auth] Exchanging Google ID token with Supabase');
      const { data, error } = await supabase.auth.signInWithIdToken({
        provider: 'google',
        token: idToken,
      });
      if (error) {
        console.error('[Auth] Supabase ID token sign-in error:', error);
        throw error;
      }
      console.log('[Auth] Supabase sign-in with ID token succeeded');
      return { success: true };
    } catch (error: any) {
      console.error('[Auth] signInWithGoogleIdToken error:', error);
      return {
        success: false,
        error: { message: error.message || 'Failed to sign in with Google token.' },
      };
    }
  };

  const signInWithGoogleNative = async (): Promise<SignInResult> => {
    try {
      const webClientId = process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID;
      const iosClientId = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;

      if (!webClientId) {
        throw new Error('Missing EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID');
      }
      console.log('[Auth] Google native sign-in initiated');
      const _mask = (v?: string) => (v ? v.slice(0, 6) + '...' + v.slice(-6) : 'undefined');
      console.log('[Auth] Using client IDs -> web:', _mask(webClientId), 'ios:', _mask(iosClientId));
      configureGoogle(webClientId, iosClientId);

      if (Platform.OS === 'android') {
        console.log('[Auth] Checking Google Play Services');
        await GoogleSignin.hasPlayServices({ showPlayServicesUpdateDialog: true });
        console.log('[Auth] Google Play Services available');
      }

      console.log('[Auth] Triggering Google account selection');
      const userInfo: any = await GoogleSignin.signIn();
      console.log('[Auth] Google sign-in returned user info');
      const idToken = userInfo?.data?.idToken ?? userInfo?.idToken;
      if (!idToken) throw new Error('No ID token present from Google');

      const result = await signInWithGoogleIdToken(idToken);
      if (!result.success) throw new Error(result.error?.message);

      return { success: true };
    } catch (error: any) {
      // Map common Google Sign-In errors to friendly messages
      let message = 'Failed to sign in with Google.';
      if (error?.code === statusCodes.SIGN_IN_CANCELLED) {
        message = 'Sign in cancelled';
      } else if (error?.code === statusCodes.IN_PROGRESS) {
        message = 'Sign in already in progress';
      } else if (error?.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        message = 'Google Play Services not available or outdated';
      } else if (error?.message) {
        message = error.message;
      }
      console.error('[Auth] Google native sign-in error:', error);
      return { success: false, error: { message } };
    }
  };

  const verifyOtp = async (email: string, token: string): Promise<VerifyOtpResult> => {
    try {
      const { error } = await supabase.auth.verifyOtp({
        email,
        token,
        type: 'signup',
      });

      if (error) throw error;

      return { success: true };
    } catch (error: any) {
      console.error('OTP verification error:', error);
      return {
        success: false,
        error: {
          message: error.message || 'Invalid verification code. Please try again.',
        },
      };
    }
  };

  const signIn = async (
    email: string,
    password: string
  ): Promise<SignInResult> => {
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      return { success: true };
    } catch (error: any) {
      console.error('Sign in error:', error);
      return {
        success: false,
        error: {
          message: error.message || 'Failed to sign in. Please try again.',
        },
      };
    }
  };

  const signOut = async () => {
    try {
      // Cleanup push tokens before signing out
      if (user?.id) {
        try {
          await pushTokenService.cleanupTokensForUser(user.id);
        } catch (tokenError) {
          console.error('Error cleaning up push tokens during signout:', tokenError);
          // Don't fail the entire signout for push token cleanup issues
        }
      }

      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      return { success: true };
    } catch (error) {
      console.error('Sign out error:', error);
      return { success: false };
    }
  };

  const resetPassword = async (email: string): Promise<ResetPasswordResult> => {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email);
      if (error) throw error;
      return { success: true };
    } catch (error: any) {
      console.error('Reset password error:', error);
      return {
        success: false,
        error: {
          message: error.message || 'Failed to reset password. Please try again.',
        },
      };
    }
  };

  const upgradeToProvider = async (providerData: {
    businessName: string;
    businessType: string;
    description: string;
    phoneNumber: string;
    address: string;
    city: string;
    selectedPlan: string;
  }): Promise<UpgradeToProviderResult> => {
    try {
      if (!user?.id) {
        throw new Error('User not authenticated');
      }

      // Update user role
      const { error: userError } = await supabase
        .from('users')
        .update({ role: 'provider' })
        .eq('id', user.id);

      if (userError) throw userError;

      // Upsert provider profile (unique on user_id)
      const { error: profileError } = await supabase
        .from('provider_profiles')
        .upsert({
          user_id: user.id,
          business_name: providerData.businessName,
          business_type: providerData.businessType,
          description: providerData.description,
          phone_number: providerData.phoneNumber,
          address: providerData.address,
          city: providerData.city,
          verification_status: 'pending',
        }, { onConflict: 'user_id' });

      if (profileError) throw profileError;

      // Create or update subscription record (one per provider)
      const { data: existingSubscription } = await supabase
        .from('subscriptions')
        .select('*')
        .eq('provider_id', user.id)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      const nextPeriodEnd = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

      let subscriptionError: any = null;
      if (existingSubscription) {
        const { error } = await supabase
          .from('subscriptions')
          .update({
            tier: providerData.selectedPlan,
            status: 'active',
            current_period_start: new Date(),
            current_period_end: nextPeriodEnd,
          })
          .eq('id', existingSubscription.id);
        subscriptionError = error;
      } else {
        const { error } = await supabase
          .from('subscriptions')
          .insert({
            provider_id: user.id,
            tier: providerData.selectedPlan,
            status: 'active',
            current_period_start: new Date(),
            current_period_end: nextPeriodEnd,
          });
        subscriptionError = error;
      }

      if (subscriptionError) throw subscriptionError;

      // Refresh user data
      await fetchUser(user.id);

      return { success: true };
    } catch (error: any) {
      console.error('Provider upgrade error:', error);
      return {
        success: false,
        error: {
          message: error.message || 'Failed to upgrade to provider. Please try again.',
        },
      };
    }
  };

  useEffect(() => {
    if (loading) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!user && !inAuthGroup) {
      router.replace('/welcome');
    } else if (user && inAuthGroup) {
      router.replace('/');
    }
  }, [user, loading, segments]);

  return {
    user,
    loading,
    signUp,
    signIn,
    signOut,
    signInWithGoogle,
    signInWithGoogleIdToken,
    signInWithGoogleNative,
    verifyOtp,
    userRole: user?.role,
    resetPassword,
    upgradeToProvider,
    isProvider: user?.role === 'provider',
  };
}
