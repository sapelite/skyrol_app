'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useLang } from './LangContext';
import { CompassIcon, SlidersIcon, ChatIcon } from './ServiceIcons';

export default function HowItWorks() {
  const { t, lang } = useLang();
  const headerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: headerProgress } = useScroll({
    target: headerRef,
    offset: ['start end', 'end start'],
  });
  const headerOpacity = useTransform(headerProgress, [0, 0.4, 0.9, 1], [0, 1, 1, 0.2]);
  const headerY = useTransform(headerProgress, [0, 0.5, 1], [60, 0, -60]);

  const steps = [
    {
      num: '01',
      title: t('how1Title'),
      body: t('how1Body'),
      Icon: CompassIcon,
      bg: 'bg-bone-50 hairline',
      text: 'text-ink-700',
      iconWrap: 'bg-coral-500 text-white',
      chip: lang === 'fr' ? 'Choisis' : 'Pick',
      chipCls: 'bg-coral-500/10 text-coral-600',
      features: lang === 'fr'
        ? ['10 essentiels', '8 activités', '3 packs']
        : ['10 essentials', '8 activities', '3 curated packs'],
      meta: lang === 'fr' ? '≈ 90 secondes' : '≈ 90 seconds',
    },
    {
      num: '02',
      title: t('how2Title'),
      body: t('how2Body'),
      Icon: SlidersIcon,
      bg: 'bg-coral-500',
      text: 'text-white',
      iconWrap: 'bg-white/15 text-white',
      chip: lang === 'fr' ? 'Ajuste' : 'Tune',
      chipCls: 'bg-white/15 text-white',
      dark: true,
      features: lang === 'fr'
        ? ['Durée au jour près', 'Groupe 1–6', 'Prix en direct']
        : ['Per-day duration', 'Group 1–6', 'Live pricing'],
      meta: lang === 'fr' ? 'Aucun engagement' : 'No commitment',
    },
    {
      num: '03',
      title: t('how3Title'),
      body: t('how3Body'),
      Icon: ChatIcon,
      bg: 'bg-ink-700',
      text: 'text-bone-100',
      iconWrap: 'bg-coral-500 text-white',
      chip: lang === 'fr' ? 'Envoie' : 'Send',
      chipCls: 'bg-bone-100/10 text-bone-100',
      dark: true,
      features: lang === 'fr'
        ? ['Concierge humain', 'Réponse < 1 h', 'Paiement sur place']
        : ['Human concierge', 'Reply < 1 h', 'Pay on arrival'],
      meta: lang === 'fr' ? 'WhatsApp, c’est tout' : 'WhatsApp, nothing else',
    },
  ];

  return (
    <section id="how" className="relative">
      <motion.div
        ref={headerRef}
        style={{ opacity: headerOpacity, y: headerY }}
        className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-24 sm:py-32"
      >
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.4 }}
            className="text-[11px] font-semibold uppercase tracking-[0.25em] text-coral-600 mb-6"
          >
            {t('howTitle')}
          </motion.p>
          <h2 className="font-display font-light text-5xl sm:text-7xl lg:text-[6.5rem] text-ink-700 tracking-[-0.035em] leading-[0.95]">
            {(lang === 'fr' ? ['Trois', 'étapes,'] : ['Three', 'steps,']).map((w, i) => (
              <motion.span
                key={`hw-a-${w}-${i}`}
                initial={{ opacity: 0, y: '0.4em' }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: 0.08 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block mr-[0.18em]"
              >
                {w}
              </motion.span>
            ))}
            <br />
            <motion.span
              initial={{ opacity: 0, y: '0.4em' }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block italic font-normal text-coral-500 mr-[0.18em]"
            >
              {lang === 'fr' ? 'un WhatsApp' : 'one WhatsApp,'}
            </motion.span>
            {(lang === 'fr' ? ['zéro', 'stress.'] : ['zero', 'stress.']).map((w, i) => (
              <motion.span
                key={`hw-b-${w}-${i}`}
                initial={{ opacity: 0, y: '0.4em' }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, delay: 0.34 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block mr-[0.18em]"
              >
                {w}
              </motion.span>
            ))}
          </h2>
        </div>
      </motion.div>

      {/* Sticky stacking cards */}
      <div className="relative">
        {steps.map((s, i) => (
          <div
            key={s.num}
            className="sticky top-0 h-screen flex items-center justify-center px-5 sm:px-8 lg:px-12"
            style={{ zIndex: i + 1 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30%' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className={`relative w-full max-w-6xl rounded-[2rem] overflow-hidden ${s.bg} ${s.text} shadow-[var(--shadow-elevated)]`}
              style={{
                transform: `scale(${1 - i * 0.02})`,
                transformOrigin: 'top center',
              }}
            >
              <div className="relative p-10 sm:p-14 lg:p-20 grid lg:grid-cols-[1.1fr_1fr] gap-10 lg:gap-16 items-center min-h-[520px]">
                <div
                  className={`absolute -top-32 -right-20 w-[500px] h-[500px] rounded-full blur-3xl pointer-events-none ${
                    s.dark ? 'bg-coral-500/20' : 'bg-coral-300/30'
                  }`}
                  aria-hidden
                />

                <div className="relative flex flex-col gap-6">
                  <div className="flex items-center gap-3">
                    <span className={`text-[11px] font-semibold uppercase tracking-[0.2em] px-3 py-1 rounded-full ${s.chipCls}`}>
                      {s.chip}
                    </span>
                    <span
                      className={`font-mono text-[11px] tabular-nums uppercase tracking-wider ${
                        s.dark ? 'text-bone-100/50' : 'text-ink-300'
                      }`}
                    >
                      Step {s.num} · {s.meta}
                    </span>
                  </div>
                  <h3 className="font-display font-light text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-[-0.03em]">
                    {s.title}
                  </h3>
                  <p className={`text-lg sm:text-xl leading-relaxed max-w-md ${s.dark ? 'text-bone-100/70' : 'text-ink-400'}`}>
                    {s.body}
                  </p>
                  <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-2">
                    {s.features.map((f) => (
                      <li
                        key={f}
                        className={`flex items-center gap-2 text-sm ${
                          s.dark ? 'text-bone-100/80' : 'text-ink-400'
                        }`}
                      >
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="relative flex items-center justify-center">
                  <motion.div
                    animate={{ rotate: [0, 6, -6, 0], y: [0, -10, 0] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                    className={`relative w-48 h-48 sm:w-64 sm:h-64 rounded-[2rem] ${s.iconWrap} flex items-center justify-center shadow-[var(--shadow-card)]`}
                  >
                    <s.Icon size={96} />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </div>
        ))}
        <div className="h-[40vh]" aria-hidden />
      </div>
    </section>
  );
}
