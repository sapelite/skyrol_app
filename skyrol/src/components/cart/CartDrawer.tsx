'use client';

import { motion, AnimatePresence, useDragControls, PanInfo } from 'framer-motion';
import { useCartStore, useLineItems, useCartTotal } from '@/store/cartStore';
import CartItem from './CartItem';
import Button from '@/components/ui/Button';
import { X, Trash2 } from 'lucide-react';
import { useCallback } from 'react';

export default function CartDrawer() {
  const isCartExpanded = useCartStore((s) => s.isCartExpanded);
  const setCartExpanded = useCartStore((s) => s.setCartExpanded);
  const setCheckoutOpen = useCartStore((s) => s.setCheckoutOpen);
  const clearCart = useCartStore((s) => s.clearCart);
  const lineItems = useLineItems();
  const total = useCartTotal();
  const dragControls = useDragControls();

  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      // Close if swiped down far enough or fast enough
      if (info.offset.y > 100 || info.velocity.y > 500) {
        setCartExpanded(false);
      }
    },
    [setCartExpanded]
  );

  return (
    <AnimatePresence>
      {isCartExpanded && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartExpanded(false)}
            className="fixed inset-0 bg-dark-900/50 backdrop-blur-sm z-40"
          />

          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            drag="y"
            dragControls={dragControls}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.05, bottom: 0.6 }}
            onDragEnd={handleDragEnd}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl max-h-[75dvh] flex flex-col shadow-(--shadow-popup) touch-none"
          >
            {/* Drag handle */}
            <div
              onPointerDown={(e) => dragControls.start(e)}
              className="flex justify-center pt-3 pb-1 cursor-grab active:cursor-grabbing"
            >
              <div className="w-10 h-1.5 rounded-full bg-dark-200" />
            </div>

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-3">
              <h3 className="font-display font-bold text-lg text-dark-800">
                Your Trip
              </h3>
              <div className="flex items-center gap-2">
                {lineItems.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-red-400 hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <Trash2 size={13} />
                    Clear all
                  </button>
                )}
                <button
                  onClick={() => setCartExpanded(false)}
                  className="w-8 h-8 rounded-full bg-dark-50 flex items-center justify-center hover:bg-dark-100 transition-colors cursor-pointer"
                >
                  <X size={15} className="text-dark-400" />
                </button>
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-1 touch-auto">
              {lineItems.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-sm text-dark-300">
                    No services selected yet.
                  </p>
                  <p className="text-xs text-dark-200 mt-1">
                    Tap on services above to start building your trip.
                  </p>
                </div>
              ) : (
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    visible: { transition: { staggerChildren: 0.04 } },
                  }}
                >
                  {lineItems.map((item, i) => (
                    <motion.div
                      key={`${item.label}-${i}`}
                      variants={{
                        hidden: { opacity: 0, x: -8 },
                        visible: { opacity: 1, x: 0 },
                      }}
                    >
                      <CartItem item={item} />
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>

            {/* Footer */}
            {lineItems.length > 0 && (
              <div className="px-6 py-5 border-t border-sand-200 bg-sand-50">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-medium text-dark-400">
                    Total
                  </span>
                  <span className="font-display text-2xl font-extrabold text-dark-800 tracking-tight tabular-nums">
                    {total}€
                  </span>
                </div>
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => {
                    setCartExpanded(false);
                    setCheckoutOpen(true);
                  }}
                >
                  Validate My Trip
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
