import { useState, useEffect } from 'react';
import { User } from '@/src/models/User';
import { AuthService } from '@/src/services/authService';
import { UserService } from '@/src/services/userService';

export const useUser = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      setLoading(true);
      const currentUser = await AuthService.getCurrentUser();
      
      if (currentUser) {
        const svc = new UserService();
        const profileRes = await svc.getUserProfile(currentUser.id);
        if (profileRes.success && profileRes.data) {
          setUser(profileRes.data);
        } else {
          const msg = typeof profileRes.error === 'string' ? profileRes.error : profileRes.error?.message || 'Failed to load user';
          setError(msg);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load user');
    } finally {
      setLoading(false);
    }
  };

  const updateUser = async (updates: Partial<User>) => {
    if (!user) return;
    
    try {
      const svc = new UserService();
      const updated = await svc.updateUser(user.id, updates as any);
      if (updated.success && updated.data) {
        setUser(updated.data);
      } else {
        const msg = typeof updated.error === 'string' ? updated.error : updated.error?.message || 'Failed to update user';
        setError(msg);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update user');
    }
  };

  return {
    user,
    loading,
    error,
    updateUser,
    refreshUser: loadUser,
  };
};
