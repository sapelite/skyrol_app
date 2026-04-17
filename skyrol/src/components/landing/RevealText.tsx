'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
};

export function RevealBlock({ children, delay = 0, className = '', as = 'div' }: Props) {
  const MotionTag = motion[as] as typeof motion.div;
  return (
    <MotionTag
      initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

type WordsProps = {
  text: string;
  className?: string;
  accent?: string; // optional word to italicize in coral
  accentClass?: string;
  delay?: number;
};

export function RevealWords({
  text,
  className = '',
  accent,
  accentClass = 'italic font-normal text-coral-500',
  delay = 0,
}: WordsProps) {
  const words = text.split(' ');
  const accentLower = accent?.toLowerCase();

  return (
    <span className={className}>
      {words.map((word, i) => {
        const isAccent = accentLower
          ? word.toLowerCase().replace(/[.,;:!?]/g, '') === accentLower
          : false;
        return (
          <motion.span
            key={`${word}-${i}`}
            initial={{ opacity: 0, y: '0.4em' }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{
              duration: 0.55,
              delay: delay + i * 0.055,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="inline-block mr-[0.22em]"
          >
            <span className={isAccent ? accentClass : undefined}>{word}</span>
          </motion.span>
        );
      })}
    </span>
  );
}
