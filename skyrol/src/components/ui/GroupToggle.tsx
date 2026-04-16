'use client';

import { motion } from 'framer-motion';
import { useCartStore } from '@/store/cartStore';
import { Users, Minus, Plus, User } from 'lucide-react';

export default function GroupToggle() {
  const groupSize = useCartStore((s) => s.groupSize);
  const setGroupSize = useCartStore((s) => s.setGroupSize);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex items-center justify-between bg-white rounded-card shadow-(--shadow-card) px-5 py-4"
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-coral-50 flex items-center justify-center">
          {groupSize > 1 ? (
            <Users size={17} className="text-coral-500" strokeWidth={2} />
          ) : (
            <User size={17} className="text-coral-500" strokeWidth={2} />
          )}
        </div>
        <div>
          <span className="text-sm font-semibold text-dark-700 block">
            {groupSize === 1 ? 'Solo traveler' : `Group of ${groupSize}`}
          </span>
          <span className="text-[11px] text-dark-300">
            {groupSize === 1 ? 'Tap + to add more people' : 'Prices multiplied per person'}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => setGroupSize(Math.max(1, groupSize - 1))}
          disabled={groupSize <= 1}
          className="w-8 h-8 rounded-lg bg-sand-100 flex items-center justify-center hover:bg-sand-200 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
        >
          <Minus size={14} className="text-dark-500" />
        </button>

        <motion.span
          key={groupSize}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-8 text-center font-bold text-dark-800 tabular-nums"
        >
          {groupSize}
        </motion.span>

        <button
          onClick={() => setGroupSize(Math.min(20, groupSize + 1))}
          disabled={groupSize >= 20}
          className="w-8 h-8 rounded-lg bg-coral-500 flex items-center justify-center hover:bg-coral-400 transition-colors disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
        >
          <Plus size={14} className="text-white" />
        </button>
      </div>
    </motion.div>
  );
}
