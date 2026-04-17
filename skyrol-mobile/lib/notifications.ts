import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';
import { useProfileStore } from '@/store/profileStore';

type Lang = 'en' | 'fr';

const STATUS_COPY: Record<'confirmed' | 'cancelled' | 'completed', Record<Lang, { title: string; body: string }>> = {
  confirmed: {
    en: { title: 'Booking confirmed', body: 'Your booking is confirmed. Check the details in the app.' },
    fr: { title: 'Réservation confirmée', body: "Votre réservation est confirmée. Détails dans l'app." },
  },
  cancelled: {
    en: { title: 'Booking cancelled', body: 'Your booking has been cancelled.' },
    fr: { title: 'Réservation annulée', body: 'Votre réservation a été annulée.' },
  },
  completed: {
    en: { title: 'Trip completed', body: 'We hope you enjoyed Bali with Skyrol ✦' },
    fr: { title: 'Voyage terminé', body: 'Nous espérons que Bali avec Skyrol vous a plu ✦' },
  },
};

let handlerSet = false;
let permissionChecked = false;
let permissionGranted = false;

function ensureHandler() {
  if (handlerSet) return;
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
  handlerSet = true;
}

export async function ensureNotificationPermission(): Promise<boolean> {
  if (Platform.OS === 'web') return false;
  if (permissionChecked) return permissionGranted;
  ensureHandler();
  const existing = await Notifications.getPermissionsAsync();
  if (existing.status === 'granted') {
    permissionGranted = true;
  } else if (existing.canAskAgain) {
    const req = await Notifications.requestPermissionsAsync();
    permissionGranted = req.status === 'granted';
  } else {
    permissionGranted = false;
  }
  permissionChecked = true;
  return permissionGranted;
}

export async function notifyBookingStatusChange(
  status: 'confirmed' | 'cancelled' | 'completed',
): Promise<void> {
  if (Platform.OS === 'web') return;
  const ok = await ensureNotificationPermission();
  if (!ok) return;
  const enabled = useProfileStore.getState().notifications;
  if (!enabled) return;
  const lang = useProfileStore.getState().language;
  const copy = STATUS_COPY[status][lang];
  await Notifications.scheduleNotificationAsync({
    content: { title: copy.title, body: copy.body, sound: 'default' },
    trigger: null,
  });
}
