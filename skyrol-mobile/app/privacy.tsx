import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/constants/useTheme';
import { useTranslation } from '@/constants/i18n';
import { Fonts } from '@/constants/fonts';

export default function PrivacyScreen() {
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
        <Text style={[styles.headerTitle, { color: theme.text }]}>{t('privacyTitle')}</Text>
        <View style={styles.backBtn} />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={[styles.updated, { color: theme.textMuted }]}>Last updated: April 2026</Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>1. Data We Collect</Text>
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          Skyrol collects minimal personal data. Your profile information (name, email, phone number) is stored locally on your device using AsyncStorage. We do not have a backend server that stores your personal data. When you complete a checkout, your information is shared via WhatsApp to process your booking.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>2. How We Use Your Data</Text>
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          Your personal information is used solely to process bookings and communicate with you about your trip. We do not sell, rent, or share your data with third parties for marketing purposes. Service providers receive only the information necessary to fulfill your booking.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>3. Local Storage</Text>
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          Your preferences (language, currency, dark mode, notification settings) and cart data are stored locally on your device. This data is never transmitted to external servers. You can clear all local data by uninstalling the app.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>4. Third-Party Services</Text>
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          The app uses WhatsApp for booking confirmation and communication. When you initiate a checkout, you are redirected to WhatsApp with a pre-filled message containing your booking details. WhatsApp's own privacy policy applies to messages sent through their platform.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>5. Analytics</Text>
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          We may collect anonymous usage analytics (screens viewed, features used) to improve the app experience. This data cannot be linked to your identity and contains no personal information.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>6. Your Rights</Text>
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          You can delete all your local data at any time by clearing the app's storage or uninstalling. For any data shared via WhatsApp bookings, contact us at hello@skyrol.com to request deletion. Under GDPR, you have the right to access, correct, or delete your personal data.
        </Text>

        <Text style={[styles.sectionTitle, { color: theme.text }]}>7. Contact</Text>
        <Text style={[styles.body, { color: theme.textSecondary }]}>
          For privacy-related questions, contact hello@skyrol.com or reach us via WhatsApp.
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
