'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/cartStore';
import { getService } from '@/lib/pricing';
import { ChevronDown } from 'lucide-react';
import DurationSlider from './DurationSlider';
import VisaSelector from './VisaSelector';
import ServiceDetails from './ServiceDetails';

const SLIDER_SERVICES = ['scooter', 'driver', 'insurance', 'assistance'];

export default function SliderPanel() {
  const selectedServices = useCartStore((s) => s.selectedServices);
  const [detailsOpen, setDetailsOpen] = useState(true);

  const selectedIds = selectedServices;
  const activeSliders = SLIDER_SERVICES.filter((id) => selectedServices.includes(id));
  const showVisa = selectedServices.includes('visa');

  const servicesWithDetails = selectedIds
    .map((id) => getService(id))
    .filter((s) => s && s.features && s.features.length > 0);

  if (selectedIds.length === 0) return null;

  return (
    <motion.div
      id="customize-section"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col gap-5 scroll-mt-24"
    >
      {/* Sliders section */}
      {(activeSliders.length > 0 || showVisa) && (
        <div className="bg-white rounded-card shadow-(--shadow-card) p-6 flex flex-col gap-5">
          <h3 className="font-display text-sm font-bold text-dark-500 uppercase tracking-widest">
            Customize your selection
          </h3>
          <AnimatePresence mode="sync">
            {showVisa && <VisaSelector key="visa" />}
            {activeSliders.map((id) => (
              <DurationSlider key={id} serviceId={id} />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Service details — collapsible */}
      {servicesWithDetails.length > 0 && (
        <div className="flex flex-col gap-3">
          <button
            onClick={() => setDetailsOpen((o) => !o)}
            className="flex items-center justify-between px-1 cursor-pointer group"
          >
            <h3 className="font-display text-sm font-bold text-dark-500 uppercase tracking-widest">
              What&apos;s included
            </h3>
            <motion.div
              animate={{ rotate: detailsOpen ? 180 : 0 }}
              transition={{ duration: 0.25 }}
            >
              <ChevronDown size={18} className="text-dark-300 group-hover:text-dark-500 transition-colors" />
            </motion.div>
          </button>
          <AnimatePresence mode="sync">
            {detailsOpen &&
              servicesWithDetails.map((service) => (
                <ServiceDetails key={service!.id} service={service!} />
              ))}
          </AnimatePresence>
        </div>
      )}
    </motion.div>
  );
}
