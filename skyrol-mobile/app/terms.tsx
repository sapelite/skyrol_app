import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/constants/useTheme';
import { useTranslation } from '@/constants/i18n';
import { Fonts } from '@/constants/fonts';

const TERMS_EN = {
  updated: 'Last updated: April 2026',
  sections: [
    {
      title: '1. Acceptance of Terms',
      body: 'By using the Skyrol mobile application, you agree to these Terms & Conditions. Skyrol is a travel concierge service for Bali, Indonesia. We connect travelers with local service providers for accommodation, transport, activities, and administrative services.',
    },
    {
      title: '2. Services',
      body: 'Skyrol acts as an intermediary between you and local service providers. We facilitate bookings but do not directly provide accommodation, transport, or activities. Prices shown in the app are indicative and may vary based on availability and season. Final pricing is confirmed via WhatsApp before payment.',
    },
    {
      title: '3. Bookings & Payments',
      body: 'All bookings are confirmed via WhatsApp. Payment is made directly to Skyrol or to service providers as indicated. For accommodations marked "Flexible," payment is made directly to the property owner on arrival. Cancellation policies vary by service and will be communicated at booking time.',
    },
    {
      title: '4. Packs',
      body: 'Pack prices represent bundled savings compared to individual service pricing. Pack contents and pricing are subject to change. Once a pack is confirmed and paid, individual services within the pack cannot be partially refunded.',
    },
    {
      title: '5. Liability',
      body: 'Skyrol is not liable for service quality delivered by third-party providers. We vet our partners carefully but cannot guarantee every interaction. For any issues during your trip, contact our 24/7 assistance line and we will mediate on your behalf.',
    },
    {
      title: '6. User Conduct',
      body: 'You agree to provide accurate personal information and to treat service providers with respect. Skyrol reserves the right to refuse service to anyone who violates these terms or engages in abusive behavior toward our team or partners.',
    },
    {
      title: '7. Contact',
      body: 'For questions about these terms, contact us via WhatsApp or email at hello@skyrol.com.',
    },
  ],
};

const TERMS_FR = {
  updated: 'Dernière mise à jour : avril 2026',
  sections: [
    {
      title: '1. Acceptation des conditions',
      body: "En utilisant l'application Skyrol, vous acceptez ces conditions générales. Skyrol est un service de conciergerie de voyage pour Bali, Indonésie. Nous mettons en relation les voyageurs avec des prestataires locaux pour l'hébergement, le transport, les activités et les démarches administratives.",
    },
    {
      title: '2. Services',
      body: "Skyrol agit en tant qu'intermédiaire entre vous et les prestataires locaux. Nous facilitons les réservations mais ne fournissons pas directement l'hébergement, le transport ou les activités. Les prix affichés dans l'app sont indicatifs et peuvent varier selon la disponibilité et la saison. Le prix final est confirmé via WhatsApp avant paiement.",
    },
    {
      title: '3. Réservations & paiements',
      body: "Toutes les réservations sont confirmées via WhatsApp. Le paiement est effectué directement à Skyrol ou aux prestataires comme indiqué. Pour les hébergements marqués « Flexible », le paiement se fait directement au propriétaire à l'arrivée. Les politiques d'annulation varient selon le service et sont communiquées au moment de la réservation.",
    },
    {
      title: '4. Packs',
      body: "Les prix des Packs représentent des économies par rapport aux services individuels. Le contenu et les prix des packs peuvent évoluer. Une fois un pack confirmé et payé, les services individuels à l'intérieur du pack ne peuvent pas faire l'objet d'un remboursement partiel.",
    },
    {
      title: '5. Responsabilité',
      body: "Skyrol n'est pas responsable de la qualité des services fournis par les prestataires tiers. Nous sélectionnons soigneusement nos partenaires mais ne pouvons pas garantir chaque interaction. En cas de problème pendant votre voyage, contactez notre ligne d'assistance 24/7 et nous interviendrons pour vous.",
    },
    {
      title: '6. Conduite utilisateur',
      body: "Vous vous engagez à fournir des informations personnelles exactes et à traiter les prestataires avec respect. Skyrol se réserve le droit de refuser le service à toute personne qui viole ces conditions ou adopte un comportement abusif envers notre équipe ou nos partenaires.",
    },
    {
      title: '7. Contact',
      body: "Pour toute question sur ces conditions, contactez-nous via WhatsApp ou par email à hello@skyrol.com.",
    },
  ],
};

export default function TermsScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { t, lang } = useTranslation();
  const content = lang === 'fr' ? TERMS_FR : TERMS_EN;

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
