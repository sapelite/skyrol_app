'use client';

import { motion } from 'framer-motion';
import { useBookingStore } from '@/store/bookingStore';
import { User } from 'lucide-react';
import SkyrolLogo from './SkyrolLogo';

export default function Header() {
  const user = useBookingStore((s) => s.user);
  const bookings = useBookingStore((s) => s.bookings);
  const setProfileOpen = useBookingStore((s) => s.setProfileOpen);

  return (
    <header className="sticky top-0 z-50 glass border-b border-sand-200/60">
      <div className="max-w-2xl mx-auto px-5 py-4 flex items-center justify-between">
        {/* Brand */}
        <motion.div
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex items-center gap-0.5"
        >
          <span className="font-display text-[22px] font-extrabold tracking-tight text-dark-800">
            SKYR
          </span>
          <SkyrolLogo size={22} className="relative top-[0.5px]" />
          <span className="font-display text-[22px] font-extrabold tracking-tight text-dark-800">
            L
          </span>
        </motion.div>

        {/* Right side: tagline (desktop) + profile button */}
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          className="flex items-center gap-3"
        >
          <p className="text-xs font-medium text-dark-300 hidden sm:block">
            Your Bali Trip in 1 Click
          </p>

          <button
            onClick={() => setProfileOpen(true)}
            className="relative w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors bg-sand-100 hover:bg-sand-200"
          >
            {user ? (
              <span className="text-xs font-bold text-coral-500">
                {user.fullName.charAt(0).toUpperCase()}
              </span>
            ) : (
              <User size={16} className="text-dark-400" strokeWidth={2} />
            )}

            {/* Booking count badge */}
            {bookings.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-coral-500 rounded-full text-white text-[9px] font-bold flex items-center justify-center">
                {bookings.length}
              </span>
            )}
          </button>
        </motion.div>
      </div>
    </header>
  );
}
