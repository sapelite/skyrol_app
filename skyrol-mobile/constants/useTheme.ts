import { useProfileStore } from '@/store/profileStore';
import { Colors } from './theme';

const light = {
  bg: '#FFFFFF',
  card: '#FFFFFF',
  cardBorder: Colors.dark[50],
  text: Colors.dark[800],
  textSecondary: Colors.dark[500],
  textMuted: Colors.dark[300],
  textInverse: Colors.white,
  separator: Colors.dark[50],
  iconBg: Colors.sand[50],
  inputBg: Colors.dark[50],
  overlay: 'rgba(0,0,0,0.5)',
  tabBar: 'rgba(20, 20, 30, 0.82)',
  shadow: '#000',
  statusBar: 'dark' as const,
};

const dark = {
  bg: '#0D0D14',
  card: '#1A1A28',
  cardBorder: '#2A2A3A',
  text: '#F0F0F5',
  textSecondary: '#9E9EB0',
  textMuted: '#6B6B80',
  textInverse: '#0D0D14',
  separator: '#2A2A3A',
  iconBg: '#1F1F30',
  inputBg: '#1F1F30',
  overlay: 'rgba(0,0,0,0.7)',
  tabBar: 'rgba(10, 10, 18, 0.9)',
  shadow: '#000',
  statusBar: 'light' as const,
};

export type ThemeColors = typeof light;

export function useTheme() {
  const darkMode = useProfileStore((s) => s.darkMode);
  return darkMode ? dark : light;
}

export function useIsDark() {
  return useProfileStore((s) => s.darkMode);
}
