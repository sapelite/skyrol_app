'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import SkyrolLogo from '@/components/layout/SkyrolLogo';
import ServiceTabs from '@/components/tabs/ServiceTabs';
import SliderPanel from '@/components/services/SliderPanel';
import PacksSection from '@/components/packs/PacksSection';
import CartBar from '@/components/cart/CartBar';
import CartDrawer from '@/components/cart/CartDrawer';
import CheckoutModal from '@/components/checkout/CheckoutModal';
import PackSuggestionPopup from '@/components/ui/PackSuggestionPopup';
import TrustFooter from '@/components/layout/TrustFooter';
import PullToRefresh from '@/components/ui/PullToRefresh';
import BookingsDrawer from '@/components/account/BookingsDrawer';
import GroupToggle from '@/components/ui/GroupToggle';

export default function Home() {
  const packsRef = useRef<HTMLDivElement>(null);

  const scrollToPacks = () => {
    packsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-dvh bg-mesh grain pb-28">
      <PullToRefresh />
      <Header />

      <main className="max-w-2xl mx-auto px-5">
        {/* Hero section */}
        <section className="py-10 sm:py-14 flex flex-col items-center text-center gap-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <SkyrolLogo size={64} />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="font-display text-3xl sm:text-4xl font-extrabold text-dark-800 tracking-tight leading-[1.1]"
          >
            Your Bali Trip
            <br />
            <span className="text-coral-500">in 1 Click</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
            className="text-dark-300 text-base max-w-sm leading-relaxed"
          >
            Pick your services, choose a pack, and you&apos;re ready to go.
            We handle the rest.
          </motion.p>
        </section>

        {/* Content */}
        <div className="flex flex-col gap-8">
          <GroupToggle />

          <ServiceTabs />

          <SliderPanel />

          <div ref={packsRef}>
            <PacksSection />
          </div>

          <TrustFooter />
        </div>
      </main>

      <CartBar />
      <CartDrawer />
      <CheckoutModal />
      <PackSuggestionPopup onViewPacks={scrollToPacks} />
      <BookingsDrawer />
    </div>
  );
}
