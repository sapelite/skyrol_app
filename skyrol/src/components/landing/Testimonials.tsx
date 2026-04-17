'use client';

import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { useLang } from './LangContext';

type Item = {
  body: string;
  author: string;
  trip: string;
  initial: string;
  accent: string;
  rotate: number;
};

function TestimonialCard({
  item,
  i,
  scrollYProgress,
}: {
  item: Item;
  i: number;
  scrollYProgress: MotionValue<number>;
}) {
  const enter = 0.18 + i * 0.06;
  const exit = 0.78 + i * 0.03;
  const opacity = useTransform(scrollYProgress, [enter, enter + 0.12, exit, exit + 0.12], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [enter, enter + 0.18, exit, exit + 0.15], [70, 0, 0, -50]);
  const rotate = useTransform(scrollYProgress, [enter, enter + 0.2], [0, item.rotate]);

  return (
    <motion.figure
      style={{ opacity, y, rotate }}
      whileHover={{ rotate: 0, y: -8, transition: { duration: 0.3 } }}
      className="relative rounded-[1.75rem] bg-bone-50 hairline p-8 sm:p-10 shadow-[var(--shadow-card)] flex flex-col"
    >
      <div
        aria-hidden
        className="font-display italic font-normal text-7xl leading-none mb-4"
        style={{ color: item.accent }}
      >
        &ldquo;
      </div>

      <blockquote className="font-display font-light text-2xl sm:text-3xl text-ink-700 leading-[1.2] mb-8 tracking-[-0.015em] flex-1">
        {item.body}
      </blockquote>

      <figcaption className="flex items-center gap-3 pt-6 hairline-t">
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 font-display text-lg font-normal"
          style={{ background: `${item.accent}18`, color: item.accent }}
        >
          {item.initial}
        </div>
        <div className="flex flex-col leading-tight">
          <span className="font-semibold text-ink-700 text-sm">{item.author}</span>
          <span className="text-xs text-ink-300">{item.trip}</span>
        </div>
        <div className="ml-auto flex items-center gap-0.5">
          {[0, 1, 2, 3, 4].map((s) => (
            <svg key={s} width="12" height="12" viewBox="0 0 24 24" fill="#FF3B5C" aria-hidden>
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26" />
            </svg>
          ))}
        </div>
      </figcaption>
    </motion.figure>
  );
}

export default function Testimonials() {
  const { t, lang } = useLang();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  const headerOpacity = useTransform(scrollYProgress, [0.05, 0.22, 0.78, 0.95], [0, 1, 1, 0]);
  const headerY = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [60, 0, 0, -60]);
  const blobY = useTransform(scrollYProgress, [0, 1], ['-20%', '30%']);
  const blobOpacity = useTransform(scrollYProgress, [0, 0.4, 0.7, 1], [0, 0.4, 0.4, 0]);

  const items: Item[] = [
    {
      body: t('testimonial1Body'),
      author: t('testimonial1Author'),
      trip: t('testimonial1Trip'),
      initial: 'C',
      accent: 'var(--color-coral-500)',
      rotate: -2,
    },
    {
      body: t('testimonial2Body'),
      author: t('testimonial2Author'),
      trip: t('testimonial2Trip'),
      initial: 'T',
      accent: 'var(--color-pack-family)',
      rotate: 1.5,
    },
    {
      body: t('testimonial3Body'),
      author: t('testimonial3Author'),
      trip: t('testimonial3Trip'),
      initial: 'A',
      accent: 'var(--color-pack-influencer)',
      rotate: -1.5,
    },
  ];

  return (
    <section ref={ref} className="relative py-28 sm:py-40 overflow-hidden">
      <motion.div
        style={{ y: blobY, opacity: blobOpacity }}
        className="absolute top-40 left-1/4 w-[500px] h-[500px] rounded-full bg-coral-200/25 blur-3xl pointer-events-none"
        aria-hidden
      />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          style={{ opacity: headerOpacity, y: headerY }}
          className="max-w-4xl mx-auto text-center mb-20 sm:mb-24"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-coral-600 mb-6">
            {t('testimonialsEyebrow')}
          </p>
          <h2 className="font-display font-light text-5xl sm:text-7xl lg:text-[7.5rem] text-ink-700 tracking-[-0.035em] leading-[0.9]">
            {lang === 'fr' ? 'Ils ont ' : 'They '}
            <span className="italic font-normal text-coral-500">
              {lang === 'fr' ? 'voyagé.' : 'travelled.'}
            </span>
          </h2>
          <p className="mt-8 text-lg sm:text-xl text-ink-400 leading-relaxed max-w-xl mx-auto">
            {t('testimonialsSub')}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
          {items.map((item, i) => (
            <TestimonialCard key={i} item={item} i={i} scrollYProgress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}
