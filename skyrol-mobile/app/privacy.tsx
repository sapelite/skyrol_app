import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/constants/useTheme';
import { useTranslation } from '@/constants/i18n';
import { Fonts } from '@/constants/fonts';

const PRIVACY_EN = {
  updated: 'Last updated: April 2026',
  sections: [
    {
      title: '1. Data We Collect',
      body: 'Skyrol collects minimal personal data. Your profile information (name, email, phone number) is stored locally on your device using AsyncStorage. We do not have a backend server that stores your personal data. When you complete a checkout, your information is shared via WhatsApp to process your booking.',
    },
    {
      title: '2. How We Use Your Data',
      body: 'Your personal information is used solely to process bookings and communicate with you about your trip. We do not sell, rent, or share your data with third parties for marketing purposes. Service providers receive only the information necessary to fulfill your booking.',
    },
    {
      title: '3. Local Storage',
      body: 'Your preferences (language, currency, dark mode, notification settings) and cart data are stored locally on your device. This data is never transmitted to external servers. You can clear all local data by uninstalling the app.',
    },
    {
      title: '4. Third-Party Services',
      body: "The app uses WhatsApp for booking confirmation and communication. When you initiate a checkout, you are redirected to WhatsApp with a pre-filled message containing your booking details. WhatsApp's own privacy policy applies to messages sent through their platform.",
    },
    {
      title: '5. Analytics',
      body: 'We may collect anonymous usage analytics (screens viewed, features used) to improve the app experience. This data cannot be linked to your identity and contains no personal information.',
    },
    {
      title: '6. Your Rights',
      body: "You can delete all your local data at any time by clearing the app's storage or uninstalling. For any data shared via WhatsApp bookings, contact us at hello@skyrol.com to request deletion. Under GDPR, you have the right to access, correct, or delete your personal data.",
    },
    {
      title: '7. Contact',
      body: 'For privacy-related questions, contact hello@skyrol.com or reach us via WhatsApp.',
    },
  ],
};

const PRIVACY_FR = {
  updated: 'Dernière mise à jour : avril 2026',
  sections: [
    {
      title: '1. Données collectées',
      body: "Skyrol collecte un minimum de données personnelles. Vos informations de profil (nom, email, téléphone) sont stockées localement sur votre appareil via AsyncStorage. Nous n'avons pas de serveur backend qui stocke vos données personnelles. Lors d'une commande, vos informations sont transmises via WhatsApp pour traiter votre réservation.",
    },
    {
      title: '2. Utilisation de vos données',
      body: "Vos informations personnelles sont utilisées uniquement pour traiter les réservations et communiquer avec vous à propos de votre voyage. Nous ne vendons, ne louons ni ne partageons vos données avec des tiers à des fins marketing. Les prestataires ne reçoivent que les informations nécessaires pour honorer votre réservation.",
    },
    {
      title: '3. Stockage local',
      body: "Vos préférences (langue, devise, mode sombre, notifications) et les données du panier sont stockées localement sur votre appareil. Ces données ne sont jamais transmises à des serveurs externes. Vous pouvez effacer toutes les données locales en désinstallant l'application.",
    },
    {
      title: '4. Services tiers',
      body: "L'app utilise WhatsApp pour la confirmation et la communication des réservations. Lorsque vous passez commande, vous êtes redirigé vers WhatsApp avec un message pré-rempli contenant les détails de votre réservation. La politique de confidentialité de WhatsApp s'applique aux messages envoyés via leur plateforme.",
    },
    {
      title: '5. Analytique',
      body: "Nous pouvons collecter des statistiques d'utilisation anonymes (écrans consultés, fonctionnalités utilisées) pour améliorer l'expérience. Ces données ne peuvent pas être liées à votre identité et ne contiennent aucune information personnelle.",
    },
    {
      title: '6. Vos droits',
      body: "Vous pouvez supprimer toutes vos données locales à tout moment en vidant le stockage de l'app ou en la désinstallant. Pour toute donnée partagée via WhatsApp, contactez-nous à hello@skyrol.com pour demander la suppression. Conformément au RGPD, vous avez le droit d'accéder, corriger ou supprimer vos données personnelles.",
    },
    {
      title: '7. Contact',
      body: "Pour toute question relative à la confidentialité, contactez hello@skyrol.com ou joignez-nous via WhatsApp.",
    },
  ],
};

export default function PrivacyScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { t, lang } = useTranslation();
  const content = lang === 'fr' ? PRIVACY_FR : PRIVACY_EN;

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
        <Text style={[styles.updated, { color: theme.textMuted }]}>{content.updated}</Text>

        {content.sections.map((section, i) => (
          <View key={i}>
            <Text style={[styles.sectionTitle, { color: theme.text }]}>{section.title}</Text>
            <Text style={[styles.body, { color: theme.textSecondary }]}>{section.body}</Text>
          </View>
        ))}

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
