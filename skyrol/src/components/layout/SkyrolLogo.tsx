'use client';

interface SkyrolLogoProps {
  size?: number;
  className?: string;
}

export default function SkyrolLogo({ size = 40, className = '' }: SkyrolLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Top half — coral */}
      <path
        d="M50 0C77.6142 0 100 22.3858 100 50H0C0 22.3858 22.3858 0 50 0Z"
        fill="#FF3B5C"
      />
      {/* White divider */}
      <rect x="0" y="48" width="100" height="4" rx="2" fill="white" />
      {/* Bottom half — dark */}
      <path
        d="M50 100C22.3858 100 0 77.6142 0 50H100C100 77.6142 77.6142 100 50 100Z"
        fill="#1E1E1E"
      />
    </svg>
  );
}
