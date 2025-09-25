// /contexts/authContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '@/src/services/supabase'; // Using services supabase

const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const user = await supabase.auth.getUser();
      setUser(user);
    };
    fetchUser();
  }, []);

  return <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
