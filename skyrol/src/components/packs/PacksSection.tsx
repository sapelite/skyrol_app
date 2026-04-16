'use client';

import { motion } from 'framer-motion';
import { packs } from '@/data/packs';
import PackCard from './PackCard';

export default function PacksSection() {
  return (
    <div className="flex flex-col gap-5">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <h2 className="font-display text-xl font-extrabold text-dark-800 tracking-tight">
          Or choose a Pack
        </h2>
        <p className="text-sm text-dark-300 mt-1">
          Pre-built packages or custom quotes for your needs.
        </p>
      </motion.div>
      <div className="flex flex-col gap-4 md:flex-row">
        {packs.map((pack, i) => (
          <PackCard key={pack.id} pack={pack} index={i} />
        ))}
      </div>
    </div>
  );
}
