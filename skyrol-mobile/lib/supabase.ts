import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import Constants from 'expo-constants';

const extra = Constants.expoConfig?.extra ?? {};

const supabaseUrl =
  (extra.supabaseUrl as string | undefined) ??
  process.env.EXPO_PUBLIC_SUPABASE_URL ??
  '';

const supabaseAnonKey =
  (extra.supabaseAnonKey as string | undefined) ??
  process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ??
  '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key',
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  },
);

export type Booking = {
  id: string;
  user_id: string;
  items: BookingItem[];
  total: number;
  group_size: number;
  arrival_date: string | null;
  departure_date: string | null;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  contact_name: string;
  contact_email: string;
  contact_phone: string;
  created_at: string;
};

export type BookingItem = {
  label: string;
  detail?: string | null;
  note?: string | null;
  price: number | null;
  isPackItem?: boolean;
  isApprox?: boolean;
};

export type Profile = {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  language: 'en' | 'fr' | null;
  currency: 'EUR' | 'USD' | 'GBP' | null;
  dark_mode: boolean | null;
  notifications: boolean | null;
  updated_at: string;
};
