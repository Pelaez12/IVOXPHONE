import React, { useCallback, useEffect, useRef, useState } from 'react';

type IntroPhase = 'dots' | 'logo' | 'question' | 'return' | 'dock' | 'done';

const INTRO_SEEN_KEY = 'ivox_intro_seen_v1';

/** Four pure-CSS GPU circles create the three-dot conveyor matching the FLEXQR intro without JS animation overhead. */
const MovingDots: React.FC = () => (
  <svg viewBox="0 0 24 24" width="64" height="64" fill="currentColor" aria-hidden="true">
    {[0, 1, 2, 3].map((index) => (
      <circle
        key={index}
        cx="0"
        cy="12"
        r="3"
        className="intro-dot-node"
        style={{ animationDelay: `${-index * 0.3375}s` }}
      />
    ))}
  </svg>
);

/** Crisp white + IVOX violet (#A855F7) geometric wordmark matching Navbar's IvoxLogo proportions 1:1. */
const SplashIvoxWordmark: React.FC = () => (
  <svg
    viewBox="0 0 218 46"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="intro-logo-svg"
    aria-hidden="true"
  >
    <rect x="2" y="4" width="8.5" height="38" rx="4.25" fill="#FFFFFF" />
    <path
      d="M23 5.5C22.1 4.4 23 3 24.4 3H30.2C31.3 3 32.3 3.5 33 4.4L47.5 28.2L62 4.4C62.7 3.5 63.7 3 64.8 3H70.6C72 3 72.9 4.4 72 5.5L51.5 39.2C50.5 40.9 48.8 42 46.8 42H48.2C46.2 42 44.5 40.9 43.5 39.2L23 5.5Z"
      fill="#FFFFFF"
    />
    <rect x="84" y="7" width="50" height="32" rx="14" stroke="#FFFFFF" strokeWidth="8.5" />
    <path d="M150 4H160.5L210 42H199.5L150 4Z" fill="#FFFFFF" />
    <path d="M150 42H160.5L177.2 29.2L171.5 24.6L150 42Z" fill="#FFFFFF" />
    <path
      d="M183.8 18.8L199.8 4H211C212.4 4 213.1 5.6 212.1 6.6L190.8 24.2C189.9 25 188.6 25 187.8 24.2L183.8 20.8C183 20.2 183 19.4 183.8 18.8Z"
      fill="#A855F7"
    />
  </svg>
);

interface SplashScreenProps {
  /** Optional replay key; incrementing replays the intro on demand */
  replayKey?: number;
  onComplete?: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ replayKey = 0, onComplete }) => {
  const logoRef = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(() => {
    if (!['/', '/index.html'].includes(window.location.pathname)) return false;
    try {
      return window.sessionStorage.getItem(INTRO_SEEN_KEY) !== '1';
    } catch {
      return true;
    }
  });
  const [phase, setPhase] = useState<IntroPhase>('dots');
  const [dockTransform, setDockTransform] = useState({ dx: 0, dy: 0, scale: 1 });

  const finish = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
    } catch {
      // ignore private storage restrictions
    }
    setPhase('done');
    setVisible(false);
  }, []);

  // Re-open whenever replayKey increments ("Repetir intro" in footer)
  useEffect(() => {
    if (replayKey > 0) {
      setPhase('dots');
      setVisible(true);
    }
  }, [replayKey]);

  useEffect(() => {
    if (!visible) onComplete?.();
  }, [visible, onComplete]);

  useEffect(() => {
    if (!visible) return;

    const header = document.getElementById('header-ivox-brand');
    const content = document.getElementById('app-content') as (HTMLElement & { inert: boolean }) | null;
    const previousOverflow = document.body.style.overflow;
    const previousOpacity = header?.style.opacity ?? '';
    const previousTransition = header?.style.transition ?? '';
    const previousInert = content?.inert ?? false;

    if (header) header.style.opacity = '0';
    if (content) content.inert = true;
    document.body.style.overflow = 'hidden';

    const measureDock = () => {
      const logoEl = logoRef.current;
      const targetEl = document.getElementById('header-ivox-brand');
      if (!logoEl || !targetEl) return;
      const source = logoEl.getBoundingClientRect();
      const target = targetEl.getBoundingClientRect();
      if (source.height > 0 && target.height > 0) {
        setDockTransform({
          dx: target.left - source.left,
          dy: target.top - source.top,
          scale: target.height / source.height,
        });
      }
    };

    // Snappy IVOX intro choreography (~2.8s total)
    const timers: number[] = [];
    timers.push(window.setTimeout(measureDock, 80));
    timers.push(window.setTimeout(() => setPhase('logo'), 820));
    timers.push(window.setTimeout(() => setPhase('question'), 1400));
    timers.push(
      window.setTimeout(() => {
        measureDock();
        setPhase('return');
      }, 2120)
    );
    timers.push(window.setTimeout(() => setPhase('dock'), 2280));
    timers.push(
      window.setTimeout(() => {
        if (header) {
          header.style.transition = 'opacity 200ms cubic-bezier(0.22, 1, 0.36, 1)';
          header.style.opacity = '1';
        }
      }, 2560)
    );
    timers.push(window.setTimeout(finish, 2800));

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') finish();
    };

    window.addEventListener('keydown', handleEscape);
    window.addEventListener('orientationchange', finish);

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
      if (header) {
        header.style.opacity = previousOpacity;
        header.style.transition = previousTransition;
      }
      if (content) content.inert = previousInert;
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
      window.removeEventListener('orientationchange', finish);
    };
  }, [visible, replayKey, finish]);

  if (!visible) return null;

  const showDots = phase === 'dots';
  const showLogoShell = phase === 'logo' || phase === 'question' || phase === 'return' || phase === 'dock';
  const isLogoFlippedAway = phase === 'question';
  const isQuestionVisible = phase === 'question';
  const isDocking = phase === 'dock';

  return (
    <div
      className="intro-screen"
      role="dialog"
      aria-modal="true"
      aria-label="Bienvenido a IVOX PHONE"
      onClick={finish}
    >
      <div className="intro-black" style={{ opacity: isDocking ? 0 : 1 }} />

      <div className="intro-stage" aria-hidden="true">
        <div className="intro-dots" style={{ opacity: showDots ? 1 : 0 }}>
          <MovingDots />
        </div>

        <div
          ref={logoRef}
          className="intro-logo"
          style={{
            opacity: isDocking ? 0 : showLogoShell ? 1 : 0,
            transform: isDocking
              ? `translate3d(${dockTransform.dx}px, ${dockTransform.dy}px, 0) scale(${dockTransform.scale})`
              : showLogoShell
              ? 'translate3d(0, 0, 0) scale(1)'
              : 'translate3d(0, 0, 0) scale(0.94)',
            transition: isDocking
              ? 'transform 420ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms cubic-bezier(0.22, 1, 0.36, 1) 260ms'
              : 'transform 240ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <span
            className="intro-logo-face"
            style={{
              transform: isLogoFlippedAway ? 'rotateX(-90deg)' : 'rotateX(0deg)',
              opacity: isLogoFlippedAway ? 0 : 1,
            }}
          >
            <SplashIvoxWordmark />
          </span>
        </div>

        <p
          className="intro-question"
          aria-label="¿Cuál será tu próximo iPhone?"
          style={{
            opacity: isQuestionVisible ? 1 : 0,
            transform: isQuestionVisible
              ? 'rotateX(0deg) translateY(0)'
              : phase === 'return' || phase === 'dock'
              ? 'rotateX(0deg) translateY(-8px)'
              : 'rotateX(85deg) translateY(8px)',
            transition: isQuestionVisible
              ? 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1) 110ms, opacity 280ms cubic-bezier(0.22, 1, 0.36, 1) 110ms'
              : 'transform 200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 200ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <span>¿Cuál será tu</span>
          <span>próximo iPhone?</span>
        </p>
      </div>

      <button
        type="button"
        className="intro-skip"
        style={{ opacity: isDocking ? 0 : 1 }}
        onClick={(e) => {
          e.stopPropagation();
          finish();
        }}
      >
        Toca para comenzar
      </button>
    </div>
  );
};
