import { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Linking,
  Pressable,
  Switch,
  TextInput,
  Platform,
  Alert,
} from 'react-native';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { Image } from 'expo-image';
import { useRouter, useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { SkyrolBrand } from '@/components/SkyrolBrand';
import { SkyrolLogo } from '@/components/SkyrolLogo';
import { BrandDivider } from '@/components/BrandDivider';
import { CartHeaderButton } from '@/components/CartHeaderButton';
import { BookingSkeleton } from '@/components/BookingSkeleton';
import { useProfileStore } from '@/store/profileStore';
import { useAuth, signOut } from '@/constants/useAuth';
import { supabase, isSupabaseConfigured, type Booking } from '@/lib/supabase';
import { notifyBookingStatusChange, ensureNotificationPermission } from '@/lib/notifications';
import { useTheme } from '@/constants/useTheme';
import { useTranslation } from '@/constants/i18n';
import { Colors } from '@/constants/theme';
import { Fonts } from '@/constants/fonts';

const CURRENCIES = ['EUR', 'USD', 'GBP'] as const;
const CURRENCY_SYMBOLS: Record<string, string> = { EUR: '€', USD: '$', GBP: '£' };

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { t } = useTranslation();
  const { user } = useAuth();
  const [editingProfile, setEditingProfile] = useState(false);

  const {
    name, email, phone, currency, language, notifications, darkMode,
    setName, setEmail, setPhone, setCurrency, setLanguage, setNotifications, setDarkMode,
  } = useProfileStore();

  const [editName, setEditName] = useState(name);
  const [editEmail, setEditEmail] = useState(email);
  const [editPhone, setEditPhone] = useState(phone);

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [bookingsLoading, setBookingsLoading] = useState(false);

  const loadBookings = useCallback(async () => {
    if (!isSupabaseConfigured || !user) {
      setBookings([]);
      return;
    }
    setBookingsLoading(true);
    try {
      const { data } = await supabase
        .from('bookings')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(20);
      if (data) setBookings(data as Booking[]);
    } finally {
      setBookingsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  useFocusEffect(
    useCallback(() => {
      loadBookings();
    }, [loadBookings]),
  );

  useEffect(() => {
    if (!isSupabaseConfigured || !user) return;
    const channel = supabase
      .channel(`bookings-user-${user.id}`)
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'bookings', filter: `user_id=eq.${user.id}` },
        (payload) => {
          const updated = payload.new as Booking;
          const previous = payload.old as Partial<Booking>;
          setBookings((prev) => prev.map((b) => (b.id === updated.id ? updated : b)));
          if (previous?.status && previous.status !== updated.status) {
            if (['confirmed', 'cancelled', 'completed'].includes(updated.status)) {
              notifyBookingStatusChange(updated.status as 'confirmed' | 'cancelled' | 'completed');
            }
          }
        },
      )
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'bookings', filter: `user_id=eq.${user.id}` },
        (payload) => {
          const inserted = payload.new as Booking;
          setBookings((prev) => (prev.some((b) => b.id === inserted.id) ? prev : [inserted, ...prev]));
        },
      )
      .subscribe();
    return () => {
      supabase.removeChannel(channel);
    };
  }, [user]);

  const handleSignOut = () => {
    Alert.alert(t('signOut'), t('signOutConfirm'), [
      { text: t('cancel'), style: 'cancel' },
      {
        text: t('signOut'),
        style: 'destructive',
        onPress: async () => {
          try {
            await signOut();
          } catch (e: any) {
            Alert.alert('Error', e?.message || 'Could not sign out');
          }
        },
      },
    ]);
  };

  const hasProfile = name.trim().length > 0;

  const openEdit = () => {
    setEditName(name);
    setEditEmail(email);
    setEditPhone(phone);
    setEditingProfile(true);
  };

  const saveProfile = () => {
    if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setName(editName.trim());
    setEmail(editEmail.trim());
    setPhone(editPhone.trim());
    setEditingProfile(false);
  };

  const cycleCurrency = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const idx = CURRENCIES.indexOf(currency);
    setCurrency(CURRENCIES[(idx + 1) % CURRENCIES.length]);
  };

  const toggleLang = () => {
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setLanguage(language === 'en' ? 'fr' : 'en');
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg, paddingTop: insets.top }]}>
      <View style={styles.header}>
        <SkyrolBrand size="md" />
        <CartHeaderButton />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        {/* Sign-in CTA for anonymous users */}
        {!user && (
          <Animated.View entering={FadeIn.duration(400)}>
            <Pressable
              onPress={() => router.push('/login' as any)}
              style={({ pressed }) => [
                styles.signInCta,
                { backgroundColor: theme.card, shadowColor: theme.shadow },
                pressed && { opacity: 0.9 },
              ]}>
              <View style={[styles.signInIconWrap, { backgroundColor: Colors.coral[50] }]}>
                <Ionicons name="log-in-outline" size={20} color={Colors.coral[500]} />
              </View>
              <View style={styles.signInText}>
                <Text style={[styles.signInTitle, { color: theme.text }]}>{t('signInToTrack')}</Text>
                <Text style={[styles.signInSub, { color: theme.textMuted }]}>{t('signInOptional')}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
            </Pressable>
          </Animated.View>
        )}

        {/* Profile card */}
        <Animated.View entering={FadeIn.duration(400)}>
          <Pressable onPress={openEdit} style={[styles.profileCard, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
            <View style={[styles.avatarCircle, { backgroundColor: theme.iconBg }]}>
              {hasProfile ? (
                <Text style={styles.avatarLetter}>{name[0].toUpperCase()}</Text>
              ) : (
                <Ionicons name="person" size={24} color={theme.textMuted} />
              )}
            </View>
            <View style={styles.profileInfo}>
              <Text style={[styles.profileName, { color: theme.text }]}>{hasProfile ? name : t('setUpProfile')}</Text>
              <Text style={[styles.profileSub, { color: theme.textMuted }]} numberOfLines={1}>
                {hasProfile ? email || t('tapToEdit') : t('profileSubEmpty')}
              </Text>
            </View>
            <View style={[styles.editBadge, { backgroundColor: theme.iconBg }]}>
              <Ionicons name={hasProfile ? 'pencil' : 'add'} size={14} color={theme.textSecondary} />
            </View>
          </Pressable>
        </Animated.View>

        {/* Edit profile inline */}
        {editingProfile && (
          <Animated.View entering={FadeInDown.duration(250)} style={[styles.editCard, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
            <Text style={[styles.editTitle, { color: theme.text }]}>{t('yourDetails')}</Text>
            <Text style={[styles.editSub, { color: theme.textMuted }]}>{t('savedLocally')}</Text>

            <View style={[styles.editField, { borderBottomColor: theme.separator }]}>
              <Ionicons name="person-outline" size={16} color={theme.textMuted} />
              <TextInput
                style={[styles.editInput, { color: theme.text }]}
                value={editName}
                onChangeText={setEditName}
                placeholder={t('fullName')}
                placeholderTextColor={theme.textMuted}
                autoCapitalize="words"
              />
            </View>
            <View style={[styles.editField, { borderBottomColor: theme.separator }]}>
              <Ionicons name="mail-outline" size={16} color={theme.textMuted} />
              <TextInput
                style={[styles.editInput, { color: theme.text }]}
                value={editEmail}
                onChangeText={setEditEmail}
                placeholder={t('email')}
                placeholderTextColor={theme.textMuted}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
            <View style={[styles.editField, { borderBottomColor: theme.separator }]}>
              <Ionicons name="call-outline" size={16} color={theme.textMuted} />
              <TextInput
                style={[styles.editInput, { color: theme.text }]}
                value={editPhone}
                onChangeText={setEditPhone}
                placeholder={t('phone')}
                placeholderTextColor={theme.textMuted}
                keyboardType="phone-pad"
              />
            </View>

            <View style={styles.editButtons}>
              <Pressable onPress={() => setEditingProfile(false)} style={[styles.editCancel, { backgroundColor: theme.iconBg }]}>
                <Text style={[styles.editCancelText, { color: theme.textSecondary }]}>{t('cancel')}</Text>
              </Pressable>
              <Pressable onPress={saveProfile} style={styles.editSave}>
                <Text style={styles.editSaveText}>{t('save')}</Text>
              </Pressable>
            </View>
          </Animated.View>
        )}

        {/* Photo banner */}
        <Animated.View entering={FadeIn.duration(600)} style={[styles.photoBanner, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
          <Image
            source={require('@/assets/images/fisherman.jpg')}
            style={styles.photoImage}
            contentFit="cover"
            transition={300}
          />
          <Text style={[styles.photoCaption, { color: theme.textSecondary }]}>{t('nextAdventure')}</Text>
        </Animated.View>

        {/* Bookings */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>{t('yourBookings')}</Text>
        {bookingsLoading && bookings.length === 0 ? (
          <Animated.View entering={FadeIn.duration(200)} style={{ marginBottom: 20, gap: 10 }}>
            <BookingSkeleton />
            <BookingSkeleton />
          </Animated.View>
        ) : bookings.length === 0 ? (
          <Animated.View entering={FadeInDown.delay(100).duration(300)} style={[styles.emptyCard, { borderColor: theme.separator }]}>
            <SkyrolLogo size={24} />
            <Text style={[styles.emptyTitle, { color: theme.textSecondary }]}>{t('noBookings')}</Text>
            <Text style={[styles.emptySub, { color: theme.textMuted }]}>{t('noBookingsSub')}</Text>
          </Animated.View>
        ) : (
          <Animated.View entering={FadeInDown.delay(100).duration(300)} style={{ marginBottom: 20, gap: 10 }}>
            {bookings.map((b) => {
              const date = new Date(b.created_at);
              const dateLabel = `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1).toString().padStart(2, '0')}/${date.getFullYear()}`;
              const statusColor = b.status === 'confirmed' ? '#10B981'
                : b.status === 'cancelled' ? Colors.coral[500]
                : b.status === 'completed' ? theme.textMuted
                : '#D97706';
              return (
                <Pressable
                  key={b.id}
                  onPress={() => router.push(`/booking/${b.id}` as any)}
                  style={({ pressed }) => [
                    styles.bookingCard,
                    { backgroundColor: theme.card, shadowColor: theme.shadow },
                    pressed && { opacity: 0.85 },
                  ]}>
                  <View style={styles.bookingHeader}>
                    <Text style={[styles.bookingDate, { color: theme.textMuted }]}>{t('bookingOn')} {dateLabel}</Text>
                    <View style={[styles.bookingStatus, { backgroundColor: statusColor + '22' }]}>
                      <Text style={[styles.bookingStatusText, { color: statusColor }]}>{t(b.status)}</Text>
                    </View>
                  </View>
                  <View style={styles.bookingBody}>
                    <Text style={[styles.bookingCount, { color: theme.text }]}>
                      {b.items.length} {b.items.length === 1 ? t('service') : t('services').toLowerCase()}
                    </Text>
                    {b.arrival_date && b.departure_date && (
                      <Text style={[styles.bookingDates, { color: theme.textMuted }]}>
                        {b.arrival_date} → {b.departure_date}
                      </Text>
                    )}
                    <View style={styles.bookingFooter}>
                      <Text style={[styles.bookingTotal, { color: theme.text }]}>{b.total}€</Text>
                      <Ionicons name="chevron-forward" size={18} color={theme.textMuted} />
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </Animated.View>
        )}

        <BrandDivider />

        {/* Settings */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>{t('settings')}</Text>
        <Animated.View entering={FadeInDown.delay(150).duration(300)} style={[styles.settingsCard, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
          {/* Dark mode */}
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIcon, { backgroundColor: '#1F1F30' }]}>
                <Ionicons name="moon-outline" size={16} color="#A78BFA" />
              </View>
              <Text style={[styles.settingLabel, { color: theme.text }]}>{t('darkMode')}</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={(v) => {
                if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setDarkMode(v);
              }}
              trackColor={{ false: Colors.dark[100], true: '#7C3AED' }}
              thumbColor={darkMode ? '#A78BFA' : Colors.dark[200]}
            />
          </View>

          <View style={[styles.settingSep, { backgroundColor: theme.separator }]} />

          {/* Notifications */}
          <View style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIcon, { backgroundColor: Colors.coral[50] }]}>
                <Ionicons name="notifications-outline" size={16} color={Colors.coral[500]} />
              </View>
              <Text style={[styles.settingLabel, { color: theme.text }]}>{t('notifications')}</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={async (v) => {
                if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                if (v) {
                  const granted = await ensureNotificationPermission();
                  if (!granted) {
                    Alert.alert(
                      t('notifications'),
                      t('notificationsPermissionDenied'),
                    );
                    return;
                  }
                }
                setNotifications(v);
              }}
              trackColor={{ false: Colors.dark[100], true: Colors.coral[200] }}
              thumbColor={notifications ? Colors.coral[500] : Colors.dark[200]}
            />
          </View>

          <View style={[styles.settingSep, { backgroundColor: theme.separator }]} />

          {/* Language */}
          <Pressable onPress={toggleLang} style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIcon, { backgroundColor: '#EEF2FF' }]}>
                <Ionicons name="language-outline" size={16} color="#6366F1" />
              </View>
              <Text style={[styles.settingLabel, { color: theme.text }]}>{t('language')}</Text>
            </View>
            <View style={styles.settingValue}>
              <Text style={[styles.settingValueText, { color: theme.textMuted }]}>{language === 'en' ? 'English' : 'Français'}</Text>
              <Ionicons name="chevron-forward" size={16} color={theme.textMuted} />
            </View>
          </Pressable>

          <View style={[styles.settingSep, { backgroundColor: theme.separator }]} />

          {/* Currency */}
          <Pressable onPress={cycleCurrency} style={styles.settingRow}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIcon, { backgroundColor: '#FEF3C7' }]}>
                <Ionicons name="cash-outline" size={16} color="#D97706" />
              </View>
              <Text style={[styles.settingLabel, { color: theme.text }]}>{t('currency')}</Text>
            </View>
            <View style={styles.settingValue}>
              <Text style={[styles.settingValueText, { color: theme.textMuted }]}>{currency} {CURRENCY_SYMBOLS[currency]}</Text>
              <Ionicons name="chevron-forward" size={16} color={theme.textMuted} />
            </View>
          </Pressable>
        </Animated.View>

        {/* Support links */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>{t('support')}</Text>
        <Animated.View entering={FadeInDown.delay(200).duration(300)} style={[styles.settingsCard, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
          {[
            { icon: 'chatbubble-ellipses-outline' as const, label: t('helpFaq'), color: '#10B981', bg: '#ECFDF5', action: () => router.push('/help') },
            { icon: 'document-text-outline' as const, label: t('terms'), color: '#6366F1', bg: '#EEF2FF', action: () => router.push('/terms') },
            { icon: 'lock-closed-outline' as const, label: t('privacy'), color: '#8B5CF6', bg: '#F5F3FF', action: () => router.push('/privacy') },
            { icon: 'star-outline' as const, label: t('rateSkyrol'), color: '#F59E0B', bg: '#FEF3C7', action: () => {} },
            ...(user ? [{ icon: 'log-out-outline' as const, label: t('signOut'), color: Colors.coral[500], bg: Colors.coral[50], action: handleSignOut }] : []),
          ].map((item, i, arr) => (
            <View key={i}>
              <Pressable
                onPress={item.action}
                style={({ pressed }) => [styles.settingRow, pressed && { opacity: 0.6 }]}>
                <View style={styles.settingLeft}>
                  <View style={[styles.settingIcon, { backgroundColor: item.bg }]}>
                    <Ionicons name={item.icon} size={16} color={item.color} />
                  </View>
                  <Text style={[styles.settingLabel, { color: theme.text }]}>{item.label}</Text>
                </View>
                <Ionicons name="chevron-forward" size={16} color={theme.textMuted} />
              </Pressable>
              {i < arr.length - 1 && <View style={[styles.settingSep, { backgroundColor: theme.separator }]} />}
            </View>
          ))}
        </Animated.View>

        <BrandDivider />

        {/* Why Skyrol */}
        <Text style={[styles.sectionTitle, { color: theme.text }]}>{t('whySkyrol')}</Text>
        <Animated.View entering={FadeInDown.delay(250).duration(300)} style={[styles.settingsCard, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
          {[
            { icon: 'shield-checkmark' as const, titleKey: 'secureBooking' as const, subKey: 'secureBookingSub' as const },
            { icon: 'flash' as const, titleKey: 'fastResponse' as const, subKey: 'fastResponseSub' as const },
            { icon: 'heart' as const, titleKey: 'travelers' as const, subKey: 'trustedCommunity' as const },
            { icon: 'globe' as const, titleKey: 'enFrSupport' as const, subKey: 'bilingualTeam' as const },
          ].map((item, i, arr) => (
            <View key={i}>
              <View style={styles.trustRow}>
                <View style={[styles.trustIcon, { backgroundColor: theme.iconBg }]}>
                  <Ionicons name={item.icon} size={16} color={theme.text} />
                </View>
                <View style={styles.trustText}>
                  <Text style={[styles.trustTitle, { color: theme.text }]}>{t(item.titleKey)}</Text>
                  <Text style={[styles.trustSub, { color: theme.textMuted }]}>{t(item.subKey)}</Text>
                </View>
              </View>
              {i < arr.length - 1 && <View style={[styles.settingSep, { backgroundColor: theme.separator }]} />}
            </View>
          ))}
        </Animated.View>

        {/* Stats */}
        <Animated.View entering={FadeInDown.delay(300).duration(300)} style={styles.statsRow}>
          {[
            { v: '500+', l: t('travelers') },
            { v: '4.9', l: t('rating') },
            { v: '<2h', l: t('response') },
          ].map((s, i) => (
            <View key={i} style={[styles.statCard, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
              <Text style={[styles.statValue, { color: Colors.coral[500] }]}>{s.v}</Text>
              <Text style={[styles.statLabel, { color: theme.textMuted }]}>{s.l}</Text>
            </View>
          ))}
        </Animated.View>

        {/* Contact */}
        <Animated.View entering={FadeInDown.delay(350).duration(300)}>
          <Pressable
            onPress={() => Linking.openURL('https://wa.me/33600000000')}
            style={({ pressed }) => [styles.contactBtn, pressed && { opacity: 0.85 }]}>
            <Ionicons name="logo-whatsapp" size={20} color={Colors.white} />
            <Text style={styles.contactText}>{t('contactWhatsApp')}</Text>
          </Pressable>
        </Animated.View>

        {/* Footer */}
        <View style={styles.footer}>
          <SkyrolLogo size={18} />
          <Text style={[styles.footerText, { color: theme.textMuted }]}>{t('tagline')}</Text>
          <Text style={[styles.footerCopy, { color: theme.textMuted }]}>© 2025 Skyrol</Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 24 },

  signInCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderRadius: 14,
    padding: 14,
    marginTop: 8,
    marginBottom: 12,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  signInIconWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  signInText: { flex: 1 },
  signInTitle: { fontSize: 14, fontFamily: Fonts.heading.semiBold },
  signInSub: { fontSize: 12, fontFamily: Fonts.body.regular, marginTop: 2 },

  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 16,
    padding: 16,
    marginTop: 8,
    marginBottom: 20,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  avatarCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarLetter: {
    fontSize: 22,
    fontFamily: Fonts.heading.bold,
    color: Colors.coral[500],
  },
  profileInfo: { flex: 1, marginLeft: 14, marginRight: 8 },
  profileName: { fontSize: 17, fontFamily: Fonts.heading.semiBold },
  profileSub: { fontSize: 13, fontFamily: Fonts.body.regular, marginTop: 2 },
  editBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },

  editCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  editTitle: { fontSize: 17, fontFamily: Fonts.heading.semiBold, marginBottom: 2 },
  editSub: { fontSize: 13, fontFamily: Fonts.body.regular, marginBottom: 18 },
  editField: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderBottomWidth: 1,
    paddingVertical: 14,
  },
  editInput: { flex: 1, fontSize: 16, fontFamily: Fonts.body.medium, padding: 0 },
  editButtons: { flexDirection: 'row', gap: 10, marginTop: 20 },
  editCancel: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 12,
  },
  editCancelText: { fontSize: 15, fontFamily: Fonts.body.medium },
  editSave: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: Colors.coral[500],
  },
  editSaveText: { fontSize: 15, fontFamily: Fonts.heading.semiBold, color: Colors.white },

  photoBanner: {
    marginBottom: 28,
    borderRadius: 16,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  photoImage: { width: '100%', height: 150 },
  photoCaption: { fontSize: 14, fontFamily: Fonts.body.medium, padding: 14 },

  sectionTitle: { fontSize: 18, fontFamily: Fonts.heading.semiBold, marginBottom: 12, marginTop: 4 },

  emptyCard: {
    alignItems: 'center',
    paddingVertical: 36,
    marginBottom: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderStyle: 'dashed',
  },
  emptyTitle: { fontSize: 15, fontFamily: Fonts.heading.semiBold, marginTop: 12 },
  emptySub: { fontSize: 13, fontFamily: Fonts.body.regular, marginTop: 4, textAlign: 'center', maxWidth: 240 },

  bookingCard: {
    borderRadius: 16,
    padding: 16,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  bookingHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 },
  bookingDate: { fontSize: 12, fontFamily: Fonts.body.medium },
  bookingStatus: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 10 },
  bookingStatusText: { fontSize: 11, fontFamily: Fonts.body.semiBold },
  bookingBody: { gap: 2 },
  bookingCount: { fontSize: 15, fontFamily: Fonts.heading.semiBold },
  bookingDates: { fontSize: 13, fontFamily: Fonts.body.regular },
  bookingFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 },
  bookingTotal: { fontSize: 18, fontFamily: Fonts.heading.bold },

  settingsCard: {
    borderRadius: 16,
    marginBottom: 20,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  settingLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
  settingIcon: { width: 34, height: 34, borderRadius: 10, alignItems: 'center', justifyContent: 'center' },
  settingLabel: { fontSize: 15, fontFamily: Fonts.body.medium },
  settingValue: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  settingValueText: { fontSize: 14, fontFamily: Fonts.body.regular },
  settingSep: { height: 1, marginHorizontal: 16 },

  trustRow: { flexDirection: 'row', alignItems: 'center', padding: 16 },
  trustIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trustText: { flex: 1, marginLeft: 12 },
  trustTitle: { fontSize: 15, fontFamily: Fonts.body.medium },
  trustSub: { fontSize: 13, fontFamily: Fonts.body.regular, marginTop: 1 },

  statsRow: { flexDirection: 'row', gap: 10, marginBottom: 20 },
  statCard: {
    flex: 1,
    borderRadius: 16,
    paddingVertical: 20,
    alignItems: 'center',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 1,
  },
  statValue: { fontSize: 22, fontFamily: Fonts.heading.bold },
  statLabel: { fontSize: 12, fontFamily: Fonts.body.regular, marginTop: 2 },

  contactBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    backgroundColor: '#25D366',
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 28,
  },
  contactText: { fontSize: 16, fontFamily: Fonts.heading.semiBold, color: Colors.white },

  footer: { alignItems: 'center', paddingVertical: 16 },
  footerText: { fontSize: 13, fontFamily: Fonts.body.regular, marginTop: 8 },
  footerCopy: { fontSize: 11, fontFamily: Fonts.body.regular, marginTop: 4 },
});
