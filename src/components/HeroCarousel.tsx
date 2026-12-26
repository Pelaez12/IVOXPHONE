import React, { useState, useEffect, useCallback, useRef } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { buildWhatsappUrl } from '../data/brandConfig';
import { HERO_SLIDES, HeroSlide } from '../data/catalog';
import { GoogleMapsIcon, WhatsAppIcon } from './BrandIcons';

interface HeroCarouselProps {
  onInspectModel: (modelId: string) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ onInspectModel }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) >= 42) {
      if (delta < 0) nextSlide();
      else prevSlide();
    }
  };

  const handleTablistKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    }
  };

  useEffect(() => {
    if (!isPlaying || isPausedByHover) return;
    const timer = window.setInterval(nextSlide, 6500);
    return () => window.clearInterval(timer);
  }, [isPlaying, isPausedByHover, nextSlide]);

  const currentSlide: HeroSlide = HERO_SLIDES[activeIndex];
  const isStoreSlide = currentSlide.id === 'slide-ivox-store';

  const whatsappHref = buildWhatsappUrl({
    model: currentSlide.modelName,
    condition: currentSlide.quoteCondition,
    storage: currentSlide.quoteStorage,
    sim: currentSlide.quoteSim,
    price: currentSlide.quotePrice,
  });

  const handleSecondaryAction = (slide: HeroSlide) => {
    if (isStoreSlide) {
      document.getElementById('familia')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    onInspectModel(slide.modelId);
  };

  return (
    <section
      aria-label="Galería principal IVOX PHONE"
      className="mx-auto max-w-[1360px] px-4 pb-16 sm:px-6 lg:px-8"
      onMouseEnter={() => setIsPausedByHover(true)}
      onMouseLeave={() => setIsPausedByHover(false)}
      onFocusCapture={() => setIsPausedByHover(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPausedByHover(false);
        }
      }}
    >
      <div
        className="group/hero rounded-[32px] p-1.5 transition-colors duration-500"
        style={{
          backgroundColor: 'var(--bg-band)',
          boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
        }}
      >
        <div
          className="relative overflow-hidden rounded-[26px] transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
          style={{ backgroundColor: '#000000' }}
        >
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative flex min-h-[520px] flex-col justify-between sm:min-h-[620px] lg:min-h-[680px]"
          >
            {HERO_SLIDES.map((slide, idx) => (
              <div
                key={slide.id}
                aria-hidden={idx !== activeIndex}
                className={`pointer-events-none absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  idx === activeIndex ? 'scale-100 opacity-100' : 'scale-[1.02] opacity-0'
                }`}
              >
                <img
                  src={slide.image}
                  alt={slide.modelName}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  fetchPriority={idx === 0 ? 'high' : 'low'}
                  className={`h-full w-full object-cover ${slide.imagePosition ?? 'object-center'}`}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.28) 38%, rgba(0,0,0,0.06) 66%, rgba(0,0,0,0.58) 100%)',
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(0,0,0,0.68) 0%, rgba(0,0,0,0.22) 55%, rgba(0,0,0,0) 100%)',
                  }}
                />
              </div>
            ))}

            {/* Desktop Prev/Next subtle glass controls */}
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Slide anterior"
              className="absolute left-4 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/45 text-white opacity-0 backdrop-blur-md transition-all duration-300 hover:bg-black/70 focus-visible:opacity-100 group-hover/hero:opacity-100 md:flex"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Siguiente slide"
              className="absolute right-4 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/45 text-white opacity-0 backdrop-blur-md transition-all duration-300 hover:bg-black/70 focus-visible:opacity-100 group-hover/hero:opacity-100 md:flex"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.8} />
            </button>

            <div className="relative z-10 flex flex-col justify-between gap-5 px-5 pt-7 sm:gap-6 sm:px-12 sm:pt-11 md:flex-row md:items-start lg:px-14 lg:pt-12">
              <div className="max-w-[600px]">
                <span className="mb-2.5 inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10.5px] font-semibold tracking-[0.03em] text-white/90 sm:text-[11px]">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#A855F7]" />
                  <span className="leading-tight">{currentSlide.badgeText}</span>
                </span>
                <h2 className="font-display text-[32px] font-bold leading-[1.06] tracking-[-0.035em] text-white sm:text-[50px] lg:text-[56px]">
                  {currentSlide.modelName}
                </h2>
                <p className="mt-2 text-[16px] font-medium leading-[1.32] tracking-[-0.015em] text-white/85 sm:text-[23px]">
                  {currentSlide.headline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 md:pt-2">
                {isStoreSlide ? (
                  <a
                    href="#ubicacion"
                    className="group inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[#0071E3] py-1.5 pl-3.5 pr-1.5 text-[13.5px] font-semibold text-white transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#0077ED] active:scale-[0.98] sm:gap-2.5 sm:py-2 sm:pl-4 sm:pr-2 sm:text-[14px]"
                  >
                    <GoogleMapsIcon className="h-4 w-4 shrink-0" monochrome />
                    <span>{currentSlide.primaryCta}</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/18 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </span>
                  </a>
                ) : (
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full bg-[#0071E3] py-1.5 pl-3.5 pr-1.5 text-[13.5px] font-semibold text-white transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#0077ED] active:scale-[0.98] sm:gap-2.5 sm:py-2 sm:pl-4 sm:pr-2 sm:text-[14px]"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" monochrome />
                    <span>{currentSlide.primaryCta}</span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/18 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                    </span>
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => handleSecondaryAction(currentSlide)}
                  className="group inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap py-1.5 text-[14px] font-medium text-[#2997FF] transition-opacity hover:opacity-80 sm:text-[15px]"
                >
                  <span>{currentSlide.secondaryCta}</span>
                  <ChevronRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    strokeWidth={1.8}
                  />
                </button>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between px-6 pb-6 sm:px-12 sm:pb-7 lg:px-14">
              <div className="text-[12px] font-medium tracking-[0.01em] text-white/65">
                Series 13 a 18 Pro Max · WhatsApp +51 936 148 252 · Galería Center, Stand 125
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                {HERO_SLIDES.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-medium transition-all duration-300 ${
                      i === activeIndex
                        ? 'bg-white text-black'
                        : 'bg-white/12 text-white/75 hover:bg-white/22'
                    }`}
                  >
                    {s.tabLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-center gap-3">
        <div
          role="tablist"
          aria-label="Seleccionar destaque principal"
          onKeyDown={handleTablistKeyDown}
          className="flex items-center gap-1 rounded-full px-3 py-1"
          style={{ backgroundColor: 'var(--bg-pill)' }}
        >
          {HERO_SLIDES.map((slide, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={slide.id}
                role="tab"
                type="button"
                aria-selected={active}
                aria-label={slide.tabLabel}
                onClick={() => setActiveIndex(idx)}
                className="flex cursor-pointer items-center justify-center px-1 py-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] rounded-full"
              >
                <span
                  className={`relative block h-2 overflow-hidden rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    active ? 'w-10' : 'w-2 opacity-45 hover:opacity-80'
                  }`}
                  style={{ backgroundColor: 'var(--ink-primary)' }}
                >
                  {active && isPlaying && (
                    <span
                      key={`${activeIndex}-play`}
                      style={{ animationPlayState: isPausedByHover ? 'paused' : 'running' }}
                      className="hero-progress-bar absolute inset-0 rounded-full bg-[#A855F7]"
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={isPlaying ? 'Pausar galería principal' : 'Reproducir galería principal'}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-all duration-300 active:scale-95"
          style={{
            backgroundColor: 'var(--bg-pill)',
            color: 'var(--ink-primary)',
          }}
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5 fill-current" strokeWidth={1.6} />
          ) : (
            <Play className="ml-0.5 h-3.5 w-3.5 fill-current" strokeWidth={1.6} />
          )}
        </button>
      </div>
    </section>
  );
};
