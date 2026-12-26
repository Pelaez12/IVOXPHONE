import React from 'react';

interface IconProps {
  className?: string;
  monochrome?: boolean;
}

/** Official WhatsApp speech-bubble + handset glyph. Uses brand green unless monochrome is requested. */
export const WhatsAppIcon: React.FC<IconProps> = ({ className = 'h-4 w-4', monochrome = false }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.1-1.34a9.98 9.98 0 0 0 4.94 1.26h.01c5.52 0 10.01-4.49 10.01-10.02C22.06 6.49 17.56 2 12.04 2Zm0 18.23h-.01a8.3 8.3 0 0 1-4.23-1.16l-.3-.18-3.03.8.81-2.95-.2-.31a8.3 8.3 0 0 1-1.27-4.41c0-4.58 3.73-8.31 8.32-8.31a8.26 8.26 0 0 1 5.88 2.44 8.26 8.26 0 0 1 2.43 5.88c0 4.58-3.73 8.2-8.4 8.2Zm4.56-6.22c-.25-.13-1.48-.73-1.71-.81-.23-.08-.4-.13-.56.13-.17.25-.65.81-.79.98-.15.17-.29.19-.54.06-.25-.12-1.06-.39-2.01-1.24a7.55 7.55 0 0 1-1.39-1.73c-.15-.25-.02-.38.11-.51.11-.11.25-.29.38-.44.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.49-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.42 1.02 2.59c.13.17 1.77 2.7 4.28 3.78.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.58.21-1.08.15-1.19-.07-.1-.23-.17-.48-.29Z"
      fill={monochrome ? 'currentColor' : '#25D366'}
    />
  </svg>
);

/** Official 4-color Google Maps location pin. */
export const GoogleMapsIcon: React.FC<IconProps> = ({ className = 'h-4 w-4', monochrome = false }) => {
  if (monochrome) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M12 2a7.5 7.5 0 0 0-7.5 7.5c0 5.45 6.8 12.1 7.1 12.38a.58.58 0 0 0 .8 0c.3-.28 7.1-6.93 7.1-12.38A7.5 7.5 0 0 0 12 2Zm0 10.3a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path d="M12 2C7.86 2 4.5 5.36 4.5 9.5c0 1.38.38 2.67 1.03 3.78l5.55 7.98a1.12 1.12 0 0 0 1.84 0l5.55-7.98c.65-1.11 1.03-2.4 1.03-3.78C19.5 5.36 16.14 2 12 2Z" fill="#34A853" />
      <path d="M12 2c-1.8 0-3.45.64-4.74 1.7l4.74 5.8 4.74-5.8A7.46 7.46 0 0 0 12 2Z" fill="#EA4335" />
      <path d="M7.26 3.7A7.48 7.48 0 0 0 4.5 9.5c0 1.38.38 2.67 1.03 3.78L12 9.5 7.26 3.7Z" fill="#1A73E8" />
      <path d="M5.53 13.28 9.2 18.56 12 9.5l-6.47 3.78Z" fill="#FBBC04" />
      <path d="M12 9.5l6.47-3.78a7.47 7.47 0 0 0-1.73-2.02L12 9.5Z" fill="#4285F4" />
      <circle cx="12" cy="9.5" r="2.9" fill="#FFFFFF" />
    </svg>
  );
};

/** Official TikTok musical note mark. */
export const TikTokIcon: React.FC<IconProps> = ({ className = 'h-4 w-4', monochrome = true }) => (
  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    {!monochrome && (
      <path
        d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-1.82-2.47V9.77a5.73 5.73 0 1 0 4.91 5.63V8.73A7.34 7.34 0 0 0 19.83 10V6.9a4.28 4.28 0 0 1-3.23-1.08Z"
        fill="#25F4EE"
        transform="translate(-0.7 -0.4)"
      />
    )}
    {!monochrome && (
      <path
        d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-1.82-2.47V9.77a5.73 5.73 0 1 0 4.91 5.63V8.73A7.34 7.34 0 0 0 19.83 10V6.9a4.28 4.28 0 0 1-3.23-1.08Z"
        fill="#FE2C55"
        transform="translate(0.7 0.4)"
      />
    )}
    <path
      d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-1.82-2.47V9.77a5.73 5.73 0 1 0 4.91 5.63V8.73A7.34 7.34 0 0 0 19.83 10V6.9a4.28 4.28 0 0 1-3.23-1.08Z"
      fill="currentColor"
    />
  </svg>
);

/** Official Instagram rounded camera glyph (optional authentic gradient). */
export const InstagramIcon: React.FC<IconProps> = ({ className = 'h-4 w-4', monochrome = false }) => {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const gradId = `ig-brand-grad-${uid}`;
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {!monochrome && (
        <defs>
          <radialGradient id={gradId} cx="30%" cy="107%" r="150%">
            <stop offset="0%" stopColor="#FDF497" />
            <stop offset="5%" stopColor="#FDF497" />
            <stop offset="45%" stopColor="#FD5949" />
            <stop offset="60%" stopColor="#D6249F" />
            <stop offset="90%" stopColor="#285AEB" />
          </radialGradient>
        </defs>
      )}
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="6"
        fill={monochrome ? 'none' : `url(#${gradId})`}
        stroke={monochrome ? 'currentColor' : 'none'}
        strokeWidth={monochrome ? 1.9 : 0}
      />
      <circle
        cx="12"
        cy="12"
        r="4.2"
        stroke={monochrome ? 'currentColor' : '#FFFFFF'}
        strokeWidth="1.9"
      />
      <circle cx="17.5" cy="6.6" r="1.15" fill={monochrome ? 'currentColor' : '#FFFFFF'} />
    </svg>
  );
};
