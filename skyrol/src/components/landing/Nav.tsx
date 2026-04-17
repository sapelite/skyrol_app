'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import SkyrolLogo from '@/components/layout/SkyrolLogo';
import { useLang } from './LangContext';

export default function Nav() {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 1440]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#how', label: t('navHowItWorks') },
    { href: '#packs', label: t('navPacks') },
    { href: '#faq', label: t('navFaq') },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-bone-100/80 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5">
          <motion.div style={{ rotate }} className="inline-flex">
            <SkyrolLogo size={30} />
          </motion.div>
          <span className="font-display font-normal text-xl text-ink-700 tracking-tight">
            Skyrol
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-10">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-ink-700 hover:text-coral-500 transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
            className="hidden sm:inline-flex text-xs font-medium text-ink-400 hover:text-ink-700 transition-colors uppercase tracking-wider"
            aria-label="Toggle language"
          >
            {lang === 'en' ? 'FR' : 'EN'}
          </button>
          <a
            href="#download"
            className="hidden sm:inline-flex items-center rounded-full bg-ink-700 text-bone-100 text-sm font-medium px-5 py-2 hover:bg-coral-500 transition-colors"
          >
            {t('navGetApp')}
          </a>
          <button
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full"
            aria-label="Menu"
            aria-expanded={open}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              {open ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="8" x2="21" y2="8" />
                  <line x1="3" y1="16" x2="21" y2="16" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-bone-100/95 backdrop-blur">
          <div className="max-w-7xl mx-auto px-5 py-5 flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-display text-2xl text-ink-700 py-2"
              >
                {l.label}
              </a>
            ))}
            <div className="flex items-center justify-between pt-4 mt-2 hairline-t">
              <button
                onClick={() => setLang(lang === 'en' ? 'fr' : 'en')}
                className="text-xs font-medium text-ink-400 uppercase tracking-wider"
              >
                {lang === 'en' ? 'FR' : 'EN'}
              </button>
              <a
                href="#download"
                onClick={() => setOpen(false)}
                className="inline-flex items-center rounded-full bg-ink-700 text-bone-100 text-sm px-5 py-2"
              >
                {t('navGetApp')}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
