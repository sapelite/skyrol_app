import { PackId } from '@/types';

type PackContent = {
  name: string;
  description: string;
  features: string[];
};

const PACK_CONTENT: Record<'en' | 'fr', Record<PackId, PackContent>> = {
  en: {
    'kit-base': {
      name: 'Kit de Base',
      description: 'Visa, E-SIM and Scooter bundled with 15% off plus exclusive perks',
      features: [
        'Visa + E-SIM + Scooter included',
        '15% discount vs à la carte',
        'No 15€ service fee',
        'Airport pickup offered',
        'Priority handling on your request',
        'Essential Guide unlocked',
      ],
    },
    entrepreneur: {
      name: 'Entrepreneur & Influencer',
      description: 'A tailored offer for creators and entrepreneurs building in Bali',
      features: [
        "We're still shaping the offer",
        'Tell us about your project',
        "We'll send a personalized proposal",
        'Premium villa, network access & more',
      ],
    },
    family: {
      name: 'Groups & Families',
      description: 'Organized trips and bookings for larger groups',
      features: [
        'Full trip planning for groups',
        'Accommodation and activities for many people',
        'Fill out the form, we reach out on WhatsApp',
        'Pricing adapted to your group and needs',
      ],
    },
    expat: {
      name: 'Expats',
      description: 'Tailored guidance and organization for moving to Bali',
      features: [
        'Advice based on your project, budget and profile',
        'Long-term visa assistance',
        'Housing, banking, local setup',
        'Personal on-the-ground support',
      ],
    },
  },
  fr: {
    'kit-base': {
      name: 'Kit de Base',
      description: 'Visa, E-SIM et Scooter groupés avec 15% de réduction et des avantages exclusifs',
      features: [
        'Visa + E-SIM + Scooter inclus',
        '15% de réduction vs à la carte',
        'Pas de frais de service de 15€',
        'Transfert aéroport offert',
        'Traitement prioritaire de votre demande',
        'Guide Essentiel débloqué',
      ],
    },
    entrepreneur: {
      name: 'Entrepreneur & Influenceur',
      description: 'Une offre sur mesure pour les créateurs et entrepreneurs à Bali',
      features: [
        "L'offre est encore en cours de construction",
        'Parlez-nous de votre projet',
        'Nous vous envoyons une proposition personnalisée',
        'Villa premium, accès réseau et plus',
      ],
    },
    family: {
      name: 'Groupes & Familles',
      description: 'Voyages organisés et réservations pour les plus grands groupes',
      features: [
        'Organisation complète pour les groupes',
        'Hébergement et activités pour plusieurs personnes',
        'Remplissez le formulaire, on vous contacte sur WhatsApp',
        'Tarifs adaptés à votre groupe et vos besoins',
      ],
    },
    expat: {
      name: 'Expats',
      description: "Accompagnement et organisation sur mesure pour votre installation à Bali",
      features: [
        'Conseils adaptés à votre projet, budget et profil',
        'Assistance visa longue durée',
        'Logement, banque, installation locale',
        'Accompagnement personnel sur place',
      ],
    },
  },
};

export function getPackContent(id: PackId, lang: 'en' | 'fr'): PackContent {
  return PACK_CONTENT[lang]?.[id] ?? PACK_CONTENT.en[id];
}
