'use client';

import { useCartStore } from '@/store/cartStore';
import { VISA_OPTIONS } from '@/lib/constants';
import { motion } from 'framer-motion';

export default function VisaSelector() {
  const visaOption = useCartStore((s) => s.visaOption);
  const setVisaOption = useCartStore((s) => s.setVisaOption);

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="flex flex-col gap-2.5"
    >
      <label className="text-sm font-semibold text-dark-600">
        Visa Duration
      </label>
      <div className="flex gap-2">
        {VISA_OPTIONS.map((option) => (
          <button
            key={option.value}
            onClick={() => setVisaOption(option.value)}
            className={`
              flex-1 py-3 px-3 rounded-btn text-[13px] font-bold
              transition-all duration-200 border-2 cursor-pointer
              ${
                visaOption === option.value
                  ? 'bg-coral-500 text-white border-coral-500 shadow-[0_4px_12px_rgba(255,59,92,0.25)]'
                  : 'bg-sand-50 text-dark-500 border-sand-200 hover:border-coral-300 hover:bg-coral-50'
              }
            `}
          >
            {option.label}
          </button>
        ))}
      </div>
    </motion.div>
  );
}
