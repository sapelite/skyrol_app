'use client';

import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { useLang } from './LangContext';
import { CameraIcon, FamilyIcon, BriefcaseIcon } from './ServiceIcons';

type Pack = {
  name: string;
  body: string;
  price: string;
  Icon: typeof CameraIcon;
  tag: string;
  color: string;
  rotate: number;
  duration: string;
  features: string[];
  featured?: boolean;
};

function PackCard({
  p,
  i,
  scrollYProgress,
  bookLabel,
  fromPriceLabel,
}: {
  p: Pack;
  i: number;
  scrollYProgress: MotionValue<number>;
  bookLabel: string;
  fromPriceLabel: string;
}) {
  const enter = 0.2 + i * 0.07;
  const exit = 0.78 + i * 0.03;
  const opacity = useTransform(scrollYProgress, [enter, enter + 0.14, exit, exit + 0.12], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [enter, enter + 0.18, exit, exit + 0.15], [90, 0, 0, -60]);
  const rotate = useTransform(scrollYProgress, [enter, enter + 0.22], [0, p.rotate]);

  return (
    <motion.div
      style={{ opacity, y, rotate }}
      whileHover={{ rotate: 0, y: -10, scale: 1.02, transition: { duration: 0.3 } }}
      className={`relative rounded-[1.75rem] overflow-hidden flex flex-col shadow-[var(--shadow-card)] ${
        p.featured
          ? 'bg-ink-700 text-bone-100 md:-translate-y-4 shadow-[var(--shadow-elevated)]'
          : 'bg-bone-50 hairline'
      }`}
    >
      <div className="h-1.5 w-full" style={{ background: p.color }} aria-hidden />

      <div className="relative p-8 sm:p-10 flex flex-col gap-6 flex-1">
        <div className="flex items-center justify-between">
          <span
            className="text-[11px] font-semibold uppercase tracking-[0.2em] px-3 py-1 rounded-full"
            style={{
              color: p.featured ? 'var(--color-bone-100)' : p.color,
              background: p.featured ? 'rgba(255, 59, 92, 0.2)' : `${p.color}15`,
            }}
          >
            {p.tag}
          </span>
          <motion.span
            whileHover={{ rotate: 8, scale: 1.06 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="flex items-center justify-center w-14 h-14 rounded-2xl"
            style={{
              background: p.featured ? 'rgba(255, 255, 255, 0.08)' : `${p.color}14`,
              color: p.featured ? '#fff' : p.color,
            }}
          >
            <p.Icon size={26} />
          </motion.span>
        </div>

        <h3
          className={`font-display font-light text-4xl sm:text-5xl leading-[0.95] tracking-[-0.025em] ${
            p.featured ? 'text-bone-100' : 'text-ink-700'
          }`}
        >
          {p.name}
        </h3>

        <p className={`text-[15px] leading-relaxed ${p.featured ? 'text-bone-100/70' : 'text-ink-400'}`}>
          {p.body}
        </p>

        <ul className="flex flex-col gap-2.5 flex-1">
          {p.features.map((f, fi) => (
            <motion.li
              key={f}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: 0.15 + fi * 0.07 }}
              className={`flex items-start gap-2.5 text-sm ${
                p.featured ? 'text-bone-100/85' : 'text-ink-700'
              }`}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke={p.featured ? '#FF3B5C' : p.color}
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mt-[3px] flex-shrink-0"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span>{f}</span>
            </motion.li>
          ))}
        </ul>

        <div
          className={`pt-6 border-t flex items-end justify-between gap-4 ${
            p.featured ? 'border-bone-100/15' : 'border-ink-100/60'
          }`}
        >
          <div>
            <span
              className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${
                p.featured ? 'text-bone-100/50' : 'text-ink-300'
              }`}
            >
              {fromPriceLabel}
            </span>
            <div className="mt-1 flex items-baseline gap-1.5">
              <span
                className={`font-display font-light text-5xl sm:text-6xl tracking-[-0.035em] leading-none ${
                  p.featured ? 'text-bone-100' : 'text-ink-700'
                }`}
              >
                €{p.price}
              </span>
              <span
                className={`text-xs ${p.featured ? 'text-bone-100/50' : 'text-ink-300'}`}
              >
                / {p.duration}
              </span>
            </div>
          </div>
          <motion.span
            whileHover={{ x: 4 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className={`text-[11px] font-medium uppercase tracking-wider ${
              p.featured ? 'text-bone-100/60' : 'text-ink-400'
            }`}
          >
            {bookLabel}
          </motion.span>
        </div>
      </div>
    </motion.div>
  );
}

export default function PacksPreview() {
  const { t, lang } = useLang();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  const headerOpacity = useTransform(scrollYProgress, [0.05, 0.22, 0.78, 0.95], [0, 1, 1, 0]);
  const headerY = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [60, 0, 0, -60]);
  const blobX = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const blobY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const footnoteOpacity = useTransform(scrollYProgress, [0.55, 0.7, 0.88, 0.98], [0, 1, 1, 0]);

  const packs: Pack[] = [
    {
      name: t('packInfluencerName'),
      body: t('packInfluencerBody'),
      price: '850',
      Icon: CameraIcon,
      tag: lang === 'fr' ? 'Premium' : 'Premium',
      color: 'var(--color-pack-influencer)',
      rotate: -2,
      duration: lang === 'fr' ? '7 jours' : '7 days',
      features: lang === 'fr'
        ? ['Villa deluxe', 'Photographe dédié', 'Accès Instagram Skyrol', 'Placements produits']
        : ['Deluxe villa', 'Dedicated photographer', 'Skyrol Instagram feature', 'Product placements'],
    },
    {
      name: t('packFamilyName'),
      body: t('packFamilyBody'),
      price: '190',
      Icon: FamilyIcon,
      tag: t('packsMostChosen'),
      color: 'var(--color-pack-family)',
      rotate: 0,
      featured: true,
      duration: lang === 'fr' ? '10 jours' : '10 days',
      features: lang === 'fr'
        ? ['Visa + e-sim', 'Chauffeur 24/7', 'Activités sans stress', 'Assistance humaine']
        : ['Visa + e-sim', '24/7 driver', 'Kid-friendly activities', 'Human assistance'],
    },
    {
      name: t('packExpatName'),
      body: t('packExpatBody'),
      price: '90',
      Icon: BriefcaseIcon,
      tag: lang === 'fr' ? 'Longue durée' : 'Long-stay',
      color: 'var(--color-pack-expat)',
      rotate: 2,
      duration: lang === 'fr' ? 'Mensuel' : 'Monthly',
      features: lang === 'fr'
        ? ['Scooter longue durée', 'Coworking & gym', 'Visa 60 jours', 'Réseau local']
        : ['Long-term scooter', 'Coworking & gym', '60-day visa', 'Local network'],
    },
  ];

  return (
    <section ref={ref} id="packs" className="relative py-28 sm:py-40 overflow-hidden">
      <motion.div
        style={{ x: blobX, y: blobY }}
        className="absolute top-10 right-0 w-[500px] h-[500px] rounded-full bg-coral-200/25 blur-3xl pointer-events-none"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          style={{ opacity: headerOpacity, y: headerY }}
          className="max-w-4xl mx-auto text-center mb-20 sm:mb-24"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-coral-600 mb-6">
            {t('navPacks')}
          </p>
          <h2 className="font-display font-light text-5xl sm:text-7xl lg:text-[7.5rem] text-ink-700 tracking-[-0.035em] leading-[0.9]">
            {lang === 'fr' ? 'Choisis ton ' : 'Pick your '}
            <span className="italic font-normal text-coral-500">pack.</span>
          </h2>
          <p className="mt-8 text-lg sm:text-xl text-ink-400 leading-relaxed max-w-xl mx-auto">
            {t('packsSub')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {packs.map((p, i) => (
            <PackCard
              key={p.name}
              p={p}
              i={i}
              scrollYProgress={scrollYProgress}
              bookLabel={lang === 'fr' ? 'Réserver →' : 'Book →'}
              fromPriceLabel={t('packsFromPrice')}
            />
          ))}
        </div>

        <motion.p
          style={{ opacity: footnoteOpacity }}
          className="text-center text-sm text-ink-300 mt-14"
        >
          {t('packsFootnote')}
        </motion.p>
      </div>
    </section>
  );
}
