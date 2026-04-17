import { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Dimensions,
  Platform,
} from 'react-native';
import Animated, {
  FadeInDown,
  FadeIn,
  SlideInDown,
} from 'react-native-reanimated';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { ServiceCard } from '@/components/ServiceCard';
import { DurationSlider } from '@/components/DurationSlider';
import { VisaSelector } from '@/components/VisaSelector';
import { SkyrolBrand } from '@/components/SkyrolBrand';
import { CartHeaderButton } from '@/components/CartHeaderButton';
import { PackSuggestionPopup } from '@/components/PackSuggestionPopup';
import { ServiceDetailSheet } from '@/components/ServiceDetailSheet';
import { essentials } from '@/data/essentials';
import { activities } from '@/data/activities';
import { useCartStore, useLineItems, useCartCount, useShouldShowPackSuggestion } from '@/store/cartStore';
import { getService } from '@/lib/pricing';
import { Colors } from '@/constants/theme';
import { Fonts } from '@/constants/fonts';
import { useTheme } from '@/constants/useTheme';
import { useTranslation } from '@/constants/i18n';
import { Service } from '@/types';

const { width: SCREEN_W } = Dimensions.get('window');
const CARD_W = (SCREEN_W - 52) / 2;

type Tab = 'essentials' | 'activities';

export default function ServicesScreen() {
  const [activeTab, setActiveTab] = useState<Tab>('essentials');
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const scrollRef = useRef<ScrollView>(null);
  const theme = useTheme();
  const { t } = useTranslation();

  const {
    selectedServices,
    durations,
    visaOption,
    toggleService,
    setDuration,
    setVisaOption,
    markPackSuggestionShown,
  } = useCartStore();
  const { total } = useLineItems();
  const count = useCartCount();
  const shouldShowPackSuggestion = useShouldShowPackSuggestion();
  const [showPopup, setShowPopup] = useState(false);
  const [detailService, setDetailService] = useState<Service | null>(null);

  useEffect(() => {
    if (shouldShowPackSuggestion) {
      const timeout = setTimeout(() => setShowPopup(true), 500);
      return () => clearTimeout(timeout);
    }
  }, [shouldShowPackSuggestion]);

  const services = activeTab === 'essentials' ? essentials : activities;
  const durationServices = selectedServices
    .map((id) => getService(id))
    .filter((s) => s && ['per-day', 'per-week', 'per-month'].includes(s.pricingModel));
  const showVisa = selectedServices.includes('visa');
  const hasCustomize = durationServices.length > 0 || showVisa;

  const switchTab = (tab: Tab) => {
    if (tab === activeTab) return;
    if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setActiveTab(tab);
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg, paddingTop: insets.top }]}>
      {/* Header */}
      <View style={styles.header}>
        <SkyrolBrand size="md" />
        <View style={styles.headerRight}>
          <View style={[styles.locationChip, { backgroundColor: theme.iconBg }]}>
            <Ionicons name="location" size={12} color={Colors.coral[500]} />
            <Text style={[styles.locationText, { color: theme.textSecondary }]}>Bali</Text>
          </View>
          <CartHeaderButton />
        </View>
      </View>

      <ScrollView
        ref={scrollRef}
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>

        {/* Hero photo card */}
        <Animated.View entering={FadeIn.duration(500)} style={[styles.heroCard, { backgroundColor: theme.card, shadowColor: theme.shadow }]}>
          <Image
            source={require('@/assets/images/beach2.jpg')}
            style={styles.heroImage}
            contentFit="cover"
            transition={300}
          />
          <View style={styles.heroTextWrap}>
            <Text style={[styles.heroTitle, { color: theme.text }]}>{t('servicesHeroTitle')}</Text>
            <Text style={[styles.heroSub, { color: theme.textMuted }]}>{t('servicesHeroSub')}</Text>
          </View>
        </Animated.View>

        {/* Tabs */}
        <View style={styles.tabs}>
          {(['essentials', 'activities'] as Tab[]).map((tab) => {
            const isActive = activeTab === tab;
            const label = tab === 'essentials' ? t('essentials') : t('activities');
            const count = tab === 'essentials' ? essentials.length : activities.length;
            return (
              <Pressable
                key={tab}
                onPress={() => switchTab(tab)}
                style={[styles.tab, { borderColor: theme.separator }, isActive && styles.tabActive]}>
                <Text style={[styles.tabText, { color: theme.textSecondary }, isActive && styles.tabTextActive]}>
                  {label}
                </Text>
                <View style={[styles.tabBadge, { backgroundColor: theme.iconBg }, isActive && styles.tabBadgeActive]}>
                  <Text style={[styles.tabBadgeText, { color: theme.textSecondary }, isActive && styles.tabBadgeTextActive]}>
                    {count}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Selection info */}
        {selectedServices.length > 0 && (
          <View style={styles.selectionRow}>
            <Text style={styles.selectionText}>
              {selectedServices.length} {t('selected')}
            </Text>
          </View>
        )}

        {/* Service grid */}
        <View style={styles.grid}>
          {services.map((service, i) => (
            <Animated.View
              key={service.id}
              entering={FadeInDown.delay(i * 40).duration(300).springify()}
              style={{ width: CARD_W }}>
              <ServiceCard
                service={service}
                isSelected={selectedServices.includes(service.id)}
                onPress={() => toggleService(service.id)}
                onLongPress={() => setDetailService(service)}
              />
            </Animated.View>
          ))}
        </View>

        {/* Customize section */}
        {hasCustomize && (
          <Animated.View entering={FadeInDown.duration(400).springify()} style={styles.customize}>
            <Text style={[styles.customizeTitle, { color: theme.text }]}>{t('customizeTitle')}</Text>
            <Text style={[styles.customizeSub, { color: theme.textMuted }]}>{t('customizeSub')}</Text>

            {showVisa && (
              <VisaSelector selected={visaOption} onSelect={setVisaOption} />
            )}

            {durationServices.map((service) =>
              service ? (
                <DurationSlider
                  key={service.id}
                  service={service}
                  value={durations[service.id] || service.minQuantity || 1}
                  onChange={(v) => setDuration(service.id, Math.round(v))}
                />
              ) : null
            )}
          </Animated.View>
        )}

        <View style={{ height: count > 0 ? 140 : 100 }} />
      </ScrollView>

      {/* Floating cart bar */}
      {count > 0 && (
        <Animated.View
          entering={SlideInDown.duration(300).springify()}
          style={[styles.floatingBar, { bottom: 84 + insets.bottom }]}>
          <Pressable
            onPress={() => {
              if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push('/(tabs)/cart');
            }}
            style={({ pressed }) => [
              styles.floatingInner,
              pressed && { opacity: 0.9 },
            ]}>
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

      {/* Service detail sheet */}
      {detailService && (
        <ServiceDetailSheet
          service={detailService}
          isSelected={selectedServices.includes(detailService.id)}
          onToggle={() => toggleService(detailService.id)}
          onClose={() => setDetailService(null)}
        />
      )}

      {/* Pack suggestion popup */}
      {showPopup && (
        <PackSuggestionPopup
          onViewPacks={() => {
            setShowPopup(false);
            markPackSuggestionShown();
            router.push('/(tabs)/packs');
          }}
          onDismiss={() => {
            setShowPopup(false);
            markPackSuggestionShown();
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  locationChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: Colors.sand[50],
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },
  locationText: {
    fontSize: 13,
    fontFamily: Fonts.body.medium,
    color: Colors.dark[600],
  },
  scroll: { flex: 1 },
  scrollContent: { paddingHorizontal: 20 },
  // Hero
  heroCard: {
    borderRadius: 16,
    overflow: 'hidden',
    marginTop: 8,
    marginBottom: 24,
    backgroundColor: '#FFFFFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  heroImage: {
    width: '100%',
    height: 150,
  },
  heroTextWrap: {
    padding: 16,
  },
  heroTitle: {
    fontSize: 20,
    fontFamily: Fonts.heading.bold,
    color: Colors.dark[800],
    lineHeight: 26,
  },
  heroSub: {
    fontSize: 14,
    fontFamily: Fonts.body.regular,
    color: Colors.dark[300],
    marginTop: 4,
  },
  // Tabs
  tabs: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 18,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: Colors.dark[100],
  },
  tabActive: {
    backgroundColor: Colors.dark[800],
    borderColor: Colors.dark[800],
  },
  tabText: {
    fontSize: 14,
    fontFamily: Fonts.body.medium,
    color: Colors.dark[500],
  },
  tabTextActive: {
    color: Colors.white,
  },
  tabBadge: {
    backgroundColor: Colors.sand[100],
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 10,
  },
  tabBadgeActive: {
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  tabBadgeText: {
    fontSize: 11,
    fontFamily: Fonts.body.semiBold,
    color: Colors.dark[400],
  },
  tabBadgeTextActive: {
    color: Colors.white,
  },
  // Selection
  selectionRow: {
    marginBottom: 12,
  },
  selectionText: {
    fontSize: 13,
    fontFamily: Fonts.body.medium,
    color: Colors.coral[500],
  },
  // Grid
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  // Customize
  customize: {
    marginTop: 32,
  },
  customizeTitle: {
    fontSize: 20,
    fontFamily: Fonts.heading.semiBold,
    color: Colors.dark[800],
    marginBottom: 4,
  },
  customizeSub: {
    fontSize: 14,
    fontFamily: Fonts.body.regular,
    color: Colors.dark[300],
    marginBottom: 16,
  },
  // Floating bar
  floatingBar: {
    position: 'absolute',
    left: 20,
    right: 20,
  },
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
  floatingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  floatingBadge: {
    backgroundColor: 'rgba(255,255,255,0.25)',
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  floatingBadgeText: {
    color: Colors.white,
    fontSize: 13,
    fontFamily: Fonts.heading.bold,
  },
  floatingLabel: {
    color: Colors.white,
    fontSize: 15,
    fontFamily: Fonts.heading.semiBold,
  },
  floatingTotal: {
    color: Colors.white,
    fontSize: 17,
    fontFamily: Fonts.heading.bold,
  },
});
