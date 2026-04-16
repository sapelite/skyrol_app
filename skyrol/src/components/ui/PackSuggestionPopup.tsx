'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { usePackSuggestion } from '@/hooks/usePackSuggestion';
import { useCartStore } from '@/store/cartStore';
import Button from './Button';
import { Sparkles } from 'lucide-react';

interface PackSuggestionPopupProps {
  onViewPacks: () => void;
}

export default function PackSuggestionPopup({
  onViewPacks,
}: PackSuggestionPopupProps) {
  const showPopup = usePackSuggestion();
  const dismissPackSuggestion = useCartStore((s) => s.dismissPackSuggestion);

  const handleViewPacks = () => {
    dismissPackSuggestion();
    onViewPacks();
  };

  return (
    <AnimatePresence>
      {showPopup && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={dismissPackSuggestion}
            className="fixed inset-0 bg-dark-900/40 backdrop-blur-sm z-40"
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 5 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-white rounded-card shadow-(--shadow-popup) p-7 max-w-sm w-[calc(100%-2rem)] text-center"
          >
            <div className="w-14 h-14 bg-coral-500 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-[0_4px_16px_rgba(255,59,92,0.3)]">
              <Sparkles size={26} className="text-white" />
            </div>
            <h3 className="font-display font-extrabold text-xl text-dark-800 mb-2">
              Save on your trip!
            </h3>
            <p className="text-sm text-dark-400 mb-6 leading-relaxed">
              Choose a pack to get all the essentials at the best price.
            </p>
            <div className="flex flex-col gap-2.5">
              <Button variant="primary" size="lg" onClick={handleViewPacks} className="w-full">
                View Packs
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={dismissPackSuggestion}
                className="w-full"
              >
                No thanks
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
