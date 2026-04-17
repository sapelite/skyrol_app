import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

interface ProfileState {
  name: string;
  email: string;
  phone: string;
  currency: 'EUR' | 'USD' | 'GBP';
  language: 'en' | 'fr';
  notifications: boolean;
  darkMode: boolean;
  hydrated: boolean;

  setName: (name: string) => void;
  setEmail: (email: string) => void;
  setPhone: (phone: string) => void;
  setCurrency: (currency: ProfileState['currency']) => void;
  setLanguage: (language: ProfileState['language']) => void;
  setNotifications: (enabled: boolean) => void;
  setDarkMode: (enabled: boolean) => void;

  hydrateFromSupabase: (userId: string, fallbackEmail?: string | null) => Promise<void>;
  clearOnSignOut: () => void;
}

type RemoteColumn = 'name' | 'email' | 'phone' | 'currency' | 'language' | 'dark_mode' | 'notifications';

async function pushRemote(userId: string | null, patch: Partial<Record<RemoteColumn, unknown>>) {
  if (!userId || !isSupabaseConfigured) return;
  try {
    await supabase
      .from('profiles')
      .update({ ...patch, updated_at: new Date().toISOString() })
      .eq('id', userId);
  } catch {
    // Fire-and-forget; local state already updated.
  }
}

let currentUserId: string | null = null;

export const useProfileStore = create<ProfileState>()(
  persist(
    (set, get) => ({
      name: '',
      email: '',
      phone: '',
      currency: 'EUR',
      language: 'en',
      notifications: true,
      darkMode: false,
      hydrated: false,

      setName: (name) => {
        set({ name });
        pushRemote(currentUserId, { name });
      },
      setEmail: (email) => {
        set({ email });
        pushRemote(currentUserId, { email });
      },
      setPhone: (phone) => {
        set({ phone });
        pushRemote(currentUserId, { phone });
      },
      setCurrency: (currency) => {
        set({ currency });
        pushRemote(currentUserId, { currency });
      },
      setLanguage: (language) => {
        set({ language });
        pushRemote(currentUserId, { language });
      },
      setNotifications: (notifications) => {
        set({ notifications });
        pushRemote(currentUserId, { notifications });
      },
      setDarkMode: (darkMode) => {
        set({ darkMode });
        pushRemote(currentUserId, { dark_mode: darkMode });
      },

      hydrateFromSupabase: async (userId, fallbackEmail) => {
        currentUserId = userId;
        if (!isSupabaseConfigured) {
          set({ hydrated: true });
          return;
        }
        try {
          const { data } = await supabase
            .from('profiles')
            .select('name, email, phone, currency, language, dark_mode, notifications')
            .eq('id', userId)
            .maybeSingle();

          if (data) {
            const local = get();
            set({
              name: data.name ?? local.name,
              email: data.email ?? fallbackEmail ?? local.email,
              phone: data.phone ?? local.phone,
              currency: (data.currency as ProfileState['currency']) ?? local.currency,
              language: (data.language as ProfileState['language']) ?? local.language,
              notifications: data.notifications ?? local.notifications,
              darkMode: data.dark_mode ?? local.darkMode,
              hydrated: true,
            });
          } else if (fallbackEmail) {
            set({ email: fallbackEmail, hydrated: true });
          } else {
            set({ hydrated: true });
          }
        } catch {
          set({ hydrated: true });
        }
      },

      clearOnSignOut: () => {
        currentUserId = null;
        set({
          name: '',
          email: '',
          phone: '',
          currency: 'EUR',
          language: 'en',
          notifications: true,
          darkMode: false,
          hydrated: false,
        });
      },
    }),
    {
      name: 'skyrol-profile',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({
        name: state.name,
        email: state.email,
        phone: state.phone,
        currency: state.currency,
        language: state.language,
        notifications: state.notifications,
        darkMode: state.darkMode,
      }),
    },
  ),
);
