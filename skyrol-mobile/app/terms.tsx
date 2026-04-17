import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/constants/useTheme';
import { useTranslation } from '@/constants/i18n';
import { Fonts } from '@/constants/fonts';
import { Colors } from '@/constants/theme';

export default function TermsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { t } = useTranslation();

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg, paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={theme.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text }]}>{t('termsTitle')}</Text>
        <View style={styles.backBtn} />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.updated, { color: theme.textMuted }]}>Last updated: April 2026</Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>1. Acceptance of Terms</Text>
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          By using the Skyrol mobile application, you agree to these Terms & Conditions. Skyrol is a travel concierge service for Bali, Indonesia. We connect travelers with local service providers for accommodation, transport, activities, and administrative services.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>2. Services</Text>
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          Skyrol acts as an intermediary between you and local service providers. We facilitate bookings but do not directly provide accommodation, transport, or activities. Prices shown in the app are indicative and may vary based on availability and season. Final pricing is confirmed via WhatsApp before payment.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>3. Bookings & Payments</Text>
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          All bookings are confirmed via WhatsApp. Payment is made directly to Skyrol or to service providers as indicated. For accommodations marked "Flexible," payment is made directly to the property owner on arrival. Cancellation policies vary by service and will be communicated at booking time.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>4. Packs</Text>
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          Pack prices represent bundled savings compared to individual service pricing. Pack contents and pricing are subject to change. Once a pack is confirmed and paid, individual services within the pack cannot be partially refunded.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>5. Liability</Text>
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          Skyrol is not liable for service quality delivered by third-party providers. We vet our partners carefully but cannot guarantee every interaction. For any issues during your trip, contact our 24/7 assistance line and we will mediate on your behalf.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>6. User Conduct</Text>
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          You agree to provide accurate personal information and to treat service providers with respect. Skyrol reserves the right to refuse service to anyone who violates these terms or engages in abusive behavior toward our team or partners.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>7. Contact</Text>
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          For questions about these terms, contact us via WhatsApp or email at hello@skyrol.com.
        </Text>

        <View style={{ height: 60 }} />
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
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 17, fontFamily: Fonts.heading.semiBold },
  scroll: { flex: 1 },
  content: { paddingHorizontal: 24 },
  updated: { fontSize: 12, fontFamily: Fonts.body.regular, marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontFamily: Fonts.heading.semiBold, marginTop: 20, marginBottom: 8 },
  body: { fontSize: 14, fontFamily: Fonts.body.regular, lineHeight: 22 },
});
