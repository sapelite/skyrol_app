'use client';

import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { useLang } from './LangContext';
import StoreBadges from './StoreBadges';
import {
  VillaIcon,
  ScooterIcon,
  VisaIcon,
  DivingIcon,
  DriverIcon,
  WaveIcon,
} from './ServiceIcons';

type Orbit = {
  label: string;
  meta: string;
  Icon: typeof VillaIcon;
  position: string;
  dx: number;
  dy: number;
  rotate: number;
  float: [number, number, number];
  duration: number;
  delay: number;
  tone: 'bone' | 'coral' | 'ink';
};

function OrbitCard({
  o,
  i,
  scrollYProgress,
}: {
  o: Orbit;
  i: number;
  scrollYProgress: MotionValue<number>;
}) {
  const x = useTransform(scrollYProgress, [0, 0.6], [0, o.dx]);
  const y = useTransform(scrollYProgress, [0, 0.6], [0, o.dy]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.55], [1, 0.6, 0]);

  return (
    <motion.div
      style={{ x, y, opacity }}
      className={`absolute ${o.position}`}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.35 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
        style={{ rotate: o.rotate }}
      >
        <motion.div
          animate={{ y: o.float }}
          transition={{ duration: o.duration, repeat: Infinity, ease: 'easeInOut', delay: o.delay }}
          className="flex items-center gap-2.5"
        >
          <span
            className={`flex items-center justify-center w-11 h-11 rounded-2xl shadow-[var(--shadow-card)] ${
              o.tone === 'coral'
                ? 'bg-coral-500 text-white'
                : o.tone === 'ink'
                ? 'bg-ink-700 text-bone-100'
                : 'bg-bone-50 hairline text-coral-500'
            }`}
          >
            <o.Icon size={20} />
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-[13px] font-semibold text-ink-700 tracking-tight">
              {o.label}
            </span>
            <span className="text-[10.5px] text-ink-300 tabular-nums">{o.meta}</span>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const { t, lang } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const yHeadline = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const orbits: Orbit[] = lang === 'fr'
    ? [
        { label: 'Villa', meta: 'Seminyak · 7 nuits', Icon: VillaIcon, position: 'top-[18%] left-[10%] sm:left-[14%]', dx: -320, dy: -120, rotate: -6, float: [0, -10, 0], duration: 5, delay: 0, tone: 'coral' },
        { label: 'Scooter', meta: '7 jours', Icon: ScooterIcon, position: 'top-[15%] right-[10%] sm:right-[14%]', dx: 320, dy: -120, rotate: 5, float: [0, 12, 0], duration: 6, delay: 0.6, tone: 'bone' },
        { label: 'Visa', meta: '60 jours', Icon: VisaIcon, position: 'top-[46%] left-[4%] sm:left-[6%]', dx: -420, dy: 0, rotate: -8, float: [0, -8, 0], duration: 5.5, delay: 1.2, tone: 'bone' },
        { label: 'Plongée', meta: 'Amed · 1 jour', Icon: DivingIcon, position: 'top-[48%] right-[4%] sm:right-[6%]', dx: 420, dy: 0, rotate: 7, float: [0, 10, 0], duration: 6.5, delay: 0.3, tone: 'ink' },
        { label: 'Chauffeur', meta: '24/7', Icon: DriverIcon, position: 'bottom-[20%] left-[12%] sm:left-[18%]', dx: -340, dy: 140, rotate: 4, float: [0, -6, 0], duration: 5, delay: 1.8, tone: 'bone' },
        { label: 'Îles Gili', meta: 'Excursion', Icon: WaveIcon, position: 'bottom-[22%] right-[12%] sm:right-[18%]', dx: 340, dy: 140, rotate: -5, float: [0, 8, 0], duration: 5.2, delay: 0.9, tone: 'bone' },
      ]
    : [
        { label: 'Villa', meta: 'Seminyak · 7 nights', Icon: VillaIcon, position: 'top-[18%] left-[10%] sm:left-[14%]', dx: -320, dy: -120, rotate: -6, float: [0, -10, 0], duration: 5, delay: 0, tone: 'coral' },
        { label: 'Scooter', meta: '7 days', Icon: ScooterIcon, position: 'top-[15%] right-[10%] sm:right-[14%]', dx: 320, dy: -120, rotate: 5, float: [0, 12, 0], duration: 6, delay: 0.6, tone: 'bone' },
        { label: 'Visa', meta: '60 days', Icon: VisaIcon, position: 'top-[46%] left-[4%] sm:left-[6%]', dx: -420, dy: 0, rotate: -8, float: [0, -8, 0], duration: 5.5, delay: 1.2, tone: 'bone' },
        { label: 'Diving', meta: 'Amed · 1 day', Icon: DivingIcon, position: 'top-[48%] right-[4%] sm:right-[6%]', dx: 420, dy: 0, rotate: 7, float: [0, 10, 0], duration: 6.5, delay: 0.3, tone: 'ink' },
        { label: 'Driver', meta: '24/7', Icon: DriverIcon, position: 'bottom-[20%] left-[12%] sm:left-[18%]', dx: -340, dy: 140, rotate: 4, float: [0, -6, 0], duration: 5, delay: 1.8, tone: 'bone' },
        { label: 'Gili Islands', meta: 'Day trip', Icon: WaveIcon, position: 'bottom-[22%] right-[12%] sm:right-[18%]', dx: 340, dy: 140, rotate: -5, float: [0, 8, 0], duration: 5.2, delay: 0.9, tone: 'bone' },
      ];

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16"
    >
      {/* Soft atmospheric glow — no hard edges */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1600px] h-[1100px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(255, 59, 92, 0.18) 0%, rgba(255, 59, 92, 0.06) 35%, transparent 70%)',
        }}
        aria-hidden
      />

      {/* Orbital floating service cards */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        {orbits.map((o, i) => (
          <OrbitCard key={o.label} o={o} i={i} scrollYProgress={scrollYProgress} />
        ))}
      </div>

      {/* Centered headline */}
      <motion.div
        style={{ y: yHeadline, opacity: opacityFade }}
        className="relative z-20 w-full max-w-5xl mx-auto px-5 sm:px-8 text-center flex flex-col items-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 text-xs font-medium text-ink-400 mb-10"
        >
          <span className="relative flex w-1.5 h-1.5">
            <span className="absolute inline-flex w-full h-full rounded-full bg-coral-400 opacity-60 animate-ping" />
            <span className="relative inline-flex w-1.5 h-1.5 rounded-full bg-coral-500" />
          </span>
          {t('heroBadge')}
        </motion.div>

        <h1 className="font-display font-light text-[3.25rem] sm:text-[5.5rem] lg:text-[8rem] xl:text-[9.5rem] leading-[0.9] tracking-[-0.04em] text-ink-700">
          {(lang === 'fr' ? ['Voyagez', 'en', 'un'] : ['Travel', 'in', 'one']).map((w, i) => (
            <motion.span
              key={`h-${w}-${i}`}
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: 0.1 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block mr-[0.18em]"
            >
              {w}
            </motion.span>
          ))}
          <br />
          <motion.span
            initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="inline-block italic font-normal text-coral-500"
          >
            {lang === 'fr' ? 'clic.' : 'click.'}
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-8 text-lg sm:text-xl text-ink-400 leading-[1.55] max-w-xl"
        >
          {t('heroSub')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.75 }}
          id="download"
          className="mt-10 flex flex-col items-center gap-5"
        >
          <StoreBadges align="center" />
          <div className="flex items-center gap-3 flex-wrap justify-center">
            <div className="flex items-center gap-0.5">
              {[0, 1, 2, 3, 4].map((i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#FF3B5C" aria-hidden>
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-ink-400">{t('heroRatingPill')}</span>
            <span className="text-ink-200">·</span>
            <span className="text-sm text-ink-300">{t('heroNote')}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.4 }}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] text-ink-300">
            {lang === 'fr' ? 'Descendre' : 'Scroll'}
          </span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-px h-10 bg-gradient-to-b from-ink-300 to-transparent"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
