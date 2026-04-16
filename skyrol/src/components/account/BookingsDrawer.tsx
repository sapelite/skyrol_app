'use client';

import { useCallback } from 'react';
import { motion, AnimatePresence, useDragControls, PanInfo } from 'framer-motion';
import { useBookingStore } from '@/store/bookingStore';
import { X, Calendar, MapPin, Package, Clock } from 'lucide-react';

const statusColors = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-emerald-100 text-emerald-700',
  completed: 'bg-dark-100 text-dark-500',
};

const statusLabels = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  completed: 'Completed',
};

export default function BookingsDrawer() {
  const isProfileOpen = useBookingStore((s) => s.isProfileOpen);
  const setProfileOpen = useBookingStore((s) => s.setProfileOpen);
  const user = useBookingStore((s) => s.user);
  const bookings = useBookingStore((s) => s.bookings);
  const dragControls = useDragControls();

  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (info.offset.y > 100 || info.velocity.y > 500) {
        setProfileOpen(false);
      }
    },
    [setProfileOpen]
  );

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <AnimatePresence>
      {isProfileOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setProfileOpen(false)}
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
            className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl max-h-[85dvh] flex flex-col shadow-(--shadow-popup) touch-none"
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
              <div>
                <h3 className="font-display font-bold text-lg text-dark-800">
                  My Bookings
                </h3>
                {user && (
                  <p className="text-[13px] text-dark-300 mt-0.5">
                    {user.fullName} &middot; {user.email}
                  </p>
                )}
              </div>
              <button
                onClick={() => setProfileOpen(false)}
                className="w-8 h-8 rounded-full bg-dark-50 flex items-center justify-center hover:bg-dark-100 transition-colors cursor-pointer"
              >
                <X size={15} className="text-dark-400" />
              </button>
            </div>

            {/* Bookings list */}
            <div className="flex-1 overflow-y-auto px-6 py-2 touch-auto">
              {bookings.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-14 h-14 rounded-full bg-sand-100 flex items-center justify-center mx-auto mb-4">
                    <Package size={24} className="text-dark-300" />
                  </div>
                  <p className="text-sm font-medium text-dark-400">
                    No bookings yet
                  </p>
                  <p className="text-xs text-dark-300 mt-1">
                    Your trips will appear here after checkout.
                  </p>
                </div>
              ) : (
                <div className="flex flex-col gap-4 pb-6">
                  {bookings.map((booking) => (
                    <motion.div
                      key={booking.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-2xl border border-sand-200 bg-sand-50/50 p-5"
                    >
                      {/* Booking header */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-dark-300 tracking-wide">
                          {booking.id}
                        </span>
                        <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${statusColors[booking.status]}`}>
                          {statusLabels[booking.status]}
                        </span>
                      </div>

                      {/* Dates */}
                      <div className="flex items-center gap-2 mb-3">
                        <Calendar size={14} className="text-coral-500 shrink-0" />
                        <span className="text-sm text-dark-600">
                          {formatDate(booking.customer.arrivalDate)} → {formatDate(booking.customer.departureDate)}
                        </span>
                      </div>

                      {/* Services summary */}
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {booking.lineItems.map((item, i) => (
                          <span
                            key={i}
                            className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                              item.isPackItem
                                ? 'bg-coral-100 text-coral-600'
                                : 'bg-dark-100 text-dark-500'
                            }`}
                          >
                            {item.label}
                          </span>
                        ))}
                      </div>

                      {/* Total + date */}
                      <div className="flex items-center justify-between pt-3 border-t border-sand-200">
                        <div className="flex items-center gap-1.5 text-xs text-dark-300">
                          <Clock size={12} />
                          {formatDate(booking.createdAt)}
                        </div>
                        <span className="font-display font-extrabold text-lg text-dark-800 tracking-tight tabular-nums">
                          {booking.total}€
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
