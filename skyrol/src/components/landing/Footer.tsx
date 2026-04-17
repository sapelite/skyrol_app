'use client';

import SkyrolLogo from '@/components/layout/SkyrolLogo';
import { useLang } from './LangContext';

export default function Footer() {
  const { t } = useLang();

  return (
    <footer className="relative pb-10 pt-10 border-t border-ink-700/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <a href="#top" className="flex items-center gap-2.5">
            <SkyrolLogo size={24} />
            <span className="font-display font-normal text-lg text-ink-700 tracking-tight">
              Skyrol
            </span>
          </a>

          <nav className="flex items-center gap-6 text-sm text-ink-400">
            <a href="/terms" className="hover:text-ink-700 transition-colors">
              {t('footerTerms')}
            </a>
            <a href="/privacy" className="hover:text-ink-700 transition-colors">
              {t('footerPrivacy')}
            </a>
            <a
              href="mailto:hello@skyrol.com"
              className="hover:text-ink-700 transition-colors"
            >
              hello@skyrol.com
            </a>
            <a
              href="https://instagram.com/skyrol"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-ink-700 transition-colors"
            >
              Instagram
            </a>
          </nav>
        </div>

        <div className="mt-12 pt-6 flex items-center justify-between text-xs text-ink-300">
          <span>© {new Date().getFullYear()} Skyrol</span>
          <span>{t('footerMadeIn')}</span>
        </div>
      </div>
    </footer>
  );
}
