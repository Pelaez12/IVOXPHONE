import React from 'react';

interface IvoxLogoProps {
  /** 'auto' adapts cleanly to Light/Dark theme; 'light' forces white ink (for pitch-black surfaces) */
  variant?: 'auto' | 'light';
  showSlogan?: boolean;
  className?: string;
}

/**
 * Razor-sharp vector reproduction of the official IVOX PHONE wordmark,
 * preserving the signature violet (#A855F7) upper-right arm on the "X"
 * so it stays crisp on both Apple Light (#FFFFFF) and IVOX Obsidian (#000000).
 */
export const IvoxLogo: React.FC<IvoxLogoProps> = ({
  variant = 'auto',
  showSlogan = false,
  className = '',
}) => {
  const inkColor = variant === 'light' ? '#FFFFFF' : 'var(--ink-primary)';

  return (
    <span className={`inline-flex flex-col items-start select-none ${className}`}>
      <svg
        viewBox="0 0 218 46"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-[22px] w-auto"
        aria-label="IVOX PHONE"
      >
        {/* I */}
        <rect x="2" y="4" width="8.5" height="38" rx="4.25" fill={inkColor} />
        {/* V */}
        <path
          d="M23 5.5C22.1 4.4 23 3 24.4 3H30.2C31.3 3 32.3 3.5 33 4.4L47.5 28.2L62 4.4C62.7 3.5 63.7 3 64.8 3H70.6C72 3 72.9 4.4 72 5.5L51.5 39.2C50.5 40.9 48.8 42 46.8 42H48.2C46.2 42 44.5 40.9 43.5 39.2L23 5.5Z"
          fill={inkColor}
        />
        {/* O */}
        <rect
          x="84"
          y="7"
          width="50"
          height="32"
          rx="14"
          stroke={inkColor}
          strokeWidth="8.5"
        />
        {/* X — main diagonal + lower-left leg */}
        <path
          d="M150 4H160.5L210 42H199.5L150 4Z"
          fill={inkColor}
        />
        <path
          d="M150 42H160.5L177.2 29.2L171.5 24.6L150 42Z"
          fill={inkColor}
        />
        {/* X — signature IVOX violet upper-right accent stroke (#A855F7) */}
        <path
          d="M183.8 18.8L199.8 4H211C212.4 4 213.1 5.6 212.1 6.6L190.8 24.2C189.9 25 188.6 25 187.8 24.2L183.8 20.8C183 20.2 183 19.4 183.8 18.8Z"
          fill="#A855F7"
        />
      </svg>
      {showSlogan && (
        <span
          className="mt-1.5 text-[9px] font-medium tracking-[0.34em] uppercase"
          style={{ color: variant === 'light' ? 'rgba(255,255,255,0.72)' : 'var(--ink-secondary)' }}
        >
          TU PRÓXIMO iPHONE
        </span>
      )}
    </span>
  );
};
