'use client';

import { useLang } from './LangContext';

type Props = {
  align?: 'start' | 'center';
  dark?: boolean;
};

export default function StoreBadges({ align = 'start', dark = false }: Props) {
  const { t } = useLang();
  const base = dark
    ? 'bg-bone-100 text-ink-700 hover:bg-coral-500 hover:text-white'
    : 'bg-ink-700 text-bone-100 hover:bg-coral-500';

  return (
    <div className={`flex flex-col sm:flex-row gap-3 ${align === 'center' ? 'items-center justify-center' : 'items-start'}`}>
      <a
        href="#"
        aria-label={t('heroCtaPrimary')}
        className={`group inline-flex items-center gap-3 rounded-xl px-5 py-3 transition-all duration-300 hover:-translate-y-0.5 ${base}`}
      >
        <svg viewBox="0 0 384 512" width="22" height="22" fill="currentColor" aria-hidden>
          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zM225.4 94.4c22.4-26.6 20.4-50.8 19.7-59.5-19.8 1.1-42.7 13.4-55.7 28.6-14.4 16.4-22.9 36.7-21.1 57.5 21.4 1.6 40.8-9.4 57.1-26.6z" />
        </svg>
        <div className="flex flex-col leading-tight text-left">
          <span className="text-[10px] opacity-80">Download on the</span>
          <span className="font-display font-normal text-lg tracking-tight">App Store</span>
        </div>
      </a>
      <a
        href="#"
        aria-label={t('heroCtaSecondary')}
        className={`group inline-flex items-center gap-3 rounded-xl px-5 py-3 transition-all duration-300 hover:-translate-y-0.5 ${base}`}
      >
        <svg viewBox="0 0 512 512" width="22" height="22" aria-hidden>
          <path fill="currentColor" d="M325.3 234.3L104.6 13l280.8 161.2zM104.6 13l220.7 221.3-56.7 56.7L48 67.3zM48 67.3l220.6 223.7L104.6 499zM325.3 277.7L385.4 337.8 104.6 499l220.7-221.3z" />
        </svg>
        <div className="flex flex-col leading-tight text-left">
          <span className="text-[10px] opacity-80">Get it on</span>
          <span className="font-display font-normal text-lg tracking-tight">Google Play</span>
        </div>
      </a>
    </div>
  );
}
