import type { Lang } from './i18n';

export type LegalContent = {
  title: string;
  updated: string;
  intro?: string;
  sections: { title: string; body: string }[];
};

export const termsContent: Record<Lang, LegalContent> = {
  en: {
    title: 'Terms & Conditions',
    updated: 'Last updated: April 2026',
    sections: [
      {
        title: '1. Acceptance of Terms',
        body: 'By using the Skyrol mobile application or website, you agree to these Terms & Conditions. Skyrol is a travel concierge service for Bali, Indonesia. We connect travelers with local service providers for accommodation, transport, activities, and administrative services.',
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
  },
  fr: {
    title: 'Conditions générales',
    updated: 'Dernière mise à jour : avril 2026',
    sections: [
      {
        title: '1. Acceptation des conditions',
        body: "En utilisant l'application ou le site Skyrol, vous acceptez ces conditions générales. Skyrol est un service de conciergerie de voyage pour Bali, Indonésie. Nous mettons en relation les voyageurs avec des prestataires locaux pour l'hébergement, le transport, les activités et les démarches administratives.",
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
  },
};

export const privacyContent: Record<Lang, LegalContent> = {
  en: {
    title: 'Privacy Policy',
    updated: 'Last updated: April 2026',
    sections: [
      {
        title: '1. Information We Collect',
        body: 'We collect the information you provide directly: name, email, WhatsApp number, and travel dates when you book through Skyrol. We also collect technical data (device type, app version, crash logs) to keep the app working smoothly.',
      },
      {
        title: '2. How We Use Your Data',
        body: 'Your data is used to confirm bookings, coordinate with service providers, send booking updates, and respond to your questions. We do not sell your personal information to third parties.',
      },
      {
        title: '3. Data Sharing',
        body: 'We share minimum-necessary data with the local providers fulfilling your booking (e.g. a villa owner needs your arrival date). We use Supabase for data storage and may use analytics providers that do not receive personal identifiers.',
      },
      {
        title: '4. Data Retention',
        body: 'Booking data is retained for 2 years for accounting and dispute resolution. You can request deletion of your account and personal data at any time by emailing hello@skyrol.com.',
      },
      {
        title: '5. Your Rights',
        body: 'Under GDPR and similar regulations, you have the right to access, correct, export, or delete your personal data. Contact hello@skyrol.com to exercise these rights.',
      },
      {
        title: '6. Cookies & Tracking',
        body: 'The Skyrol app uses minimal local storage to remember your preferences (language, notification settings). The website uses only essential cookies. We do not use advertising trackers.',
      },
      {
        title: '7. Contact',
        body: 'For privacy questions, contact us at hello@skyrol.com.',
      },
    ],
  },
  fr: {
    title: 'Politique de confidentialité',
    updated: 'Dernière mise à jour : avril 2026',
    sections: [
      {
        title: '1. Informations collectées',
        body: "Nous collectons les informations que vous fournissez directement : nom, email, numéro WhatsApp et dates de voyage lors de votre réservation via Skyrol. Nous collectons également des données techniques (type d'appareil, version de l'app, journaux de plantage) pour maintenir l'app en bon état de fonctionnement.",
      },
      {
        title: '2. Utilisation de vos données',
        body: "Vos données sont utilisées pour confirmer les réservations, coordonner avec les prestataires, envoyer des mises à jour de réservation et répondre à vos questions. Nous ne vendons pas vos informations personnelles à des tiers.",
      },
      {
        title: '3. Partage des données',
        body: "Nous partageons les données strictement nécessaires avec les prestataires locaux qui exécutent votre réservation (par ex. un propriétaire de villa a besoin de votre date d'arrivée). Nous utilisons Supabase pour le stockage et pouvons utiliser des fournisseurs d'analytics qui ne reçoivent pas d'identifiants personnels.",
      },
      {
        title: '4. Conservation des données',
        body: "Les données de réservation sont conservées pendant 2 ans pour la comptabilité et le règlement des litiges. Vous pouvez demander la suppression de votre compte et de vos données personnelles à tout moment en écrivant à hello@skyrol.com.",
      },
      {
        title: '5. Vos droits',
        body: "Dans le cadre du RGPD et des réglementations similaires, vous avez le droit d'accéder, corriger, exporter ou supprimer vos données personnelles. Contactez hello@skyrol.com pour exercer ces droits.",
      },
      {
        title: '6. Cookies & suivi',
        body: "L'app Skyrol utilise un stockage local minimal pour mémoriser vos préférences (langue, notifications). Le site utilise uniquement des cookies essentiels. Nous n'utilisons pas de traceurs publicitaires.",
      },
      {
        title: '7. Contact',
        body: "Pour toute question sur la confidentialité, contactez-nous à hello@skyrol.com.",
      },
    ],
  },
};
