import { View, Text, ScrollView, StyleSheet, Pressable, Platform } from 'react-native';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { SkyrolBrand } from '@/components/SkyrolBrand';
import { BrandDivider } from '@/components/BrandDivider';
import { CartHeaderButton } from '@/components/CartHeaderButton';
import { useCartStore, useGuideUnlocked, useGuideIncludedInPack } from '@/store/cartStore';
import { GUIDE_UNLOCK_THRESHOLD } from '@/lib/constants';
import { Alert } from 'react-native';
import { Colors } from '@/constants/theme';
import { Fonts } from '@/constants/fonts';
import { useTheme } from '@/constants/useTheme';
import { useTranslation } from '@/constants/i18n';

export default function GuideScreen() {
  const insets = useSafeAreaInsets();
  const theme = useTheme();
  const { t, lang } = useTranslation();
  const { selectedServices, toggleService } = useCartStore();
  const guideInCart = selectedServices.includes('guide');
  const guideUnlocked = useGuideUnlocked();
  const guideInPack = useGuideIncludedInPack();

  const tips = [
    { icon: 'sunny-outline' as const, titleKey: 'bestTimeTitle' as const, bodyKey: 'bestTimeBody' as const },
    { icon: 'cash-outline' as const, titleKey: 'currencyTitle' as const, bodyKey: 'currencyBody' as const },
    { icon: 'bicycle-outline' as const, titleKey: 'gettingAroundTitle' as const, bodyKey: 'gettingAroundBody' as const },
    { icon: 'restaurant-outline' as const, titleKey: 'foodTitle' as const, bodyKey: 'foodBody' as const },
    { icon: 'heart-outline' as const, titleKey: 'templeTitle' as const, bodyKey: 'templeBody' as const },
    { icon: 'shield-outline' as const, titleKey: 'safetyTitle' as const, bodyKey: 'safetyBody' as const },
    { icon: 'wifi-outline' as const, titleKey: 'simTitle' as const, bodyKey: 'simBody' as const },
    { icon: 'location-outline' as const, titleKey: 'hiddenGemsTitle' as const, bodyKey: 'hiddenGemsBody' as const },
  ];

  const handleBuyGuide = () => {
    if (guideInPack) return;
    if (!guideUnlocked && !guideInCart) {
      if (Platform.OS !== 'web') Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
      Alert.alert(t('guideLockedTitle'), t('guideLockedBody'));
      return;
    }
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(guideInCart ? Haptics.ImpactFeedbackStyle.Light : Haptics.ImpactFeedbackStyle.Medium);
    }
    toggleService('guide');
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg, paddingTop: insets.top }]}>
      <View style={styles.header}>
        <SkyrolBrand size="md" />
        <CartHeaderButton />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeIn.duration(500)} style={[styles.heroCard, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
          <Image source={require('@/assets/images/ricefield1.jpg')} style={styles.heroImage} contentFit="cover" transition={300} />
          <View style={styles.heroTextWrap}>
            <Text style={[styles.heroTitle, { color: theme.text }]}>{t('guideHeroTitle')}</Text>
            <Text style={[styles.heroSub, { color: theme.textMuted }]}>{t('guideHeroSub')}</Text>
          </View>
        </Animated.View>

        <View style={styles.sectionRow}>
          <Text style={[styles.sectionTitle, { color: theme.text }]}>
            {lang === 'fr' ? 'Conseils essentiels' : 'Essential Bali tips'}
          </Text>
          <View style={styles.freeBadge}>
            <Text style={styles.freeBadgeText}>{lang === 'fr' ? 'GRATUIT' : 'FREE'}</Text>
          </View>
        </View>

        {tips.map((tip, i) => (
          <Animated.View
            key={tip.titleKey}
            entering={FadeInDown.delay(i * 50).duration(300).springify()}
            style={[styles.tipCard, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
            <View style={[styles.tipIconWrap, { backgroundColor: theme.iconBg }]}>
              <Ionicons name={tip.icon} size={20} color={theme.textSecondary} />
            </View>
            <View style={styles.tipBody}>
              <Text style={[styles.tipTitle, { color: theme.text }]}>{t(tip.titleKey)}</Text>
              <Text style={[styles.tipText, { color: theme.textMuted }]}>{t(tip.bodyKey)}</Text>
            </View>
          </Animated.View>
        ))}

        <BrandDivider />

        <Animated.View entering={FadeInDown.delay(400).duration(400).springify()} style={styles.ctaCard}>
          <Image source={require('@/assets/images/ceremony.jpg')} style={StyleSheet.absoluteFillObject} contentFit="cover" transition={300} />
          <LinearGradient colors={['rgba(0,0,0,0.5)', 'rgba(0,0,0,0.82)']} style={StyleSheet.absoluteFillObject} />
          <View style={styles.ctaContent}>
            <View style={styles.ctaPriceBadge}>
              <Text style={styles.ctaPriceText}>10€</Text>
            </View>
            <Text style={styles.ctaTitle}>{lang === 'fr' ? 'Le Guide Complet de Bali' : 'The Complete Bali Guide'}</Text>
            <Text style={styles.ctaSub}>{t('guideCtaSub')}</Text>

            <View style={styles.ctaFeatures}>
              {(lang === 'fr'
                ? ['Meilleurs restaurants, cafés & warungs', 'Spots cachés que seuls les locaux connaissent', 'Itinéraires jour par jour', 'Conseils sécurité & culture', 'Digital, accès depuis votre téléphone']
                : ['Best restaurants, cafes & warungs', 'Secret spots only locals know', 'Day-by-day itinerary templates', 'Safety & cultural tips', 'Digital, access from your phone']
              ).map((f, i) => (
                <View key={i} style={styles.ctaFeatureRow}>
                  <Ionicons name="checkmark" size={14} color={Colors.coral[400]} />
                  <Text style={styles.ctaFeatureText}>{f}</Text>
                </View>
              ))}
            </View>

            <Pressable
              onPress={handleBuyGuide}
              style={({ pressed }) => [guideInCart ? styles.ctaBtnAdded : styles.ctaBtn, pressed && { opacity: 0.85 }]}>
              <Ionicons name={guideInCart ? 'checkmark-circle' : 'book'} size={18} color={guideInCart ? Colors.coral[500] : Colors.white} />
              <Text style={guideInCart ? styles.ctaBtnTextAdded : styles.ctaBtnText}>
                {guideInCart
                  ? (lang === 'fr' ? 'Ajouté au panier' : 'Added to cart')
                  : (lang === 'fr' ? 'Obtenir le guide · 10€' : 'Get the guide · 10€')}
              </Text>
            </Pressable>
          </View>
        </Animated.View>

        <View style={styles.trustFooter}>
          <Ionicons name="heart" size={14} color={Colors.coral[400]} />
          <Text style={[styles.trustFooterText, { color: theme.textMuted }]}>
            {lang === 'fr' ? 'Conseils écrits par notre équipe vivant à Bali' : 'Tips written by our team who live in Bali'}
          </Text>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 24, paddingVertical: 12 },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 24 },
  heroCard: { borderRadius: 16, overflow: 'hidden', marginTop: 8, marginBottom: 24, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 12, elevation: 3 },
  heroImage: { width: '100%', height: 160 },
  heroTextWrap: { padding: 16 },
  heroTitle: { fontSize: 20, fontFamily: Fonts.heading.bold },
  heroSub: { fontSize: 14, fontFamily: Fonts.body.regular, marginTop: 4, lineHeight: 20 },
  sectionRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 16 },
  sectionTitle: { fontSize: 20, fontFamily: Fonts.heading.semiBold },
  freeBadge: { backgroundColor: '#10B981', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  freeBadgeText: { fontSize: 10, fontFamily: Fonts.heading.bold, color: Colors.white, letterSpacing: 0.5 },
  tipCard: { flexDirection: 'row', padding: 16, marginBottom: 8, borderRadius: 14, gap: 14, shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 8, elevation: 1 },
  tipIconWrap: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  tipBody: { flex: 1 },
  tipTitle: { fontSize: 15, fontFamily: Fonts.heading.semiBold, marginBottom: 4 },
  tipText: { fontSize: 13, fontFamily: Fonts.body.regular, lineHeight: 19 },
  ctaCard: { borderRadius: 16, overflow: 'hidden', marginTop: 16, marginBottom: 16 },
  ctaContent: { padding: 24 },
  ctaPriceBadge: { alignSelf: 'flex-start', backgroundColor: Colors.coral[500], paddingHorizontal: 12, paddingVertical: 5, borderRadius: 8, marginBottom: 14 },
  ctaPriceText: { fontSize: 14, fontFamily: Fonts.heading.bold, color: Colors.white },
  ctaTitle: { fontSize: 24, fontFamily: Fonts.heading.semiBold, color: Colors.white, marginBottom: 8 },
  ctaSub: { fontSize: 14, fontFamily: Fonts.body.regular, color: 'rgba(255,255,255,0.65)', lineHeight: 20, marginBottom: 18 },
  ctaFeatures: { gap: 10, marginBottom: 22 },
  ctaFeatureRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  ctaFeatureText: { fontSize: 14, fontFamily: Fonts.body.regular, color: 'rgba(255,255,255,0.85)', flex: 1 },
  ctaBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: Colors.coral[500], paddingVertical: 16, borderRadius: 12 },
  ctaBtnText: { fontSize: 16, fontFamily: Fonts.heading.semiBold, color: Colors.white },
  ctaBtnAdded: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, backgroundColor: '#FFFFFF', paddingVertical: 16, borderRadius: 12 },
  ctaBtnTextAdded: { fontSize: 16, fontFamily: Fonts.heading.semiBold, color: Colors.coral[500] },
  trustFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 14 },
  trustFooterText: { fontSize: 13, fontFamily: Fonts.body.regular },
});
