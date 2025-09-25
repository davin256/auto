import { createClient } from '@supabase/supabase-js';
import { ChunkedSecureStore } from '@utils/ChunkedSecureStore'; // adjust path as needed

const supabaseUrl     = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: ChunkedSecureStore as any,   // 👈 just swap the adapter
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
});
