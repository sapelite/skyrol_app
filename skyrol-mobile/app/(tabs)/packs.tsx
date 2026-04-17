import { View, Text, ScrollView, StyleSheet, Pressable, Platform } from 'react-native';
import Animated, { FadeInDown, FadeIn, SlideInDown } from 'react-native-reanimated';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { PackCard } from '@/components/PackCard';
import { SkyrolBrand } from '@/components/SkyrolBrand';
import { CartHeaderButton } from '@/components/CartHeaderButton';
import { packs } from '@/data/packs';
import { useCartStore, useLineItems, useCartCount } from '@/store/cartStore';
import { Colors } from '@/constants/theme';
import { Fonts } from '@/constants/fonts';
import { useTheme } from '@/constants/useTheme';
import { useTranslation } from '@/constants/i18n';

export default function PacksScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { t } = useTranslation();
  const { selectedPack, selectPack } = useCartStore();
  const { total } = useLineItems();
  const count = useCartCount();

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

        <Animated.View entering={FadeIn.duration(500)} style={[styles.heroCard, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
          <Image
            source={require('@/assets/images/temple1.jpg')}
            style={styles.heroImage}
            contentFit="cover"
            transition={300}
          />
          <View style={styles.heroTextWrap}>
            <Text style={[styles.heroTitle, { color: theme.text }]}>{t('packsHeroTitle')}</Text>
            <Text style={[styles.heroSub, { color: theme.textMuted }]}>{t('packsHeroSub')}</Text>
          </View>
        </Animated.View>

        <View style={styles.statsRow}>
          {[
            { icon: 'flash' as const, label: t('exclusivePerks') },
            { icon: 'pricetag' as const, label: t('bestPrices') },
            { icon: 'shield-checkmark' as const, label: t('allInOne') },
          ].map((stat, i) => (
            <View key={i} style={[styles.statChip, { backgroundColor: theme.iconBg }]}>
              <Ionicons name={stat.icon} size={13} color={theme.textSecondary} />
              <Text style={[styles.statText, { color: theme.textSecondary }]} numberOfLines={1}>{stat.label}</Text>
            </View>
          ))}
        </View>

        {packs.map((pack, i) => (
          <Animated.View
            key={pack.id}
            entering={FadeInDown.delay(i * 100).duration(400).springify()}>
            <PackCard
              pack={pack}
              isSelected={selectedPack === pack.id}
              onPress={() => {
                if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
                selectPack(selectedPack === pack.id ? null : pack.id);
              }}
            />
          </Animated.View>
        ))}

        <View style={[styles.helpCard, { backgroundColor: theme.iconBg }]}>
          <Ionicons name="help-circle-outline" size={18} color={theme.textMuted} />
          <Text style={[styles.helpText, { color: theme.textMuted }]}>{t('packHelp')}</Text>
        </View>

        <View style={{ height: count > 0 ? 140 : 100 }} />
      </ScrollView>

      {count > 0 && (
        <Animated.View
          entering={SlideInDown.duration(300).springify()}
          style={[styles.floatingBar, { bottom: 84 + insets.bottom }]}>
          <Pressable
            onPress={() => router.push('/(tabs)/cart')}
            style={({ pressed }) => [styles.floatingInner, pressed && { opacity: 0.9 }]}>
            <View style={styles.floatingLeft}>
              <View style={styles.floatingBadge}>
                <Text style={styles.floatingBadgeText}>{count}</Text>
              </View>
              <Text style={styles.floatingLabel}>{t('viewCart')}</Text>
            </View>
            <Text style={styles.floatingTotal}>
              {total > 0 ? `${total}€` : t('quote')}
            </Text>
          </Pressable>
        </Animated.View>
      )}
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
  heroCard: {
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 8,
    marginBottom: 20,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  heroImage: { width: '100%', height: 160 },
  heroTextWrap: { padding: 16 },
  heroTitle: { fontSize: 20, fontFamily: Fonts.heading.bold },
  heroSub: { fontSize: 14, fontFamily: Fonts.body.regular, marginTop: 4, lineHeight: 20 },
  statsRow: { flexDirection: 'row', gap: 8, marginBottom: 22 },
  statChip: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: 10,
    paddingHorizontal: 6,
    borderRadius: 12,
  },
  statText: { fontSize: 11, fontFamily: Fonts.body.medium, flexShrink: 1 },
  helpCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    padding: 16,
    marginTop: 8,
    borderRadius: 14,
  },
  helpText: { fontSize: 13, fontFamily: Fonts.body.regular, flex: 1, lineHeight: 19 },
  floatingBar: { position: 'absolute', left: 20, right: 20 },
  floatingInner: {
    backgroundColor: Colors.coral[500],
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    shadowColor: Colors.coral[500],
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  floatingLeft: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  floatingBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingBadgeText: { color: Colors.white, fontSize: 13, fontFamily: Fonts.heading.bold },
  floatingLabel: { color: Colors.white, fontSize: 15, fontFamily: Fonts.heading.semiBold },
  floatingTotal: { color: Colors.white, fontSize: 17, fontFamily: Fonts.heading.bold },
});
