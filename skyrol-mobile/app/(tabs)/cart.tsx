import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { useCartStore, useLineItems, useCartCount } from '@/store/cartStore';
import { BrandDivider } from '@/components/BrandDivider';
import { SkyrolLogo } from '@/components/SkyrolLogo';
import { Colors } from '@/constants/theme';
import { Fonts } from '@/constants/fonts';
import { useTheme } from '@/constants/useTheme';
import { useTranslation } from '@/constants/i18n';

export default function CartScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { t } = useTranslation();
  const { groupSize, setGroupSize, clearCart } = useCartStore();
  const { items, total } = useLineItems();
  const hasApprox = items.some((it) => it.isApprox);
  const count = useCartCount();
  const isEmpty = items.length === 0;

  const adjustGroup = (delta: number) => {
    const next = Math.max(1, Math.min(20, groupSize + delta));
    if (next !== groupSize) {
      if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setGroupSize(next);
    }
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg, paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.backBtn,
            pressed && { opacity: 0.6 },
          ]}>
          <Ionicons name="chevron-back" size={22} color={theme.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text }]}>{t('yourCart')}</Text>
        {count > 0 ? (
          <View style={styles.headerBadge}>
            <Text style={styles.headerBadgeText}>{count}</Text>
          </View>
        ) : (
          <View style={{ width: 36 }} />
        )}
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        {/* Group size */}
        <View style={[styles.groupCard, { borderBottomColor: theme.separator }]}>
          <View style={styles.groupLeft}>
            <Ionicons name={groupSize > 1 ? 'people-outline' : 'person-outline'} size={18} color={theme.textSecondary} />
            <View style={styles.groupInfo}>
              <Text style={[styles.groupTitle, { color: theme.text }]}>{t('travelers')}</Text>
              <Text style={[styles.groupSub, { color: theme.textMuted }]}>
                {groupSize === 1 ? t('soloTrip') : `${t('groupOf')} ${groupSize}`}
              </Text>
            </View>
          </View>
          <View style={styles.stepper}>
            <Pressable onPress={() => adjustGroup(-1)} style={[styles.stepperBtn, { borderColor: theme.separator }, groupSize <= 1 && styles.stepperBtnOff]}>
              <Ionicons name="remove" size={16} color={groupSize <= 1 ? theme.textMuted : theme.text} />
            </Pressable>
            <Text style={[styles.stepperVal, { color: theme.text }]}>{groupSize}</Text>
            <Pressable onPress={() => adjustGroup(1)} style={[styles.stepperBtn, { borderColor: theme.separator }, groupSize >= 20 && styles.stepperBtnOff]}>
              <Ionicons name="add" size={16} color={groupSize >= 20 ? theme.textMuted : theme.text} />
            </Pressable>
          </View>
        </View>

        {isEmpty ? (
          <Animated.View entering={FadeIn.duration(400)} style={styles.emptyState}>
            <View style={styles.emptyImageWrap}>
              <Image
                source={require('@/assets/images/beach1.jpg')}
                style={styles.emptyImage}
                contentFit="cover"
                transition={300}
              />
            </View>
            <View style={styles.emptyLogoWrap}>
              <SkyrolLogo size={28} />
            </View>
            <Text style={[styles.emptyTitle, { color: theme.text }]}>{t('emptyCart')}</Text>
            <Text style={[styles.emptySub, { color: theme.textMuted }]}>
              {t('emptyCartSub')}
            </Text>
            <Pressable
              onPress={() => router.push('/')}
              style={({ pressed }) => [
                styles.emptyAction,
                pressed && { opacity: 0.8 },
              ]}>
              <Text style={styles.emptyActionText}>{t('browseServices')}</Text>
            </Pressable>
          </Animated.View>
        ) : (
          <>
            {/* Items */}
            <Animated.View entering={FadeInDown.duration(300)} style={styles.itemsCard}>
              {items.map((item, idx) => (
                <View
                  key={`${item.label}-${idx}`}
                  style={[styles.item, idx < items.length - 1 && [styles.itemBorder, { borderBottomColor: theme.separator }]]}>
                  <View style={styles.itemLeft}>
                    <View style={[styles.itemDot, { backgroundColor: theme.textMuted }, item.isPackItem && styles.itemDotPack]} />
                    <View style={styles.itemInfo}>
                      <Text style={[styles.itemName, { color: theme.textSecondary }, item.isPackItem && [styles.itemNamePack, { color: theme.text }]]} numberOfLines={2}>
                        {item.label}
                      </Text>
                      {item.detail && <Text style={[styles.itemDetail, { color: theme.textMuted }]} numberOfLines={1}>{item.detail}</Text>}
                      {item.note && <Text style={[styles.itemNote, { color: theme.textMuted }]} numberOfLines={1}>{item.note}</Text>}
                    </View>
                  </View>
                  <Text style={[styles.itemPrice, { color: theme.textSecondary }, item.isPackItem && styles.itemPricePack]}>
                    {item.price !== null ? `${item.isApprox ? '~' : ''}${item.price}€` : '-'}
                  </Text>
                </View>
              ))}
            </Animated.View>

            {/* Total */}
            <View style={[styles.totalRow, { borderTopColor: theme.separator }]}>
              <View>
                <Text style={[styles.totalLabel, { color: theme.textSecondary }]}>{t('total')}</Text>
                {groupSize > 1 && (
                  <Text style={[styles.perPerson, { color: theme.textMuted }]}>
                    {Math.round(total / groupSize)}€ / {t('person')}
                  </Text>
                )}
              </View>
              <Text style={[styles.totalValue, { color: theme.text }]}>{hasApprox ? '~' : ''}{total}€</Text>
            </View>

            {hasApprox && (
              <View style={[styles.approxBanner, { backgroundColor: theme.inputBg }]}>
                <Ionicons name="information-circle-outline" size={14} color={theme.textMuted} style={styles.approxIcon} />
                <Text style={[styles.approxText, { color: theme.textSecondary }]}>{t('approxNotice')}</Text>
              </View>
            )}

            {/* Checkout */}
            <Pressable
              onPress={() => {
                if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                router.push('/checkout');
              }}
              style={({ pressed }) => [
                styles.checkoutBtn,
                pressed && { opacity: 0.85 },
              ]}>
              <Text style={styles.checkoutText}>{t('checkout')}</Text>
            </Pressable>

            <BrandDivider />

            {/* Clear */}
            <Pressable
              onPress={() => {
                Alert.alert(t('clearCart'), t('clearCartConfirm'), [
                  { text: t('cancel'), style: 'cancel' },
                  {
                    text: t('clearCart'),
                    style: 'destructive',
                    onPress: () => {
                      if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
                      clearCart();
                    },
                  },
                ]);
              }}
              style={styles.clearBtn}>
              <Text style={[styles.clearText, { color: theme.textMuted }]}>{t('clearCart')}</Text>
            </Pressable>
          </>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  backBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    fontSize: 17,
    fontFamily: Fonts.heading.semiBold,
    color: Colors.dark[800],
  },
  headerBadge: {
    backgroundColor: Colors.dark[800],
    minWidth: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  headerBadgeText: {
    fontSize: 13,
    fontFamily: Fonts.heading.bold,
    color: Colors.white,
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 24, paddingTop: 8 },
  // Group
  groupCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0,0,0,0.05)',
  },
  groupLeft: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1, marginRight: 12 },
  groupInfo: { flex: 1 },
  groupTitle: { fontSize: 15, fontFamily: Fonts.body.medium, color: Colors.dark[800] },
  groupSub: { fontSize: 13, fontFamily: Fonts.body.regular, color: Colors.dark[300], marginTop: 1 },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  stepperBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: Colors.dark[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepperBtnOff: { opacity: 0.3 },
  stepperVal: {
    fontSize: 16,
    fontFamily: Fonts.heading.semiBold,
    color: Colors.dark[800],
    minWidth: 28,
    textAlign: 'center',
  },
  // Empty
  emptyState: { alignItems: 'center', paddingTop: 24 },
  emptyImageWrap: {
    width: '100%',
    height: 180,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
  },
  emptyImage: {
    width: '100%',
    height: '100%',
  },
  emptyLogoWrap: {
    marginBottom: 16,
  },
  emptyTitle: { fontSize: 18, fontFamily: Fonts.heading.semiBold, color: Colors.dark[700] },
  emptySub: { fontSize: 14, fontFamily: Fonts.body.regular, color: Colors.dark[300], marginTop: 6, textAlign: 'center', maxWidth: 260 },
  emptyAction: {
    marginTop: 20,
    backgroundColor: Colors.dark[800],
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
  emptyActionText: { fontSize: 15, fontFamily: Fonts.heading.semiBold, color: Colors.white },
  // Items
  itemsCard: {
    marginBottom: 4,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    paddingVertical: 16,
  },
  itemBorder: { borderBottomWidth: 1, borderBottomColor: 'rgba(0,0,0,0.05)' },
  itemLeft: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, flex: 1, marginRight: 16 },
  itemDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.dark[200],
    marginTop: 6,
  },
  itemDotPack: { backgroundColor: Colors.coral[500] },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 15, fontFamily: Fonts.body.medium, color: Colors.dark[700] },
  itemNamePack: { fontFamily: Fonts.body.semiBold, color: Colors.dark[800] },
  itemDetail: { fontSize: 13, fontFamily: Fonts.body.regular, color: Colors.dark[300], marginTop: 2 },
  itemNote: { fontSize: 12, fontFamily: Fonts.body.regular, color: Colors.dark[300], fontStyle: 'italic', marginTop: 2 },
  itemPrice: { fontSize: 15, fontFamily: Fonts.body.medium, color: Colors.dark[700] },
  itemPricePack: { fontFamily: Fonts.body.semiBold, color: Colors.coral[500] },
  // Total
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0,0,0,0.05)',
    marginBottom: 20,
  },
  totalLabel: { fontSize: 16, fontFamily: Fonts.body.medium, color: Colors.dark[500] },
  perPerson: { fontSize: 13, fontFamily: Fonts.body.regular, color: Colors.dark[300], marginTop: 2 },
  totalValue: { fontSize: 28, fontFamily: Fonts.heading.bold, color: Colors.dark[800] },
  approxBanner: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    marginTop: -8,
    marginBottom: 16,
  },
  approxIcon: { marginTop: 1 },
  approxText: { flex: 1, fontSize: 12, fontFamily: Fonts.body.regular, lineHeight: 17 },
  // Checkout
  checkoutBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.coral[500],
    paddingVertical: 17,
    borderRadius: 12,
  },
  checkoutText: { color: Colors.white, fontSize: 16, fontFamily: Fonts.heading.semiBold },
  clearBtn: { alignItems: 'center', paddingVertical: 18 },
  clearText: { fontSize: 14, fontFamily: Fonts.body.medium, color: Colors.dark[300] },
});
