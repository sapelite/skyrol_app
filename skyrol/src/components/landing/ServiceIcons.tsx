'use client';

type IconProps = { size?: number; className?: string };

const base = (size: number) => ({
  width: size,
  height: size,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
});

export const VillaIcon = ({ size = 22, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <path d="M3 11 12 4l9 7" />
    <path d="M5 10v10h14V10" />
    <path d="M10 20v-5h4v5" />
    <path d="M3 11c1.2-.5 2-1.6 2-3" />
    <path d="M21 11c-1.2-.5-2-1.6-2-3" />
  </svg>
);

export const ScooterIcon = ({ size = 22, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <circle cx="5.5" cy="17.5" r="3" />
    <circle cx="18.5" cy="17.5" r="3" />
    <path d="M5.5 17.5 9 8h5" />
    <path d="M14 8h2l3 9" />
    <path d="M14 8V5h2" />
  </svg>
);

export const VisaIcon = ({ size = 22, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M9 8h6" />
    <path d="M9 12h6" />
    <circle cx="12" cy="17" r="2" />
  </svg>
);

export const DivingIcon = ({ size = 22, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <path d="M4 10a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-2l-3 3-3-3H7a3 3 0 0 1-3-3Z" />
    <circle cx="8.5" cy="11" r="1.2" />
    <circle cx="15.5" cy="11" r="1.2" />
  </svg>
);

export const DriverIcon = ({ size = 22, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="2.5" />
    <path d="M12 4v4" />
    <path d="M12 16v4" />
    <path d="M4 12h4" />
    <path d="M16 12h4" />
  </svg>
);

export const WaveIcon = ({ size = 22, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <path d="M3 12c2 0 2.5-2 4.5-2s2.5 2 4.5 2 2.5-2 4.5-2 2.5 2 4.5 2" />
    <path d="M3 17c2 0 2.5-2 4.5-2s2.5 2 4.5 2 2.5-2 4.5-2 2.5 2 4.5 2" />
    <path d="M3 7c2 0 2.5-2 4.5-2s2.5 2 4.5 2 2.5-2 4.5-2 2.5 2 4.5 2" />
  </svg>
);

export const CompassIcon = ({ size = 22, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <circle cx="12" cy="12" r="9" />
    <path d="m14.5 9.5-2 5-5 2 2-5 5-2Z" />
  </svg>
);

export const SlidersIcon = ({ size = 22, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <line x1="5" y1="6" x2="19" y2="6" />
    <circle cx="9" cy="6" r="2" fill="currentColor" stroke="none" />
    <line x1="5" y1="12" x2="19" y2="12" />
    <circle cx="15" cy="12" r="2" fill="currentColor" stroke="none" />
    <line x1="5" y1="18" x2="19" y2="18" />
    <circle cx="11" cy="18" r="2" fill="currentColor" stroke="none" />
  </svg>
);

export const ChatIcon = ({ size = 22, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l2-5.5A8.5 8.5 0 1 1 21 11.5Z" />
    <circle cx="9" cy="11.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="13" cy="11.5" r="1" fill="currentColor" stroke="none" />
    <circle cx="17" cy="11.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const CameraIcon = ({ size = 22, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <path d="M4 8h3l2-3h6l2 3h3a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z" />
    <circle cx="12" cy="13" r="3.5" />
  </svg>
);

export const FamilyIcon = ({ size = 22, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <circle cx="8" cy="7" r="2.5" />
    <circle cx="16" cy="7" r="2.5" />
    <circle cx="12" cy="15" r="2" />
    <path d="M4 19c.5-2.5 2.3-4 4-4" />
    <path d="M20 19c-.5-2.5-2.3-4-4-4" />
    <path d="M8 21c.5-1.5 2-2.5 4-2.5s3.5 1 4 2.5" />
  </svg>
);

export const BriefcaseIcon = ({ size = 22, className }: IconProps) => (
  <svg {...base(size)} className={className} aria-hidden>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <line x1="3" y1="13" x2="21" y2="13" />
  </svg>
);
