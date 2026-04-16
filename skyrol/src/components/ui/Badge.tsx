'use client';

interface BadgeProps {
  text: string;
  variant?: 'default' | 'coral' | 'light';
}

export default function Badge({ text, variant = 'default' }: BadgeProps) {
  const base =
    'inline-flex items-center px-2.5 py-0.5 text-[11px] font-semibold rounded-badge tracking-wide';
  const variants = {
    default: 'bg-dark-50 text-dark-400',
    coral: 'bg-coral-100 text-coral-700',
    light: 'bg-white/20 text-white',
  };

  return <span className={`${base} ${variants[variant]}`}>{text}</span>;
}
