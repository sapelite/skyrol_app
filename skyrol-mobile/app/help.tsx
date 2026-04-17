import { View, Text, ScrollView, StyleSheet, Pressable, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/constants/useTheme';
import { useTranslation } from '@/constants/i18n';
import { Fonts } from '@/constants/fonts';
import { Colors } from '@/constants/theme';

const FAQ_EN = [
  { q: 'How do I book a service?', a: 'Browse services in the Services tab, select what you need, adjust durations, then tap Checkout. Your booking is finalized via WhatsApp — we confirm everything within 2 hours.' },
  { q: 'How does payment work?', a: "After checkout, we'll send you payment details via WhatsApp. We accept bank transfers and online payments. For accommodations marked 'Flexible,' you pay the property owner directly on arrival." },
  { q: 'Can I cancel or modify a booking?', a: 'Yes! Message us on WhatsApp and we\'ll handle changes. Free cancellation is available up to 48 hours before the service date for most services.' },
  { q: 'What are Packs?', a: 'Packs are curated bundles that save you money compared to booking services individually. They include multiple services at a discounted price with added perks.' },
  { q: 'Is the e-SIM compatible with my phone?', a: 'Most modern smartphones support e-SIM (iPhone XS and later, recent Samsung Galaxy, Google Pixel). Check your phone settings for e-SIM support before ordering.' },
  { q: 'Do I need a visa for Bali?', a: 'Most nationalities can get a 30-day visa on arrival (VOA) for ~$35. For 60+ days, we handle the extension paperwork. We\'ll advise the best option based on your trip length.' },
  { q: 'Is the scooter rental insured?', a: 'Basic insurance is included with every scooter rental. For comprehensive coverage, add our Insurance service which covers scooter accidents up to €100,000.' },
  { q: 'What if I have an issue during my trip?', a: 'If you have our 24/7 Assistance service, message us anytime on WhatsApp. We respond within 2 hours and can help with emergencies, translations, recommendations, and more.' },
  { q: 'Do you offer refunds?', a: 'Refund policies depend on the service and timing. Contact us via WhatsApp to discuss your situation — we always try to find a fair solution.' },
  { q: 'Can I use the app offline?', a: 'The app works offline for browsing services and managing your cart. Internet is needed for checkout (WhatsApp redirect) and loading images.' },
];

const FAQ_FR = [
  { q: 'Comment réserver un service ?', a: "Parcourez les services dans l'onglet Services, sélectionnez ce qu'il vous faut, ajustez les durées, puis appuyez sur Commander. Votre réservation est finalisée via WhatsApp — on confirme tout en moins de 2 heures." },
  { q: 'Comment fonctionne le paiement ?', a: "Après la commande, on vous envoie les détails de paiement via WhatsApp. On accepte les virements bancaires et paiements en ligne. Pour les hébergements marqués 'Flexible', vous payez le propriétaire directement sur place." },
  { q: 'Puis-je annuler ou modifier une réservation ?', a: "Oui ! Envoyez-nous un message sur WhatsApp et on s'en charge. L'annulation gratuite est disponible jusqu'à 48h avant la date du service pour la plupart des services." },
  { q: 'Que sont les Packs ?', a: "Les Packs sont des offres groupées qui vous font économiser par rapport à la réservation individuelle. Ils incluent plusieurs services à prix réduit avec des avantages supplémentaires." },
  { q: "L'e-SIM est-elle compatible avec mon téléphone ?", a: "La plupart des smartphones récents supportent l'e-SIM (iPhone XS et après, Samsung Galaxy récents, Google Pixel). Vérifiez dans les réglages de votre téléphone avant de commander." },
  { q: 'Ai-je besoin d\'un visa pour Bali ?', a: "La plupart des nationalités peuvent obtenir un visa à l'arrivée (VOA) pour ~35$. Pour 60+ jours, on gère les formalités d'extension. On vous conseille la meilleure option selon la durée de votre séjour." },
  { q: 'La location de scooter est-elle assurée ?', a: "Une assurance basique est incluse avec chaque location de scooter. Pour une couverture complète, ajoutez notre service Assurance qui couvre les accidents de scooter jusqu'à 100 000€." },
  { q: "Que faire si j'ai un problème pendant mon voyage ?", a: "Si vous avez notre service Assistance 24/7, contactez-nous à tout moment sur WhatsApp. On répond en moins de 2 heures pour les urgences, traductions, recommandations, et plus." },
  { q: 'Proposez-vous des remboursements ?', a: "Les politiques de remboursement dépendent du service et du timing. Contactez-nous via WhatsApp pour discuter de votre situation — on cherche toujours une solution équitable." },
  { q: "L'application fonctionne-t-elle hors ligne ?", a: "L'app fonctionne hors ligne pour parcourir les services et gérer votre panier. Internet est nécessaire pour la commande (redirection WhatsApp) et le chargement des images." },
];

export default function HelpScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const theme = useTheme();
  const { t, lang } = useTranslation();
  const faqs = lang === 'fr' ? FAQ_FR : FAQ_EN;

  return (
    <View style={[styles.screen, { backgroundColor: theme.bg, paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={theme.text} />
        </Pressable>
        <Text style={[styles.headerTitle, { color: theme.text }]}>{t('helpTitle')}</Text>
        <View style={styles.backBtn} />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Contact card */}
        <Pressable
          onPress={() => Linking.openURL('https://wa.me/33600000000')}
          style={[styles.contactCard, { backgroundColor: '#25D366' }]}>
          <Ionicons name="logo-whatsapp" size={24} color="#FFFFFF" />
          <View style={styles.contactText}>
            <Text style={styles.contactTitle}>{lang === 'fr' ? 'Besoin d\'aide ?' : 'Need help?'}</Text>
            <Text style={styles.contactSub}>{lang === 'fr' ? 'Réponse sous 2 heures' : 'We reply within 2 hours'}</Text>
          </View>
          <Ionicons name="arrow-forward" size={20} color="rgba(255,255,255,0.7)" />
        </Pressable>

        {/* FAQ */}
        <Text style={[styles.faqHeading, { color: theme.text }]}>
          {lang === 'fr' ? 'Questions fréquentes' : 'Frequently asked questions'}
        </Text>

        {faqs.map((faq, i) => (
          <View key={i} style={[styles.faqCard, { backgroundColor: theme.card, borderColor: theme.separator }]}>
            <View style={styles.faqQ}>
              <Ionicons name="help-circle" size={18} color={Colors.coral[500]} />
              <Text style={[styles.faqQText, { color: theme.text }]}>{faq.q}</Text>
            </View>
            <Text style={[styles.faqA, { color: theme.textSecondary }]}>{faq.a}</Text>
          </View>
        ))}

        {/* Email fallback */}
        <View style={[styles.emailCard, { backgroundColor: theme.card, borderColor: theme.separator }]}>
          <Ionicons name="mail-outline" size={20} color={theme.textMuted} />
          <View style={styles.emailText}>
            <Text style={[styles.emailLabel, { color: theme.textMuted }]}>
              {lang === 'fr' ? 'Vous pouvez aussi nous écrire' : 'You can also email us'}
            </Text>
            <Text style={[styles.emailAddr, { color: theme.text }]}>hello@skyrol.com</Text>
          </View>
        </View>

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
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderRadius: 16,
    gap: 14,
    marginBottom: 28,
  },
  contactText: { flex: 1 },
  contactTitle: { fontSize: 16, fontFamily: Fonts.heading.semiBold, color: '#FFFFFF' },
  contactSub: { fontSize: 13, fontFamily: Fonts.body.regular, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  faqHeading: { fontSize: 18, fontFamily: Fonts.heading.semiBold, marginBottom: 14 },
  faqCard: {
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
  },
  faqQ: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 8 },
  faqQText: { fontSize: 15, fontFamily: Fonts.body.semiBold, flex: 1, lineHeight: 21 },
  faqA: { fontSize: 14, fontFamily: Fonts.body.regular, lineHeight: 21, paddingLeft: 28 },
  emailCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 18,
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 14,
  },
  emailText: { flex: 1 },
  emailLabel: { fontSize: 13, fontFamily: Fonts.body.regular },
  emailAddr: { fontSize: 15, fontFamily: Fonts.body.semiBold, marginTop: 2 },
});
