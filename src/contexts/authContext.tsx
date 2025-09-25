// /contexts/authContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../services/supabase'; // Assuming Supabase is used
import * as WebBrowser from "expo-web-browser";
import * as Google from "expo-auth-session/providers/google";

WebBrowser.maybeCompleteAuthSession();

const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<any>(null);

  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId: "546171944810-bp1grk1ga7imv8pluafja568jlqbkq8h.apps.googleusercontent.com",
    // If you plan to run on iOS or Expo Go, add these too:
    // iosClientId: "YOUR_IOS_CLIENT_ID.apps.googleusercontent.com",
    // webClientId: "YOUR_WEB_CLIENT_ID.apps.googleusercontent.com",
  });

  useEffect(() => {
    if (response?.type === "success") {
      const { authentication } = response;
      if (authentication?.accessToken) {
        fetchUserInfo(authentication.accessToken);
      }
    }
  }, [response]);

  const fetchUserInfo = async (token: string) => {
    try {
      const res = await fetch("https://www.googleapis.com/userinfo/v2/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const userInfo = await res.json();
      setUser(userInfo);
      // Optionally, sign in or sync with Supabase here using the token or userInfo
      // For example:
      // await supabase.auth.signInWithOAuth({ provider: 'google' });
    } catch (err) {
      console.error("Failed to fetch user info", err);
    }
  };

  return <AuthContext.Provider value={{ user, promptAsync }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
