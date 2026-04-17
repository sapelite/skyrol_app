import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ProfileState {
  name: string;
  email: string;
  phone: string;
  currency: 'EUR' | 'USD' | 'GBP';
  language: 'en' | 'fr';
  notifications: boolean;
  darkMode: boolean;

  setName: (name: string) => void;
  setEmail: (email: string) => void;
  setPhone: (phone: string) => void;
  setCurrency: (currency: ProfileState['currency']) => void;
  setLanguage: (language: ProfileState['language']) => void;
  setNotifications: (enabled: boolean) => void;
  setDarkMode: (enabled: boolean) => void;
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      name: '',
      email: '',
      phone: '',
      currency: 'EUR',
      language: 'en',
      notifications: true,
      darkMode: false,

      setName: (name) => set({ name }),
      setEmail: (email) => set({ email }),
      setPhone: (phone) => set({ phone }),
      setCurrency: (currency) => set({ currency }),
      setLanguage: (language) => set({ language }),
      setNotifications: (notifications) => set({ notifications }),
      setDarkMode: (darkMode) => set({ darkMode }),
    }),
    {
      name: 'skyrol-profile',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
