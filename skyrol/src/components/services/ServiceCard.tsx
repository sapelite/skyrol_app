'use client';

import { motion } from 'framer-motion';
import { Service } from '@/types';
import { useCartStore } from '@/store/cartStore';
import Badge from '@/components/ui/Badge';
import { icons, Check } from 'lucide-react';

interface ServiceCardProps {
  service: Service;
  index?: number;
}

const tagConfig: Record<string, { label: string; color: string; selectedColor: string }> = {
  hot: { label: 'HOT', color: 'bg-red-500 text-white', selectedColor: 'bg-white text-red-500' },
  popular: { label: 'POPULAR', color: 'bg-amber-400 text-amber-900', selectedColor: 'bg-white text-amber-600' },
  'must-have': { label: 'MUST HAVE', color: 'bg-coral-500 text-white', selectedColor: 'bg-white text-coral-500' },
  'best-value': { label: 'BEST VALUE', color: 'bg-emerald-500 text-white', selectedColor: 'bg-white text-emerald-600' },
  new: { label: 'NEW', color: 'bg-violet-500 text-white', selectedColor: 'bg-white text-violet-600' },
};

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const selectedServices = useCartStore((s) => s.selectedServices);
  const toggleService = useCartStore((s) => s.toggleService);
  const isSelected = selectedServices.includes(service.id);

  const IconComponent = icons[service.icon as keyof typeof icons] || icons.Circle;
  const tag = service.tag ? tagConfig[service.tag] : null;

  return (
    <motion.button
      onClick={() => toggleService(service.id)}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileTap={{ scale: 0.95 }}
      className={`
        group relative flex flex-col items-center justify-center gap-2 rounded-card
        h-30 p-3 transition-all duration-250 cursor-pointer text-center
        ${
          isSelected
            ? 'bg-coral-500 shadow-[0_4px_20px_rgba(255,59,92,0.25)]'
            : 'bg-white shadow-(--shadow-card) hover:shadow-(--shadow-card-hover) hover:-translate-y-0.5'
        }
      `}
    >
      {/* Marketing tag */}
      {tag && (
        <span
          className={`absolute -top-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full text-[9px] font-extrabold tracking-wider whitespace-nowrap z-10 shadow-sm ${
            isSelected ? tag.selectedColor : tag.color
          }`}
        >
          {tag.label}
        </span>
      )}

      {/* Selected checkmark */}
      {isSelected && (
        <motion.div
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 25 }}
          className="absolute top-2 right-2 w-5 h-5 rounded-full bg-white flex items-center justify-center"
        >
          <Check size={11} className="text-coral-500" strokeWidth={3} />
        </motion.div>
      )}

      {/* Icon */}
      <div
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-250 ${
          isSelected
            ? 'bg-white/20 text-white'
            : 'bg-sand-100 text-dark-400 group-hover:bg-coral-50 group-hover:text-coral-500'
        }`}
      >
        <IconComponent size={19} strokeWidth={1.8} />
      </div>

      {/* Name + badge */}
      <div className="flex flex-col items-center gap-1 min-w-0">
        <span
          className={`font-semibold text-[12px] leading-tight transition-colors duration-250 ${
            isSelected ? 'text-white' : 'text-dark-700'
          }`}
        >
          {service.name}
        </span>

        {service.badge && (
          <Badge
            text={service.badge}
            variant={isSelected ? 'light' : 'default'}
          />
        )}
      </div>
    </motion.button>
  );
}
