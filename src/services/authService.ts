import { supabase } from './supabase';
import { pushTokenService } from './pushTokenService';
import { User } from '@/src/models/User';

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface SignUpData extends AuthCredentials {
  name?: string;
  phone?: string;
  role: 'client' | 'provider';
}

export class AuthService {
  static async signIn({ email, password }: AuthCredentials) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    // Attach push token after successful login
    if (data?.user?.id) {
      try {
        await pushTokenService.attachTokenToUser(data.user.id);
      } catch (tokenError) {
        console.error('Error managing push token during sign in:', tokenError);
        // Don't fail the entire login for push token issues
      }
    }

    return data;
  }

  static async signUp({ email, password, name, phone, role }: SignUpData) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          phone,
          role,
        },
      },
    });
    
    if (error) throw error;
    return data;
  }

  static async signOut() {
    // Get current user before signing out to cleanup tokens
    const { data: { user } } = await supabase.auth.getUser();

    if (user?.id) {
      try {
        await pushTokenService.cleanupTokensForUser(user.id);
      } catch (tokenError) {
        console.error('Error cleaning up push tokens during sign out:', tokenError);
        // Don't fail the entire signout for push token cleanup issues
      }
    }

    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }

  static async resetPassword(email: string) {
    const { error } = await supabase.auth.resetPasswordForEmail(email);
    if (error) throw error;
  }

  static async updateProfile(updates: Partial<User>) {
    const { error } = await supabase.auth.updateUser({
      data: updates,
    });
    
    if (error) throw error;
  }

  static async getCurrentUser() {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  }
}
