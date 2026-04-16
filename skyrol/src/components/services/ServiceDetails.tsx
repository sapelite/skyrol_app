'use client';

import { motion } from 'framer-motion';
import { Service } from '@/types';
import { icons, Check } from 'lucide-react';

interface ServiceDetailsProps {
  service: Service;
}

export default function ServiceDetails({ service }: ServiceDetailsProps) {
  const IconComponent = icons[service.icon as keyof typeof icons] || icons.Circle;

  if (!service.features || service.features.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.3 }}
      className="rounded-2xl border border-coral-200 bg-coral-50/50 p-4"
    >
      {/* Service header */}
      <div className="flex items-center gap-2.5 mb-3">
        <div className="w-8 h-8 rounded-lg bg-coral-500 flex items-center justify-center shrink-0 shadow-sm">
          <IconComponent size={15} className="text-white" strokeWidth={2} />
        </div>
        <span className="text-sm font-extrabold text-dark-800">
          {service.name}
        </span>
      </div>

      {/* Features list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 pl-10.5">
        {service.features.map((feature) => (
          <div key={feature} className="flex items-start gap-2">
            <Check
              size={13}
              className="text-coral-500 mt-0.75 shrink-0"
              strokeWidth={2.5}
            />
            <span className="text-[13px] text-dark-600 leading-snug">
              {feature}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
