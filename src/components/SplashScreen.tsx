import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

type IntroPhase = 'dots' | 'logo' | 'question' | 'return' | 'dock' | 'done';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const EASE_FLIP_OUT = [0.65, 0, 0.35, 1] as const;

/** Four circles create the continuous three-dot conveyor matching the FLEXQR intro 1:1. */
const MovingDots: React.FC = () => (
  <svg viewBox="0 0 24 24" width="64" height="64" fill="currentColor" aria-hidden="true">
    {[0, 1, 2, 3].map((index) => (
      <motion.circle
        key={index}
        cy="12"
        cx={index === 0 ? 4 : index * 8 - 4}
        r={index === 0 ? 0 : 3}
        animate={{ cx: [4, 4, 12, 20, 20, 4], r: [0, 3, 3, 3, 0, 0] }}
        transition={{
          duration: 2.004,
          repeat: Infinity,
          delay: -index * 0.501,
          times: [0, 0.2495, 0.499, 0.7485, 0.998, 1],
          ease: [0.36, 0.6, 0.31, 1],
        }}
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
  const [visible, setVisible] = useState(() =>
    ['/', '/index.html'].includes(window.location.pathname)
  );
  const [phase, setPhase] = useState<IntroPhase>('dots');
  const [dockTransform, setDockTransform] = useState({ dx: 0, dy: 0, scale: 1, hasTarget: false });

  const finish = useCallback(() => {
    setPhase('done');
    setVisible(false);
  }, []);

  // Re-open whenever replayKey increments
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
          hasTarget: true,
        });
      }
    };

    // Exact FLEXQR SplashScreen choreography timeline (0s -> 6.72s)
    const timers: number[] = [];
    timers.push(window.setTimeout(measureDock, 120));
    timers.push(window.setTimeout(() => setPhase('logo'), 3200));
    timers.push(window.setTimeout(() => setPhase('question'), 4250));
    timers.push(window.setTimeout(() => {
      measureDock();
      setPhase('return');
    }, 5800));
    timers.push(window.setTimeout(() => setPhase('dock'), 6050));
    timers.push(
      window.setTimeout(() => {
        if (header) {
          header.style.transition = 'opacity 240ms cubic-bezier(0.22, 1, 0.36, 1)';
          header.style.opacity = '1';
        }
      }, 6440)
    );
    timers.push(window.setTimeout(finish, 6750));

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
      {/* Pure obsidian black canvas fading out smoothly when logo flies to navbar */}
      <motion.div
        className="intro-black"
        initial={{ opacity: 1 }}
        animate={{ opacity: isDocking ? 0 : 1 }}
        transition={{ duration: 0.65, ease: EASE_OUT }}
      />

      <div className="intro-stage" aria-hidden="true">
        {/* Stage 1 (0s - 3.2s): Continuous 3-dot conveyor in IVOX Violet (#A855F7) */}
        <motion.div
          className="intro-dots"
          initial={{ opacity: 1 }}
          animate={{ opacity: showDots ? 1 : 0 }}
          transition={{ duration: 0.25, ease: EASE_OUT }}
        >
          <MovingDots />
        </motion.div>

        {/* Stage 2 & Stage 4: Giant IVOX wordmark that flips away in 3D then flies into Navbar */}
        <motion.div
          ref={logoRef}
          className="intro-logo"
          initial={{ opacity: 0, scale: 0.94, x: 0, y: 0 }}
          animate={
            isDocking
              ? {
                  x: dockTransform.dx,
                  y: dockTransform.dy,
                  scale: dockTransform.scale,
                  opacity: dockTransform.hasTarget ? 0 : 0,
                }
              : showLogoShell
              ? { opacity: 1, scale: 1, x: 0, y: 0 }
              : { opacity: 0, scale: 0.94, x: 0, y: 0 }
          }
          transition={
            isDocking
              ? {
                  x: { duration: 0.55, ease: EASE_OUT },
                  y: { duration: 0.55, ease: EASE_OUT },
                  scale: { duration: 0.55, ease: EASE_OUT },
                  opacity: { delay: 0.36, duration: 0.24, ease: EASE_OUT },
                }
              : { duration: 0.3, ease: EASE_OUT }
          }
        >
          <motion.span
            className="intro-logo-face"
            initial={{ rotateX: 0, opacity: 1 }}
            animate={
              isLogoFlippedAway
                ? { rotateX: -90, opacity: 0 }
                : { rotateX: 0, opacity: 1 }
            }
            transition={{
              duration: isLogoFlippedAway ? 0.4 : 0.16,
              ease: isLogoFlippedAway ? EASE_FLIP_OUT : EASE_OUT,
            }}
          >
            <SplashIvoxWordmark />
          </motion.span>
        </motion.div>

        {/* Stage 3 (4.25s - 5.8s): 3D perspective flip-in brand question */}
        <motion.p
          className="intro-question"
          aria-label="¿Cuál será tu próximo iPhone?"
          initial={{ opacity: 0, rotateX: 85, y: 8 }}
          animate={
            isQuestionVisible
              ? { opacity: 1, rotateX: 0, y: 0 }
              : phase === 'return' || phase === 'dock'
              ? { opacity: 0, rotateX: 0, y: -8 }
              : { opacity: 0, rotateX: 85, y: 8 }
          }
          transition={
            isQuestionVisible
              ? { delay: 0.22, duration: 0.42, ease: EASE_OUT }
              : { duration: 0.24, ease: EASE_OUT }
          }
        >
          <span>¿Cuál será tu</span>
          <span>próximo iPhone?</span>
        </motion.p>
      </div>

      <motion.button
        type="button"
        className="intro-skip"
        initial={{ opacity: 1 }}
        animate={{ opacity: isDocking ? 0 : 1 }}
        transition={{ duration: 0.25 }}
        onClick={(e) => {
          e.stopPropagation();
          finish();
        }}
      >
        Toca para comenzar
      </motion.button>
    </div>
  );
};
