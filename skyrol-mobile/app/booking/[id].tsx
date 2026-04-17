import { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { supabase, type Booking } from '@/lib/supabase';
import { useTheme } from '@/constants/useTheme';
import { useTranslation } from '@/constants/i18n';
import { Colors } from '@/constants/theme';
import { Fonts } from '@/constants/fonts';

export default function BookingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { t } = useTranslation();

  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    (async () => {
      const { data } = await supabase
        .from('bookings')
        .select('*')
        .eq('id', id)
        .maybeSingle();
      if (!cancelled) {
        setBooking(data as Booking | null);
        setLoading(false);
      }
    })();

    const channel = supabase
      .channel(`booking-${id}`)
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'bookings', filter: `id=eq.${id}` },
        (payload) => {
          if (!cancelled) setBooking(payload.new as Booking);
        },
      )
      .subscribe();

    return () => {
      cancelled = true;
      supabase.removeChannel(channel);
    };
  }, [id]);

  const statusColor = booking
    ? booking.status === 'confirmed' ? '#10B981'
      : booking.status === 'cancelled' ? Colors.coral[500]
      : booking.status === 'completed' ? theme.textMuted
      : '#D97706'
    : theme.textMuted;

  const canCancel = booking && (booking.status === 'pending' || booking.status === 'confirmed');

  const handleCancel = () => {
    if (!booking) return;
    Alert.alert(t('cancelBooking'), t('cancelBookingConfirm'), [
      { text: t('keepBooking'), style: 'cancel' },
      {
        text: t('cancelBooking'),
        style: 'destructive',
        onPress: async () => {
          setCancelling(true);
          const { error } = await supabase
            .from('bookings')
            .update({ status: 'cancelled' })
            .eq('id', booking.id);
          setCancelling(false);
          if (error) {
            Alert.alert('Error', error.message);
            return;
          }
          if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
          setBooking({ ...booking, status: 'cancelled' });
        },
      },
    ]);
  };

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: theme.bg }]}>
        <ActivityIndicator color={Colors.coral[500]} />
      </View>
    );
  }

  if (!booking) {
    return (
      <View style={[styles.center, { backgroundColor: theme.bg, paddingTop: insets.top + 40 }]}>
        <Ionicons name="alert-circle-outline" size={48} color={theme.textMuted} />
        <Text style={[styles.emptyTitle, { color: theme.text }]}>{t('notFound')}</Text>
        <Text style={[styles.emptySub, { color: theme.textMuted }]}>{t('bookingNotFound')}</Text>
        <Pressable onPress={() => router.back()} style={[styles.backBtnLarge, { backgroundColor: Colors.coral[500] }]}>
          <Text style={styles.backBtnLargeText}>{t('continue')}</Text>
        </Pressable>
      </View>
    );
  }

  const createdDate = new Date(booking.created_at);
  const createdLabel = `${createdDate.getDate().toString().padStart(2, '0')}/${(createdDate.getMonth() + 1).toString().padStart(2, '0')}/${createdDate.getFullYear()}`;

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg }]}>
      <ScrollView
        contentContainerStyle={[styles.content, { paddingTop: insets.top + 12, paddingBottom: insets.bottom + 40 }]}
        showsVerticalScrollIndicator={false}>
        <Pressable onPress={() => router.back()} style={[styles.backBtn, { backgroundColor: theme.iconBg }]}>
          <Ionicons name="chevron-back" size={22} color={theme.text} />
        </Pressable>

        <Animated.View entering={FadeIn.duration(400)}>
          <Text style={[styles.heading, { color: theme.text }]}>{t('bookingDetails')}</Text>
          <View style={styles.headerRow}>
            <Text style={[styles.subheading, { color: theme.textMuted }]}>{t('bookingOn')} {createdLabel}</Text>
            <View style={[styles.statusBadge, { backgroundColor: statusColor + '22' }]}>
              <Text style={[styles.statusText, { color: statusColor }]}>{t(booking.status)}</Text>
            </View>
          </View>
        </Animated.View>

        {/* Travel dates */}
        {booking.arrival_date && booking.departure_date && (
          <Animated.View entering={FadeInDown.delay(50).duration(300)}>
            <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>{t('travelDates')}</Text>
            <View style={[styles.card, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
              <View style={styles.row}>
                <Ionicons name="airplane-outline" size={16} color={theme.textMuted} />
                <Text style={[styles.rowText, { color: theme.text }]}>
                  {booking.arrival_date} → {booking.departure_date}
                </Text>
              </View>
              <View style={[styles.sep, { backgroundColor: theme.separator }]} />
              <View style={styles.row}>
                <Ionicons name="people-outline" size={16} color={theme.textMuted} />
                <Text style={[styles.rowText, { color: theme.text }]}>
                  {booking.group_size} {booking.group_size === 1 ? t('person') : t('people')}
                </Text>
              </View>
            </View>
          </Animated.View>
        )}

        {/* Items */}
        <Animated.View entering={FadeInDown.delay(100).duration(300)}>
          <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>{t('orderItems')}</Text>
          <View style={[styles.card, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
            {booking.items.map((item, i) => (
              <View key={i}>
                <View style={styles.itemRow}>
                  <View style={[styles.itemDot, { backgroundColor: item.isPackItem ? Colors.coral[500] : theme.textMuted }]} />
                  <View style={styles.itemBody}>
                    <Text style={[styles.itemLabel, { color: theme.text }]} numberOfLines={2}>{item.label}</Text>
                    {item.detail && <Text style={[styles.itemDetail, { color: theme.textMuted }]}>{item.detail}</Text>}
                  </View>
                  <Text style={[styles.itemPrice, { color: theme.text }]}>
                    {item.price !== null ? `${item.isApprox ? '~' : ''}${item.price}€` : '-'}
                  </Text>
                </View>
                {i < booking.items.length - 1 && <View style={[styles.sep, { backgroundColor: theme.separator }]} />}
              </View>
            ))}
            <View style={[styles.sep, { backgroundColor: theme.separator }]} />
            <View style={styles.totalRow}>
              <Text style={[styles.totalLabel, { color: theme.textSecondary }]}>{t('total')}</Text>
              <Text style={[styles.totalValue, { color: theme.text }]}>
                {booking.items.some((it) => it.isApprox) ? '~' : ''}{booking.total}€
              </Text>
            </View>
          </View>
          {booking.items.some((it) => it.isApprox) && (
            <Text style={[styles.approxNote, { color: theme.textMuted }]}>{t('approxNotice')}</Text>
          )}
        </Animated.View>

        {/* Contact */}
        <Animated.View entering={FadeInDown.delay(150).duration(300)}>
          <Text style={[styles.sectionLabel, { color: theme.textSecondary }]}>{t('contactInfo')}</Text>
          <View style={[styles.card, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
            <View style={styles.row}>
              <Ionicons name="person-outline" size={16} color={theme.textMuted} />
              <Text style={[styles.rowText, { color: theme.text }]}>{booking.contact_name}</Text>
            </View>
            <View style={[styles.sep, { backgroundColor: theme.separator }]} />
            <View style={styles.row}>
              <Ionicons name="mail-outline" size={16} color={theme.textMuted} />
              <Text style={[styles.rowText, { color: theme.text }]}>{booking.contact_email}</Text>
            </View>
            <View style={[styles.sep, { backgroundColor: theme.separator }]} />
            <View style={styles.row}>
              <Ionicons name="call-outline" size={16} color={theme.textMuted} />
              <Text style={[styles.rowText, { color: theme.text }]}>{booking.contact_phone}</Text>
            </View>
          </View>
        </Animated.View>

        {/* Cancel */}
        {canCancel && (
          <Animated.View entering={FadeInDown.delay(200).duration(300)}>
            <Pressable
              onPress={handleCancel}
              disabled={cancelling}
              style={({ pressed }) => [
                styles.cancelBtn,
                pressed && { opacity: 0.85 },
                cancelling && { opacity: 0.6 },
              ]}>
              {cancelling ? (
                <ActivityIndicator color={Colors.coral[500]} />
              ) : (
                <>
                  <Ionicons name="close-circle-outline" size={18} color={Colors.coral[500]} />
                  <Text style={styles.cancelText}>{t('cancelBooking')}</Text>
                </>
              )}
            </Pressable>
          </Animated.View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  content: { paddingHorizontal: 20 },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  backBtnLarge: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 16,
  },
  backBtnLargeText: { color: Colors.white, fontSize: 15, fontFamily: Fonts.heading.semiBold },
  heading: { fontSize: 26, fontFamily: Fonts.heading.bold, marginBottom: 4 },
  headerRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 },
  subheading: { fontSize: 14, fontFamily: Fonts.body.regular },
  statusBadge: { paddingHorizontal: 12, paddingVertical: 4, borderRadius: 12 },
  statusText: { fontSize: 12, fontFamily: Fonts.body.semiBold },

  sectionLabel: {
    fontSize: 13,
    fontFamily: Fonts.body.semiBold,
    marginBottom: 10,
    marginTop: 8,
    letterSpacing: 0.3,
  },
  card: {
    borderRadius: 16,
    marginBottom: 20,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 1,
  },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 16 },
  rowText: { fontSize: 15, fontFamily: Fonts.body.medium, flex: 1 },
  sep: { height: 1, marginHorizontal: 16 },

  itemRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 16 },
  itemDot: { width: 6, height: 6, borderRadius: 3 },
  itemBody: { flex: 1 },
  itemLabel: { fontSize: 15, fontFamily: Fonts.body.medium },
  itemDetail: { fontSize: 12, fontFamily: Fonts.body.regular, marginTop: 2 },
  itemPrice: { fontSize: 15, fontFamily: Fonts.heading.semiBold },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 16 },
  totalLabel: { fontSize: 14, fontFamily: Fonts.body.semiBold, letterSpacing: 0.3 },
  totalValue: { fontSize: 20, fontFamily: Fonts.heading.bold },

  cancelBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.coral[500],
    marginTop: 4,
  },
  cancelText: { fontSize: 15, fontFamily: Fonts.heading.semiBold, color: Colors.coral[500] },

  emptyTitle: { fontSize: 18, fontFamily: Fonts.heading.semiBold, marginTop: 12 },
  emptySub: { fontSize: 14, fontFamily: Fonts.body.regular, textAlign: 'center', paddingHorizontal: 40 },
  approxNote: { fontSize: 11, fontFamily: Fonts.body.regular, fontStyle: 'italic', marginTop: -12, marginBottom: 20, paddingHorizontal: 4 },
});
