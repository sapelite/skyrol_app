'use client';

import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { useLang } from './LangContext';

function Line({
  txt,
  italic,
  i,
  scrollYProgress,
}: {
  txt: string;
  italic: boolean;
  i: number;
  scrollYProgress: MotionValue<number>;
}) {
  const enter = 0.25 + i * 0.07;
  const exit = 0.78 + i * 0.03;
  const opacity = useTransform(scrollYProgress, [enter, enter + 0.1, exit, exit + 0.1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [enter, enter + 0.14, exit, exit + 0.12], [50, 0, 0, -40]);
  const blur = useTransform(scrollYProgress, [enter, enter + 0.14], ['8px', '0px']);
  const filter = useTransform(blur, (b) => `blur(${b})`);

  return (
    <motion.span
      style={{ opacity, y, filter }}
      className={`block ${italic ? 'italic font-normal' : ''}`}
    >
      {txt}
    </motion.span>
  );
}

export default function CoralBlock() {
  const { lang } = useLang();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  const blockScale = useTransform(scrollYProgress, [0, 0.35, 0.7, 1], [0.92, 1, 1, 0.97]);
  const blockY = useTransform(scrollYProgress, [0, 0.4, 0.7, 1], [60, 0, 0, -40]);
  const blockOpacity = useTransform(scrollYProgress, [0, 0.15, 0.85, 1], [0, 1, 1, 0.5]);

  const eyebrowOpacity = useTransform(scrollYProgress, [0.15, 0.28, 0.78, 0.92], [0, 1, 1, 0]);
  const eyebrowY = useTransform(scrollYProgress, [0.15, 0.28], [20, 0]);

  const ctaOpacity = useTransform(scrollYProgress, [0.45, 0.6, 0.8, 0.95], [0, 1, 1, 0]);
  const ctaY = useTransform(scrollYProgress, [0.45, 0.6], [24, 0]);

  // Parallax inner glow blobs
  const glow1X = useTransform(scrollYProgress, [0, 1], ['-10%', '20%']);
  const glow1Y = useTransform(scrollYProgress, [0, 1], ['-10%', '30%']);
  const glow2X = useTransform(scrollYProgress, [0, 1], ['10%', '-20%']);
  const glow2Y = useTransform(scrollYProgress, [0, 1], ['0%', '-20%']);

  const lines = lang === 'fr'
    ? [
        { txt: 'Pas de mail.', italic: false },
        { txt: 'Pas de formulaire.', italic: false },
        { txt: 'Pas de stress.', italic: true },
      ]
    : [
        { txt: 'No emails.', italic: false },
        { txt: 'No forms.', italic: false },
        { txt: 'No stress.', italic: true },
      ];

  return (
    <section ref={ref} className="relative py-20 sm:py-28">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          style={{ scale: blockScale, y: blockY, opacity: blockOpacity }}
          className="relative overflow-hidden rounded-[2rem] bg-coral-500 text-white px-8 sm:px-14 lg:px-20 py-16 sm:py-24 lg:py-28"
        >
          <motion.div
            style={{ x: glow1X, y: glow1Y }}
            className="absolute -top-20 -left-20 w-[500px] h-[500px] rounded-full bg-coral-400/50 blur-3xl pointer-events-none"
            aria-hidden
          />
          <motion.div
            style={{ x: glow2X, y: glow2Y }}
            className="absolute -bottom-24 -right-10 w-[500px] h-[500px] rounded-full bg-coral-700/30 blur-3xl pointer-events-none"
            aria-hidden
          />

          <div className="relative flex flex-col items-start gap-10 max-w-4xl">
            <motion.p
              style={{ opacity: eyebrowOpacity, y: eyebrowY }}
              className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/70"
            >
              {lang === 'fr' ? 'La promesse Skyrol' : 'The Skyrol promise'}
            </motion.p>

            <h2 className="font-display font-light text-5xl sm:text-7xl lg:text-[7.5rem] leading-[0.9] tracking-[-0.035em]">
              {lines.map((l, i) => (
                <Line key={i} txt={l.txt} italic={l.italic} i={i} scrollYProgress={scrollYProgress} />
              ))}
            </h2>

            <motion.div
              style={{ opacity: ctaOpacity, y: ctaY }}
              className="flex flex-wrap items-center gap-3"
            >
              <a
                href="#download"
                className="inline-flex items-center gap-2 rounded-full bg-white text-ink-700 px-6 py-3 text-sm font-semibold hover:bg-ink-700 hover:text-white transition-colors"
              >
                {lang === 'fr' ? "Télécharger l'app" : 'Get the app'}
                <motion.svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  animate={{ x: [0, 3, 0] }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <polyline points="9 18 15 12 9 6" />
                </motion.svg>
              </a>
              <a
                href="#packs"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 text-white px-6 py-3 text-sm font-medium hover:bg-white/10 transition-colors"
              >
                {lang === 'fr' ? 'Voir les packs' : 'See the packs'}
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
