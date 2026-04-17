'use client';

import { motion, useScroll, useTransform } from 'framer-motion';

export default function ScrollBackdrop() {
  const { scrollYProgress } = useScroll();

  // Coral blob — drifts diagonally as you scroll (no spring; scroll-linked = already smooth)
  const b1X = useTransform(scrollYProgress, [0, 0.5, 1], ['20%', '55%', '15%']);
  const b1Y = useTransform(scrollYProgress, [0, 0.5, 1], ['-10%', '45%', '90%']);
  const b1Opacity = useTransform(scrollYProgress, [0, 0.25, 0.6, 1], [0.4, 0.5, 0.3, 0.15]);

  // Warm secondary blob — counter-drift
  const b2X = useTransform(scrollYProgress, [0, 0.5, 1], ['70%', '25%', '75%']);
  const b2Y = useTransform(scrollYProgress, [0, 0.5, 1], ['30%', '65%', '20%']);
  const b2Opacity = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], [0.2, 0.4, 0.5, 0.3]);

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
      <motion.div
        style={{
          x: b1X,
          y: b1Y,
          opacity: b1Opacity,
          willChange: 'transform',
          background:
            'radial-gradient(circle at center, rgba(255, 59, 92, 0.45) 0%, transparent 60%)',
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] rounded-full"
      />

      <motion.div
        style={{
          x: b2X,
          y: b2Y,
          opacity: b2Opacity,
          willChange: 'transform',
          background:
            'radial-gradient(circle at center, rgba(255, 179, 190, 0.5) 0%, transparent 60%)',
        }}
        className="absolute -translate-x-1/2 -translate-y-1/2 w-[50vw] h-[50vw] rounded-full"
      />
    </div>
  );
}
