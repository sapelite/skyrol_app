// WhatsApp business number — update with your actual number
export const WHATSAPP_NUMBER = '33600000000';

// Animation tokens for Framer Motion
export const MOTION = {
  cardSelect: {
    scale: [1, 0.97, 1],
    transition: { duration: 0.2 },
  },
  slideUp: {
    initial: { y: 20, opacity: 0 },
    animate: { y: 0, opacity: 1 },
    transition: { duration: 0.3, ease: 'easeOut' },
  },
  drawerExpand: {
    type: 'spring' as const,
    stiffness: 300,
    damping: 30,
  },
  popupEnter: {
    initial: { scale: 0.9, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { duration: 0.2, ease: 'easeOut' },
  },
  stagger: {
    staggerChildren: 0.05,
  },
} as const;

// Visa options
export const VISA_OPTIONS = [
  { value: '30', label: '30 days', price: 30 },
  { value: '60', label: '60 days', price: 60 },
  { value: '60+', label: '60+ days', price: null },
] as const;
