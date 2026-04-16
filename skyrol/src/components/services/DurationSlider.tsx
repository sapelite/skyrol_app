'use client';

import { useCartStore } from '@/store/cartStore';
import { getService } from '@/lib/pricing';
import { motion } from 'framer-motion';

interface DurationSliderProps {
  serviceId: string;
}

export default function DurationSlider({ serviceId }: DurationSliderProps) {
  const durations = useCartStore((s) => s.durations);
  const setDuration = useCartStore((s) => s.setDuration);
  const service = getService(serviceId);

  if (!service || !service.unit) return null;

  const min = service.minQuantity ?? 1;
  const max = service.maxQuantity ?? 30;
  const value = durations[serviceId] ?? min;
  const total = (service.basePrice ?? 0) * value;
  const unitLabel = value === 1 ? service.unit : `${service.unit}s`;
  const fillPercent = ((value - min) / (max - min)) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      className="flex flex-col gap-3"
    >
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-dark-600">
          {service.name}
        </label>
        <div className="flex items-baseline gap-1.5">
          <span className="text-sm font-bold text-coral-500 tabular-nums">
            {value} {unitLabel}
          </span>
          <span className="text-dark-300 text-xs">=</span>
          <span className="text-sm font-extrabold text-dark-800 tabular-nums">
            {total}€
          </span>
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => setDuration(serviceId, parseInt(e.target.value))}
        className="w-full"
        style={{
          background: `linear-gradient(to right, #FF3B5C 0%, #FF3B5C ${fillPercent}%, #E8E8EC ${fillPercent}%, #E8E8EC 100%)`,
        }}
      />
      <div className="flex justify-between text-[11px] text-dark-300 font-medium">
        <span>
          {min} {service.unit}
        </span>
        <span>
          {max} {service.unit}s
        </span>
      </div>
    </motion.div>
  );
}
