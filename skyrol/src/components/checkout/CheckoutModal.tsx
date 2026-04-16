'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence, useDragControls, PanInfo } from 'framer-motion';
import { useCartStore, useLineItems, useCartTotal } from '@/store/cartStore';
import { useBookingStore } from '@/store/bookingStore';
import { CheckoutFormData } from '@/types';
import { buildWhatsAppMessage, getWhatsAppUrl } from '@/lib/whatsapp';
import Button from '@/components/ui/Button';
import { X, Send } from 'lucide-react';

export default function CheckoutModal() {
  const isCheckoutOpen = useCartStore((s) => s.isCheckoutOpen);
  const setCheckoutOpen = useCartStore((s) => s.setCheckoutOpen);
  const clearCart = useCartStore((s) => s.clearCart);
  const selectedPack = useCartStore((s) => s.selectedPack);
  const createBooking = useBookingStore((s) => s.createBooking);
  const user = useBookingStore((s) => s.user);
  const lineItems = useLineItems();
  const total = useCartTotal();
  const dragControls = useDragControls();

  const [form, setForm] = useState<CheckoutFormData>({
    fullName: user?.fullName ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    arrivalDate: '',
    departureDate: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormData, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof CheckoutFormData, string>> = {};

    if (!form.fullName.trim()) newErrors.fullName = 'Required';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = 'Valid email required';
    if (!form.phone.trim()) newErrors.phone = 'Required';
    if (!form.arrivalDate) newErrors.arrivalDate = 'Required';
    if (!form.departureDate) newErrors.departureDate = 'Required';
    if (form.arrivalDate && form.departureDate && form.departureDate <= form.arrivalDate)
      newErrors.departureDate = 'Must be after arrival';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const [bookingCreated, setBookingCreated] = useState(false);

  const handleSubmit = () => {
    if (!validate()) return;

    // Save the booking
    createBooking(form, lineItems, total, selectedPack);

    // Send to WhatsApp
    const message = buildWhatsAppMessage(form, lineItems, total);
    const url = getWhatsAppUrl(message);
    window.open(url, '_blank');

    // Show confirmation then close
    setBookingCreated(true);
    setTimeout(() => {
      setCheckoutOpen(false);
      clearCart();
      setBookingCreated(false);
    }, 2000);
  };

  const updateField = (field: keyof CheckoutFormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      if (info.offset.y > 100 || info.velocity.y > 500) {
        setCheckoutOpen(false);
      }
    },
    [setCheckoutOpen]
  );

  const inputClass = (field: keyof CheckoutFormData) =>
    `w-full px-4 py-3 rounded-btn border-2 text-sm font-medium outline-none transition-all duration-200 ${
      errors[field]
        ? 'border-red-400 bg-red-50/50'
        : 'border-sand-200 focus:border-coral-500 bg-white'
    }`;

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCheckoutOpen(false)}
            className="fixed inset-0 bg-dark-900/50 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            drag="y"
            dragControls={dragControls}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.05, bottom: 0.6 }}
            onDragEnd={handleDragEnd}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-3xl max-h-[90dvh] flex flex-col touch-none md:bottom-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:max-w-lg md:rounded-card md:max-h-[85dvh] md:drag-none"
          >
            {/* Drag handle (mobile) */}
            <div
              onPointerDown={(e) => dragControls.start(e)}
              className="flex justify-center pt-3 pb-1 cursor-grab active:cursor-grabbing md:hidden"
            >
              <div className="w-10 h-1.5 rounded-full bg-dark-200" />
            </div>

            {/* Booking confirmation overlay */}
            {bookingCreated && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 z-10 bg-white rounded-t-3xl md:rounded-card flex flex-col items-center justify-center gap-4 px-6"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.1 }}
                  className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center"
                >
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-500">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </motion.div>
                <h3 className="font-display font-bold text-xl text-dark-800">Booking saved!</h3>
                <p className="text-sm text-dark-300 text-center">
                  Check your bookings anytime from the profile icon.
                </p>
              </motion.div>
            )}

            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4">
              <div>
                <h3 className="font-display font-bold text-lg text-dark-800">
                  Almost there!
                </h3>
                <p className="text-[13px] text-dark-300 mt-0.5">
                  We&apos;ll finalize your trip on WhatsApp.
                </p>
              </div>
              <button
                onClick={() => setCheckoutOpen(false)}
                className="w-8 h-8 rounded-full bg-dark-50 flex items-center justify-center hover:bg-dark-100 transition-colors cursor-pointer"
              >
                <X size={15} className="text-dark-400" />
              </button>
            </div>

            {/* Form — scrollable, re-enable touch for inputs */}
            <div className="flex-1 overflow-y-auto px-6 pb-6 flex flex-col gap-4 touch-auto">
              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-dark-500">
                  Full Name
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="John Doe"
                  className={inputClass('fullName')}
                />
                {errors.fullName && (
                  <span className="text-xs text-red-500 font-medium">{errors.fullName}</span>
                )}
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-dark-500">
                  Email
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="john@example.com"
                  className={inputClass('email')}
                />
                {errors.email && (
                  <span className="text-xs text-red-500 font-medium">{errors.email}</span>
                )}
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] font-semibold text-dark-500">
                  Phone
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="+33 6 12 34 56 78"
                  className={inputClass('phone')}
                />
                {errors.phone && (
                  <span className="text-xs text-red-500 font-medium">{errors.phone}</span>
                )}
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-semibold text-dark-500">
                    Arrival
                  </label>
                  <input
                    type="date"
                    value={form.arrivalDate}
                    onChange={(e) => updateField('arrivalDate', e.target.value)}
                    className={inputClass('arrivalDate')}
                  />
                  {errors.arrivalDate && (
                    <span className="text-xs text-red-500 font-medium">
                      {errors.arrivalDate}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[13px] font-semibold text-dark-500">
                    Departure
                  </label>
                  <input
                    type="date"
                    value={form.departureDate}
                    onChange={(e) => updateField('departureDate', e.target.value)}
                    className={inputClass('departureDate')}
                  />
                  {errors.departureDate && (
                    <span className="text-xs text-red-500 font-medium">
                      {errors.departureDate}
                    </span>
                  )}
                </div>
              </div>

              {/* Total */}
              <div className="flex items-center justify-between py-4 border-t border-sand-200 mt-1">
                <span className="text-sm text-dark-400 font-medium">Trip Total</span>
                <span className="font-display text-2xl font-extrabold text-dark-800 tracking-tight tabular-nums">
                  {total}€
                </span>
              </div>

              {/* Submit */}
              <Button
                variant="primary"
                size="lg"
                className="w-full gap-2"
                onClick={handleSubmit}
              >
                <Send size={16} />
                Send to WhatsApp
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
