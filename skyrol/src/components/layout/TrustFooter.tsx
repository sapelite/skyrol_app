'use client';

import { motion } from 'framer-motion';
import { Users, Shield, Headphones, Star } from 'lucide-react';

const stats = [
  { icon: Users, value: '200+', label: 'Trips organized' },
  { icon: Star, value: '4.9/5', label: 'Average rating' },
  { icon: Shield, value: '100%', label: 'Secure booking' },
  { icon: Headphones, value: '24/7', label: 'Support available' },
];

export default function TrustFooter() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="mt-12 mb-8"
    >
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col items-center gap-2 py-4 px-3 rounded-2xl bg-white/60 backdrop-blur-sm"
          >
            <stat.icon size={20} className="text-coral-500" strokeWidth={1.8} />
            <span className="font-display font-extrabold text-dark-800 text-lg leading-none">
              {stat.value}
            </span>
            <span className="text-[11px] text-dark-300 font-medium text-center">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      <p className="text-center text-[11px] text-dark-200 mt-5">
        &copy; {new Date().getFullYear()} Skyrol. Made with love for Bali travelers.
      </p>
    </motion.section>
  );
}
