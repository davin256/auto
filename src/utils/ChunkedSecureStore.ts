import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const CHUNK = 1900;                 // keep well under 2048-byte limit
const SPLIT = '__chunk__';          // delimiter for slice keys

// Web-compatible storage fallback
const webStorage = {
  getItem: (key: string) => {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage.getItem(key);
    }
    return null;
  },
  setItem: (key: string, value: string) => {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, value);
    }
  },
  removeItem: (key: string) => {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  }
};

export const ChunkedSecureStore = {
  /* ───────────── getItem ───────────── */
  async getItem(key: string): Promise<string | null> {
    if (Platform.OS === 'web') {
      const meta = webStorage.getItem(key);
      if (!meta) return null;

      const { count } = JSON.parse(meta) as { count: number };
      const slices: string[] = [];

      for (let i = 0; i < count; i++) {
        slices.push(webStorage.getItem(`${key}${SPLIT}${i}`) ?? '');
      }
      return slices.join('');
    }

    const meta = await SecureStore.getItemAsync(key);        // meta holds slice count
    if (!meta) return null;

    const { count } = JSON.parse(meta) as { count: number };
    const slices: string[] = [];

    for (let i = 0; i < count; i++) {
      slices.push((await SecureStore.getItemAsync(`${key}${SPLIT}${i}`)) ?? '');
    }
    return slices.join('');
  },

  /* ───────────── setItem ───────────── */
  async setItem(key: string, value: string): Promise<void> {
    if (Platform.OS === 'web') {
      // Delete any old chunks first (if they exist)
      const oldMeta = webStorage.getItem(key);
      if (oldMeta) {
        const { count } = JSON.parse(oldMeta) as { count: number };
        for (let i = 0; i < count; i++) {
          webStorage.removeItem(`${key}${SPLIT}${i}`);
        }
      }

      // Split new value
      const chunks = value.match(new RegExp(`.{1,${CHUNK}}`, 'gs')) ?? [];
      webStorage.setItem(key, JSON.stringify({ count: chunks.length }));
      chunks.forEach((chunk, idx) => {
        webStorage.setItem(`${key}${SPLIT}${idx}`, chunk);
      });
      return;
    }

    // Delete any old chunks first (if they exist)
    const oldMeta = await SecureStore.getItemAsync(key);
    if (oldMeta) {
      const { count } = JSON.parse(oldMeta) as { count: number };
      for (let i = 0; i < count; i++) {
        await SecureStore.deleteItemAsync(`${key}${SPLIT}${i}`);
      }
    }

    // Split new value
    const chunks = value.match(new RegExp(`.{1,${CHUNK}}`, 'gs')) ?? [];
    await SecureStore.setItemAsync(key, JSON.stringify({ count: chunks.length }));
    await Promise.all(
      chunks.map((chunk, idx) =>
        SecureStore.setItemAsync(`${key}${SPLIT}${idx}`, chunk)
      )
    );
  },

  /* ───────────── removeItem ───────────── */
  async removeItem(key: string): Promise<void> {
    if (Platform.OS === 'web') {
      const meta = webStorage.getItem(key);
      if (meta) {
        const { count } = JSON.parse(meta) as { count: number };
        for (let i = 0; i < count; i++) {
          webStorage.removeItem(`${key}${SPLIT}${i}`);
        }
        webStorage.removeItem(key); // remove meta entry
      }
      return;
    }

    const meta = await SecureStore.getItemAsync(key);
    if (meta) {
      const { count } = JSON.parse(meta) as { count: number };
      for (let i = 0; i < count; i++) {
        await SecureStore.deleteItemAsync(`${key}${SPLIT}${i}`);
      }
      await SecureStore.deleteItemAsync(key); // remove meta entry
    }
  },
};
