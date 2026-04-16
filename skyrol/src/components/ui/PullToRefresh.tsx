'use client';

import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import { usePullToRefresh } from '@/hooks/usePullToRefresh';

export default function PullToRefresh() {
  const { pulling, pullDistance, refreshing } = usePullToRefresh();

  if (!pulling && !refreshing) return null;

  const progress = Math.min(pullDistance / 50, 1);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none"
      style={{ paddingTop: pullDistance }}
      animate={{ paddingTop: refreshing ? 50 : pullDistance }}
      transition={refreshing ? { type: 'spring', stiffness: 300, damping: 30 } : undefined}
    >
      <motion.div
        className="w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center"
        style={{ opacity: progress, scale: progress }}
      >
        <motion.div
          animate={refreshing ? { rotate: 360 } : { rotate: pullDistance * 3 }}
          transition={refreshing ? { repeat: Infinity, duration: 0.6, ease: 'linear' } : undefined}
        >
          <RefreshCw
            size={18}
            className={refreshing ? 'text-coral-500' : 'text-dark-400'}
            strokeWidth={2.5}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
