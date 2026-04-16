'use client';

import { motion } from 'framer-motion';
import { Pack, PackId } from '@/types';
import { useCartStore } from '@/store/cartStore';
import { Check, Sparkles, Crown } from 'lucide-react';

interface PackCardProps {
  pack: Pack;
  index?: number;
}

const colorMap: Record<
  string,
  { gradient: string; border: string; text: string; badge: string; glow: string }
> = {
  'pack-basic': {
    gradient: 'from-blue-500 to-blue-600',
    border: 'border-blue-400/40',
    text: 'text-blue-600',
    badge: 'bg-blue-500',
    glow: 'shadow-[0_8px_30px_rgba(59,130,246,0.15)]',
  },
  'pack-discovery': {
    gradient: 'from-amber-400 to-orange-500',
    border: 'border-amber-400/40',
    text: 'text-amber-600',
    badge: 'bg-amber-500',
    glow: 'shadow-[0_8px_30px_rgba(245,158,11,0.15)]',
  },
  'pack-entrepreneur': {
    gradient: 'from-violet-500 to-purple-600',
    border: 'border-purple-400/40',
    text: 'text-purple-600',
    badge: 'bg-purple-500',
    glow: 'shadow-[0_8px_30px_rgba(168,85,247,0.15)]',
  },
};

export default function PackCard({ pack, index = 0 }: PackCardProps) {
  const selectedPack = useCartStore((s) => s.selectedPack);
  const selectPack = useCartStore((s) => s.selectPack);
  const removePack = useCartStore((s) => s.removePack);
  const isSelected = selectedPack === pack.id;
  const colors = colorMap[pack.color] || colorMap['pack-basic'];

  const handleClick = () => {
    if (isSelected) {
      removePack();
    } else {
      selectPack(pack.id as PackId);
      // Scroll to customization after a short delay so sliders render
      setTimeout(() => {
        document.getElementById('customize-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 150);
    }
  };

  return (
    <motion.button
      onClick={handleClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileTap={{ scale: 0.98 }}
      className={`
        relative flex flex-col text-left p-6 rounded-card
        transition-all duration-300 cursor-pointer border-2 w-full
        ${pack.id === 'discovery' ? 'mt-3 pt-6' : 'pt-8'}
        ${
          isSelected
            ? `${colors.border} ${colors.glow} bg-white`
            : 'border-transparent bg-white shadow-(--shadow-card) hover:shadow-(--shadow-card-hover) hover:-translate-y-0.5'
        }
      `}
    >
      {/* Most Popular badge */}
      {pack.id === 'discovery' && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-linear-to-r from-amber-400 to-orange-400 text-white text-[10px] font-extrabold tracking-wider shadow-md whitespace-nowrap">
          <Crown size={11} strokeWidth={2.5} />
          MOST POPULAR
        </div>
      )}

      {/* Price badge */}
      <div
        className={`absolute top-0 right-0 px-5 py-2 rounded-bl-2xl text-white text-sm font-bold bg-linear-to-r ${colors.gradient}`}
      >
        {pack.individualPrice && (
          <span className="line-through opacity-60 mr-1.5 text-xs">{pack.individualPrice}€</span>
        )}
        {pack.price}€
      </div>

      {/* Pack name */}
      <div className="flex items-center gap-2 mb-1">
        {pack.id === 'entrepreneur' && (
          <Sparkles size={16} className="text-purple-500" />
        )}
        <h3
          className={`font-display font-bold text-lg ${
            isSelected ? colors.text : 'text-dark-800'
          }`}
        >
          {pack.name}
        </h3>
      </div>

      {/* Savings callout */}
      {pack.individualPrice && (
        <p className={`text-[11px] font-bold mb-1 ${isSelected ? colors.text : 'text-emerald-600'}`}>
          Save {pack.individualPrice - pack.price}€ ({Math.round((1 - pack.price / pack.individualPrice) * 100)}% off)
        </p>
      )}

      {/* Description */}
      <p className="text-[13px] text-dark-300 mb-4 leading-relaxed">
        {pack.description}
      </p>

      {/* Features */}
      <ul className="flex flex-col gap-2">
        {pack.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2.5 text-[13px] text-dark-500"
          >
            <div
              className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                isSelected
                  ? `bg-linear-to-r ${colors.gradient}`
                  : 'bg-dark-100'
              }`}
            >
              <Check
                size={10}
                className={isSelected ? 'text-white' : 'text-dark-400'}
                strokeWidth={3}
              />
            </div>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      {/* Selected state */}
      {isSelected && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className={`mt-5 py-2 text-center text-sm font-bold rounded-btn bg-linear-to-r ${colors.gradient} text-white`}
        >
          Selected
        </motion.div>
      )}
    </motion.button>
  );
}
