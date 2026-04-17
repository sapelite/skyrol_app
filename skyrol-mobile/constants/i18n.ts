import { useProfileStore } from '@/store/profileStore';

const translations = {
  en: {
    // Tabs
    services: 'Services',
    packs: 'Packs',
    guide: 'Guide',
    profile: 'Profile',

    // Services screen
    servicesHeroTitle: 'What do you need for your trip?',
    servicesHeroSub: 'Pick services à la carte. We handle everything.',
    essentials: 'Essentials',
    selected: 'selected',
    customizeTitle: 'Customize your trip',
    customizeSub: 'Adjust durations and options',
    viewCart: 'View cart',
    quote: 'Quote',

    // Guide lock
    guideLockedTitle: 'Essential Guide is locked',
    guideLockedBody: 'Add at least 3 services or pick a pack to unlock the Essential Guide for 10€.',
    lockedUnlockAt: 'Unlocks at {n} services',

    // Packs screen
    packsHeroTitle: 'Save with a Pack',
    packsHeroSub: "Curated bundles with exclusive perks you can't get separately",
    exclusivePerks: 'Exclusive perks',
    bestPrices: 'Best prices',
    allInOne: 'All-in-one',
    packHelp: "Not sure which pack? Complete checkout and we'll recommend the best option for your trip.",

    // Guide screen
    guideHeroTitle: 'Free tips for your trip',
    guideHeroSub: 'Everything you need to know before going to Bali',
    guideCta: 'Get the complete guide',
    guideCtaSub: '50+ pages of tips, maps & hidden spots',

    // Profile screen
    setUpProfile: 'Set up your profile',
    profileSubEmpty: 'Name, email & phone for faster checkout',
    tapToEdit: 'Tap to edit',
    yourDetails: 'Your details',
    savedLocally: 'Saved locally on your device',
    fullName: 'Full name',
    email: 'Email',
    phone: 'Phone',
    cancel: 'Cancel',
    save: 'Save',
    nextAdventure: 'Your next adventure starts here',
    yourBookings: 'Your bookings',
    noBookings: 'No bookings yet',
    noBookingsSub: 'Complete a checkout to see your bookings here',
    settings: 'Settings',
    notifications: 'Notifications',
    language: 'Language',
    currency: 'Currency',
    darkMode: 'Dark mode',
    support: 'Support',
    helpFaq: 'Help & FAQ',
    terms: 'Terms & Conditions',
    privacy: 'Privacy Policy',
    rateSkyrol: 'Rate Skyrol',
    whySkyrol: 'Why Skyrol',
    secureBooking: 'Secure Booking',
    secureBookingSub: 'Confirmed via WhatsApp',
    fastResponse: 'Fast Response',
    fastResponseSub: 'Reply within 2 hours',
    travelers: 'Travelers',
    trustedCommunity: 'Trusted community',
    enFrSupport: 'EN & FR Support',
    bilingualTeam: 'Bilingual team',
    rating: 'Rating',
    response: 'Response',
    contactWhatsApp: 'Contact us on WhatsApp',
    tagline: 'Travel in one click',

    // Guide tips
    bestTimeTitle: 'Best time to visit',
    bestTimeBody: 'Dry season runs April to October: less rain, lower humidity, perfect for beaches and temples. Peak crowds in July-August. Shoulder months (April, May, Sept) are ideal.',
    currencyTitle: 'Currency & payments',
    currencyBody: 'Indonesian Rupiah (IDR). 1€ ≈ 17,000 IDR. Always carry cash for warungs and small shops. Wise or Revolut cards save you 3-5% on conversion fees.',
    gettingAroundTitle: 'Getting around',
    gettingAroundBody: 'Rent a scooter (5€/day) for freedom, or hire a driver (55€/day) for comfort. Grab app works for short rides. Traffic in Seminyak/Canggu is heavy 4-7pm.',
    safetyTitle: 'Safety tips',
    safetyBody: "Bali is safe for tourists. Wear a helmet on scooters, drink bottled water, use reef-safe sunscreen. Avoid monkeys with food, they'll grab it.",
    templeTitle: 'Temple etiquette',
    templeBody: 'Cover shoulders and knees (sarong provided at most temples). Remove shoes before entering. Walk clockwise. Photography is usually allowed but be respectful.',
    foodTitle: 'Must-try food',
    foodBody: 'Nasi goreng (fried rice), babi guling (suckling pig), sate lilit (fish satay), lawar (minced meat salad). Street warungs serve the most authentic food for 1-3€.',
    simTitle: 'SIM & internet',
    simBody: 'Get an e-SIM before arrival (20€ with Skyrol). WiFi is reliable in cafes and co-working spaces. Telkomsel has the best 4G coverage across the island.',
    hiddenGemsTitle: 'Hidden gems',
    hiddenGemsBody: 'Skip the tourist traps. Sidemen for rice terraces without crowds, Amed for snorkeling, Munduk for waterfalls, Uluwatu cliff-side warungs for sunset views.',

    // Services
    esim: 'E-SIM',
    blueCard: 'Blue Card',
    visa: 'Visa',
    scooter: 'Scooter',
    driverGuide: 'Driver / Guide',
    villaHotel: 'Villa / Hotel',
    insurance: 'Insurance',
    assistance: '24/7 Assistance',
    essentialGuide: 'Essential Guide',
    airportPickup: 'Airport Pickup',

    // Visa selector
    visaTitle: 'Visa type',
    days: 'days',
    onArrival: 'On arrival',

    // Checkout
    checkoutTitle: 'Checkout',
    tripDetails: 'Trip details',
    personalInfo: 'Personal info',
    review: 'Review',
    tripSummary: 'Trip summary',
    servicesLabel: 'services',
    arrivalDate: 'Arrival date',
    departureDate: 'Departure date',
    nightsInBali: 'nights in Bali',
    next: 'Next',
    sendViaWhatsApp: 'Send via WhatsApp',
    back: 'Back',

    // Cart
    yourCart: 'Your cart',
    emptyCart: 'Your cart is empty',
    emptyCartSub: 'Add services or packs to get started',
    browseServices: 'Browse services',
    browsePacks: 'Browse packs',
    orderSummary: 'Order summary',
    pack: 'Pack',
    total: 'Total',
    checkout: 'Checkout',
    clearCart: 'Clear cart',
    flexible: 'Flexible',
    customQuote: 'Custom quote',
    from: 'from',

    // Pack suggestion
    saveWithPack: 'Save with a pack!',
    saveWithPackSub: 'You selected multiple services. Check our packs for the best price.',
    viewPacks: 'View packs',
    maybeLater: 'Maybe later',

    // Legal
    termsTitle: 'Terms & Conditions',
    privacyTitle: 'Privacy Policy',
    helpTitle: 'Help & FAQ',

    // Auth
    signIn: 'Sign in',
    signUp: 'Sign up',
    signOut: 'Sign out',
    welcomeBack: 'Welcome back',
    createAccount: 'Create your account',
    authSubIn: 'Sign in to access your bookings and trip history',
    authSubUp: 'One account for all your Bali trips',
    password: 'Password',
    passwordHint: 'At least 6 characters',
    haveAccount: 'Already have an account?',
    noAccount: "Don't have an account?",
    authError: 'Something went wrong',
    invalidEmail: 'Please enter a valid email',
    shortPassword: 'Password must be at least 6 characters',
    checkEmail: 'Check your email',
    checkEmailSub: 'We sent you a confirmation link. Tap it to activate your account.',
    continue: 'Continue',
    signOutConfirm: 'Sign out of Skyrol?',
    loginWhy: 'Optional. Keep your trips in one place.',
    loginWhyBullet1: 'Booking history across trips',
    loginWhyBullet2: 'Live WhatsApp status updates',
    loginWhyBullet3: 'Save profile for one-tap checkout',
    signInCta: 'Sign in',
    signUpCta: 'Create account',
    keepBrowsing: 'Keep browsing',
    signInToTrack: 'Sign in to track your bookings',
    signInOptional: "It's optional. You can book without an account.",
    bookingOn: 'Booked on',
    pending: 'Pending',
    confirmed: 'Confirmed',
    cancelled: 'Cancelled',
    completed: 'Completed',
    bookingDetails: 'Booking details',
    travelDates: 'Travel dates',
    groupSize: 'Group size',
    contactInfo: 'Contact',
    orderItems: 'Items',
    people: 'people',
    person: 'person',
    cancelBooking: 'Cancel booking',
    cancelBookingConfirm: 'Cancel this booking? This cannot be undone.',
    keepBooking: 'Keep booking',
    bookingCancelled: 'Booking cancelled',
    notFound: 'Not found',
    bookingNotFound: 'This booking no longer exists.',

    // Checkout page
    completeBooking: 'Complete your booking',
    yourBaliTrip: 'Your Bali trip',
    servicesSelected: 'services selected',
    personalDetails: 'Personal details',
    selectArrivalDate: 'Select arrival date',
    selectDepartureDate: 'Select departure date',
    bookViaWhatsApp: 'Book via WhatsApp',
    saving: 'Saving…',
    secureConfirmed: 'Secure · Confirmed within 2 hours',

    // Cart misc
    soloTrip: 'Solo trip',
    groupOf: 'Group of',
    service: 'service',

    // Approximate pricing
    approxNotice: 'Airport pickup starts at 10€. Final price depends on your villa location, confirmed on WhatsApp.',
    approxShort: 'Estimated',
    serviceFee: 'Service fee',
    serviceFeeWaived: 'Offered with Kit de Base',

    // Cart confirmations
    clearCartConfirm: 'Remove all items?',

    // Pack card
    showLess: 'Show less',
    showMore: 'more',
    personalizedQuote: "We'll reach out with a personalized quote",

    // Service detail sheet
    whatsIncluded: "What's included",
    addToCart: 'Add to cart',
    removeFromCart: 'Remove from cart',

    // Offline / errors
    offlineMessage: 'You are offline',
    notificationsPermissionDenied: 'Enable notifications in your system settings to get booking updates.',
    retry: 'Retry',
    somethingWrong: 'Something went wrong',

    // Onboarding
    onboardingSkip: 'Skip',
    onboardingGetStarted: 'Get started',
    onboardingNext: 'Next',
    onboardingTitle1: 'Welcome to Skyrol',
    onboardingSub1: 'Your Bali trip, organized in minutes. We handle the logistics so you enjoy the adventure.',
    onboardingTitle2: 'Pick. Customize. Go.',
    onboardingSub2: "Select the services you need, adjust durations, and we'll prepare everything before you land.",
    onboardingTitle3: 'Ready for Bali?',
    onboardingSub3: "Browse services, choose a pack, or build your own custom trip. Let's plan your adventure.",
  },
  fr: {
    // Tabs
    services: 'Services',
    packs: 'Packs',
    guide: 'Guide',
    profile: 'Profil',

    // Services screen
    servicesHeroTitle: 'De quoi avez-vous besoin ?',
    servicesHeroSub: 'Choisissez vos services à la carte. On gère tout.',
    essentials: 'Essentiels',
    selected: 'sélectionnés',
    customizeTitle: 'Personnalisez votre séjour',
    customizeSub: 'Ajustez les durées et options',
    viewCart: 'Voir le panier',
    quote: 'Devis',

    // Guide lock
    guideLockedTitle: 'Guide Essentiel verrouillé',
    guideLockedBody: 'Ajoutez au moins 3 services ou choisissez un pack pour débloquer le Guide Essentiel à 10€.',
    lockedUnlockAt: 'Débloqué à {n} services',

    // Packs screen
    packsHeroTitle: 'Économisez avec un Pack',
    packsHeroSub: "Des offres exclusives que vous ne trouverez pas à l'unité",
    exclusivePerks: 'Avantages exclusifs',
    bestPrices: 'Meilleurs prix',
    allInOne: 'Tout-en-un',
    packHelp: "Pas sûr de votre choix ? Finalisez et on vous recommande le meilleur pack pour votre voyage.",

    // Guide screen
    guideHeroTitle: 'Conseils gratuits',
    guideHeroSub: 'Tout ce que vous devez savoir avant de partir à Bali',
    guideCta: 'Obtenir le guide complet',
    guideCtaSub: '50+ pages de conseils, cartes & spots cachés',

    // Profile screen
    setUpProfile: 'Créer votre profil',
    profileSubEmpty: 'Nom, email & téléphone pour un checkout rapide',
    tapToEdit: 'Appuyez pour modifier',
    yourDetails: 'Vos informations',
    savedLocally: 'Enregistrées localement sur votre appareil',
    fullName: 'Nom complet',
    email: 'Email',
    phone: 'Téléphone',
    cancel: 'Annuler',
    save: 'Enregistrer',
    nextAdventure: 'Votre prochaine aventure commence ici',
    yourBookings: 'Vos réservations',
    noBookings: 'Aucune réservation',
    noBookingsSub: 'Finalisez un achat pour voir vos réservations ici',
    settings: 'Réglages',
    notifications: 'Notifications',
    language: 'Langue',
    currency: 'Devise',
    darkMode: 'Mode sombre',
    support: 'Assistance',
    helpFaq: 'Aide & FAQ',
    terms: 'Conditions générales',
    privacy: 'Politique de confidentialité',
    rateSkyrol: 'Noter Skyrol',
    whySkyrol: 'Pourquoi Skyrol',
    secureBooking: 'Réservation sécurisée',
    secureBookingSub: 'Confirmée via WhatsApp',
    fastResponse: 'Réponse rapide',
    fastResponseSub: 'Réponse sous 2 heures',
    travelers: 'Voyageurs',
    trustedCommunity: 'Communauté de confiance',
    enFrSupport: 'Support EN & FR',
    bilingualTeam: 'Équipe bilingue',
    rating: 'Note',
    response: 'Réponse',
    contactWhatsApp: 'Contactez-nous sur WhatsApp',
    tagline: 'Voyagez en un clic',

    // Guide tips
    bestTimeTitle: 'Meilleure période',
    bestTimeBody: "La saison sèche va d'avril à octobre : moins de pluie, humidité basse, parfait pour les plages et temples. Affluence max en juillet-août. Les mois intermédiaires (avril, mai, sept) sont idéaux.",
    currencyTitle: 'Monnaie & paiements',
    currencyBody: "Roupie indonésienne (IDR). 1€ ≈ 17 000 IDR. Gardez du cash pour les warungs et petits commerces. Les cartes Wise ou Revolut vous font économiser 3-5% sur le change.",
    gettingAroundTitle: 'Se déplacer',
    gettingAroundBody: "Louez un scooter (5€/jour) pour la liberté, ou un chauffeur (55€/jour) pour le confort. L'appli Grab fonctionne pour les courts trajets. Le trafic à Seminyak/Canggu est dense de 16h à 19h.",
    safetyTitle: 'Conseils sécurité',
    safetyBody: "Bali est sûr pour les touristes. Portez un casque en scooter, buvez de l'eau en bouteille, utilisez de la crème solaire respectueuse des récifs. Évitez les singes avec de la nourriture.",
    templeTitle: 'Étiquette temple',
    templeBody: "Couvrez épaules et genoux (sarong fourni dans la plupart des temples). Retirez vos chaussures à l'entrée. Marchez dans le sens horaire. La photo est généralement autorisée mais soyez respectueux.",
    foodTitle: 'À goûter absolument',
    foodBody: "Nasi goreng (riz frit), babi guling (cochon de lait), sate lilit (satay de poisson), lawar (salade de viande). Les warungs de rue servent la cuisine la plus authentique pour 1-3€.",
    simTitle: 'SIM & internet',
    simBody: "Prenez une e-SIM avant le départ (20€ avec Skyrol). Le WiFi est fiable dans les cafés et espaces de coworking. Telkomsel a la meilleure couverture 4G sur l'île.",
    hiddenGemsTitle: 'Spots cachés',
    hiddenGemsBody: "Évitez les pièges à touristes. Sidemen pour les rizières sans la foule, Amed pour le snorkeling, Munduk pour les cascades, Uluwatu pour les warungs sur la falaise au coucher du soleil.",

    // Services
    esim: 'E-SIM',
    blueCard: 'Blue Card',
    visa: 'Visa',
    scooter: 'Scooter',
    driverGuide: 'Chauffeur / Guide',
    villaHotel: 'Villa / Hôtel',
    insurance: 'Assurance',
    assistance: 'Assistance 24/7',
    essentialGuide: 'Guide Essentiel',
    airportPickup: 'Transfert Aéroport',

    // Visa selector
    visaTitle: 'Type de visa',
    days: 'jours',
    onArrival: "À l'arrivée",

    // Checkout
    checkoutTitle: 'Paiement',
    tripDetails: 'Détails du voyage',
    personalInfo: 'Infos personnelles',
    review: 'Confirmation',
    tripSummary: 'Résumé du voyage',
    servicesLabel: 'services',
    arrivalDate: "Date d'arrivée",
    departureDate: 'Date de départ',
    nightsInBali: 'nuits à Bali',
    next: 'Suivant',
    sendViaWhatsApp: 'Envoyer via WhatsApp',
    back: 'Retour',

    // Cart
    yourCart: 'Votre panier',
    emptyCart: 'Votre panier est vide',
    emptyCartSub: 'Ajoutez des services ou packs pour commencer',
    browseServices: 'Parcourir les services',
    browsePacks: 'Voir les packs',
    orderSummary: 'Récapitulatif',
    pack: 'Pack',
    total: 'Total',
    checkout: 'Commander',
    clearCart: 'Vider le panier',
    flexible: 'Flexible',
    customQuote: 'Sur devis',
    from: 'à partir de',

    // Pack suggestion
    saveWithPack: 'Économisez avec un pack !',
    saveWithPackSub: 'Vous avez sélectionné plusieurs services. Découvrez nos packs au meilleur prix.',
    viewPacks: 'Voir les packs',
    maybeLater: 'Plus tard',

    // Legal
    termsTitle: 'Conditions générales',
    privacyTitle: 'Politique de confidentialité',
    helpTitle: 'Aide & FAQ',

    // Auth
    signIn: 'Se connecter',
    signUp: "S'inscrire",
    signOut: 'Se déconnecter',
    welcomeBack: 'Bon retour',
    createAccount: 'Créez votre compte',
    authSubIn: 'Connectez-vous pour accéder à vos réservations',
    authSubUp: 'Un compte pour tous vos séjours à Bali',
    password: 'Mot de passe',
    passwordHint: 'Au moins 6 caractères',
    haveAccount: 'Vous avez déjà un compte ?',
    noAccount: "Vous n'avez pas de compte ?",
    authError: "Une erreur s'est produite",
    invalidEmail: 'Veuillez entrer un email valide',
    shortPassword: 'Le mot de passe doit contenir au moins 6 caractères',
    checkEmail: 'Vérifiez votre email',
    checkEmailSub: "Nous avons envoyé un lien de confirmation. Cliquez dessus pour activer votre compte.",
    continue: 'Continuer',
    signOutConfirm: 'Se déconnecter de Skyrol ?',
    loginWhy: 'Optionnel. Gardez vos voyages en un seul endroit.',
    loginWhyBullet1: "Historique de réservations à chaque voyage",
    loginWhyBullet2: "Mises à jour WhatsApp en temps réel",
    loginWhyBullet3: "Profil enregistré pour un checkout express",
    signInCta: 'Se connecter',
    signUpCta: 'Créer un compte',
    keepBrowsing: 'Continuer sans compte',
    signInToTrack: 'Connectez-vous pour suivre vos réservations',
    signInOptional: "Optionnel. Vous pouvez réserver sans compte.",
    bookingOn: 'Réservé le',
    pending: 'En attente',
    confirmed: 'Confirmé',
    cancelled: 'Annulé',
    completed: 'Terminé',
    bookingDetails: 'Détails de la réservation',
    travelDates: 'Dates de voyage',
    groupSize: 'Taille du groupe',
    contactInfo: 'Contact',
    orderItems: 'Articles',
    people: 'personnes',
    person: 'personne',
    cancelBooking: 'Annuler la réservation',
    cancelBookingConfirm: 'Annuler cette réservation ? Action irréversible.',
    keepBooking: 'Conserver',
    bookingCancelled: 'Réservation annulée',
    notFound: 'Introuvable',
    bookingNotFound: "Cette réservation n'existe plus.",

    // Checkout page
    completeBooking: 'Finalisez votre réservation',
    yourBaliTrip: 'Votre voyage à Bali',
    servicesSelected: 'services sélectionnés',
    personalDetails: 'Informations personnelles',
    selectArrivalDate: "Sélectionnez la date d'arrivée",
    selectDepartureDate: 'Sélectionnez la date de départ',
    bookViaWhatsApp: 'Réserver via WhatsApp',
    saving: 'Enregistrement…',
    secureConfirmed: 'Sécurisé · Confirmé sous 2 heures',

    // Cart misc
    soloTrip: 'Voyage solo',
    groupOf: 'Groupe de',
    service: 'service',

    // Approximate pricing
    approxNotice: "Le transfert aéroport démarre à 10€. Le prix final dépend de votre villa, confirmé sur WhatsApp.",
    approxShort: 'Estimé',
    serviceFee: 'Frais de service',
    serviceFeeWaived: 'Offert avec le Kit de Base',

    // Cart confirmations
    clearCartConfirm: 'Supprimer tous les articles ?',

    // Pack card
    showLess: 'Voir moins',
    showMore: 'de plus',
    personalizedQuote: 'Nous vous recontactons avec un devis personnalisé',

    // Service detail sheet
    whatsIncluded: 'Ce qui est inclus',
    addToCart: 'Ajouter au panier',
    removeFromCart: 'Retirer du panier',

    // Offline / errors
    offlineMessage: 'Vous êtes hors ligne',
    notificationsPermissionDenied: 'Activez les notifications dans vos réglages système pour suivre vos réservations.',
    retry: 'Réessayer',
    somethingWrong: "Une erreur s'est produite",

    // Onboarding
    onboardingSkip: 'Passer',
    onboardingGetStarted: 'Commencer',
    onboardingNext: 'Suivant',
    onboardingTitle1: 'Bienvenue sur Skyrol',
    onboardingSub1: "Votre voyage à Bali, organisé en quelques minutes. Nous gérons la logistique pour que vous profitiez de l'aventure.",
    onboardingTitle2: 'Choisissez. Personnalisez. Partez.',
    onboardingSub2: 'Sélectionnez les services dont vous avez besoin, ajustez les durées, et nous préparons tout avant votre arrivée.',
    onboardingTitle3: 'Prêt pour Bali ?',
    onboardingSub3: 'Parcourez les services, choisissez un pack, ou créez votre voyage sur mesure. Planifions votre aventure.',
  },
} as const;

export type TranslationKey = keyof typeof translations.en;

export function useTranslation() {
  const language = useProfileStore((s) => s.language);
  const t = (key: TranslationKey): string => {
    return translations[language][key] || translations.en[key] || key;
  };
  return { t, lang: language };
}
