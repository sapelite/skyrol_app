'use client';

import { useCallback } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { useCartStore, useCartTotal, useSelectedCount } from '@/store/cartStore';
import { ShoppingBag, ChevronUp } from 'lucide-react';

export default function CartBar() {
  const setCartExpanded = useCartStore((s) => s.setCartExpanded);
  const setCheckoutOpen = useCartStore((s) => s.setCheckoutOpen);
  const total = useCartTotal();
  const count = useSelectedCount();
  const selectedPack = useCartStore((s) => s.selectedPack);

  const itemCount = count + (selectedPack ? 1 : 0);

  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      // Swipe up to expand cart
      if (info.offset.y < -30 || info.velocity.y < -300) {
        setCartExpanded(true);
      }
    },
    [setCartExpanded]
  );

  return (
    <AnimatePresence>
      {itemCount > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          drag="y"
          dragConstraints={{ top: 0, bottom: 0 }}
          dragElastic={{ top: 0.3, bottom: 0.1 }}
          onDragEnd={handleDragEnd}
          className="fixed bottom-0 left-0 right-0 z-30 px-4 pb-4 touch-none"
        >
          <div className="max-w-2xl mx-auto bg-dark-800 rounded-2xl shadow-(--shadow-cart) flex items-center justify-between p-3.5 gap-3">
            {/* Left: cart info */}
            <button
              onClick={() => setCartExpanded(true)}
              className="flex items-center gap-3 cursor-pointer group"
            >
              <div className="relative">
                <ShoppingBag size={20} className="text-white/70 group-hover:text-white transition-colors" />
                <motion.span
                  key={itemCount}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2.5 w-5 h-5 bg-coral-500 rounded-full text-white text-[10px] font-bold flex items-center justify-center"
                >
                  {itemCount}
                </motion.span>
              </div>
              <div className="flex flex-col items-start">
                <span className="text-white/40 text-[11px] font-medium">Your Trip</span>
                <motion.span
                  key={total}
                  initial={{ y: -4, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  className="text-white font-bold text-lg leading-tight tracking-tight"
                >
                  {total}€
                </motion.span>
              </div>
              <ChevronUp size={16} className="text-white/30 group-hover:text-white/60 transition-colors" />
            </button>

            {/* Right: CTA */}
            <button
              onClick={() => setCheckoutOpen(true)}
              className="bg-coral-500 hover:bg-coral-400 text-white font-bold px-6 py-2.5 rounded-btn transition-all text-sm cursor-pointer hover:shadow-[0_4px_16px_rgba(255,59,92,0.35)]"
            >
              Validate
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
