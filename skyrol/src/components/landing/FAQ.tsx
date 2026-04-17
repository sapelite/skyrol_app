'use client';

import { useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { useLang } from './LangContext';
import type { TranslationKey } from '@/lib/i18n';

export default function FAQ() {
  const { t, lang } = useLang();
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const headerOpacity = useTransform(scrollYProgress, [0.05, 0.25, 0.9, 1], [0, 1, 1, 0.3]);
  const headerY = useTransform(scrollYProgress, [0, 0.3, 1], [40, 0, -30]);

  const items: { q: TranslationKey; a: TranslationKey }[] = [
    { q: 'faq1Q', a: 'faq1A' },
    { q: 'faq2Q', a: 'faq2A' },
    { q: 'faq3Q', a: 'faq3A' },
    { q: 'faq4Q', a: 'faq4A' },
    { q: 'faq5Q', a: 'faq5A' },
    { q: 'faq6Q', a: 'faq6A' },
  ];

  return (
    <section ref={ref} id="faq" className="relative pt-24 sm:pt-32 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid md:grid-cols-[260px_1fr] gap-10 md:gap-16">
          <motion.div
            style={{ opacity: headerOpacity, y: headerY }}
            className="md:sticky md:top-24 md:self-start"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-coral-600 mb-4">
              FAQ
            </p>
            <h2 className="font-display font-light text-3xl sm:text-4xl text-ink-700 tracking-[-0.02em] leading-[1.05]">
              {lang === 'fr' ? (
                <>
                  Les <span className="italic text-coral-500">questions</span> qu&apos;on nous pose.
                </>
              ) : (
                <>
                  Common <span className="italic text-coral-500">questions.</span>
                </>
              )}
            </h2>
            <p className="mt-4 text-sm text-ink-400 leading-relaxed">
              {lang === 'fr'
                ? 'Pas trouvé ? Écris-nous directement, on répond en moins d’une heure.'
                : "Can't find what you're after? Just drop us a line. We usually reply in under an hour."}
            </p>
            <a
              href="mailto:hello@skyrol.com"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-ink-700 link-underline"
            >
              hello@skyrol.com
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </a>
          </motion.div>

          <div className="flex flex-col divide-y divide-ink-700/10 border-t border-b border-ink-700/10">
            {items.map((item, i) => {
              const isOpen = open === i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.35, delay: i * 0.03 }}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="w-full py-5 sm:py-6 flex items-center justify-between gap-4 text-left group"
                    aria-expanded={isOpen}
                  >
                    <span className="flex items-center gap-4 min-w-0">
                      <span className="font-mono text-[11px] text-ink-300 tabular-nums flex-shrink-0">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-display text-lg sm:text-xl text-ink-700 tracking-tight font-normal group-hover:text-coral-500 transition-colors">
                        {t(item.q)}
                      </span>
                    </span>
                    <span
                      className={`flex-shrink-0 transition-transform ${
                        isOpen ? 'rotate-45 text-coral-500' : 'text-ink-400'
                      }`}
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                      </svg>
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pl-[44px] pr-8 text-ink-400 leading-relaxed text-[15px] max-w-2xl">
                          {t(item.a)}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
