import React, { useState, useEffect, useCallback } from 'react';
import { ArrowUpRight, ChevronRight, Pause, Play } from 'lucide-react';
import { HERO_SLIDES, HeroSlide } from '../data/catalog';

interface HeroCarouselProps {
  onOpenQuote: (context?: { model?: string; condition?: string }) => void;
  onInspectModel: (modelId: string) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({
  onOpenQuote,
  onInspectModel,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const nextSlide = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(nextSlide, 6500);
    return () => window.clearInterval(timer);
  }, [isPlaying, nextSlide]);

  const currentSlide: HeroSlide = HERO_SLIDES[activeIndex];
  const isDarkSlide = currentSlide.theme === 'dark';

  const handlePrimaryAction = (slide: HeroSlide) => {
    if (slide.id === 'slide-ivox-store') {
      document.getElementById('ubicacion')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    onOpenQuote({ model: slide.modelName, condition: 'Sellado' });
  };

  const handleSecondaryAction = (slide: HeroSlide) => {
    if (slide.modelId) {
      onInspectModel(slide.modelId);
      return;
    }
    document.getElementById('familia')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      aria-label="Galería principal IVOX PHONE"
      className="mx-auto max-w-[1360px] px-4 pb-16 sm:px-6 lg:px-8"
    >
      {/* Double-Bezel Outer Enclosure matching Apple's rounded-[28px] priority-router stage */}
      <div
        className="rounded-[32px] p-1.5 transition-colors duration-500"
        style={{
          backgroundColor: 'var(--bg-band)',
          boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
        }}
      >
        <div
          className="relative overflow-hidden rounded-[26px] transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
          style={{
            backgroundColor: isDarkSlide ? '#000000' : '#F5F5F7',
          }}
        >
          {/* Full-bleed Apple Frame 01/02/03 Hero Stage */}
          <div className="relative flex min-h-[540px] flex-col justify-between sm:min-h-[620px] lg:min-h-[680px]">
            {/* Background Studio Photograph with smooth crossfade */}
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
                  className={`h-full w-full ${
                    slide.theme === 'light'
                      ? 'object-contain object-bottom px-6 pt-28 mix-blend-multiply sm:pt-32'
                      : `object-cover ${slide.imagePosition ?? 'object-center'}`
                  }`}
                />
                {/* Top readability veil matching Apple's exact typographic contrast */}
                {slide.theme === 'dark' ? (
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.34) 36%, rgba(0,0,0,0.08) 65%, rgba(0,0,0,0.52) 100%)',
                    }}
                  />
                ) : (
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(245,245,247,0.92) 0%, rgba(245,245,247,0.28) 38%, rgba(245,245,247,0) 68%)',
                    }}
                  />
                )}
              </div>
            ))}

            {/* Top Row: Exact Apple Frame 01 / Frame 02 Header Bar inside the Hero Card */}
            <div className="relative z-10 flex flex-col justify-between gap-6 px-6 pt-8 sm:px-12 sm:pt-11 md:flex-row md:items-start lg:px-14 lg:pt-12">
              <div className="max-w-[600px]">
                <span
                  className={`mb-2.5 inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-semibold tracking-[0.04em] ${
                    isDarkSlide
                      ? 'border border-white/15 bg-white/10 text-white/90'
                      : 'border border-black/8 bg-black/5 text-[#1D1D1F]'
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#A855F7]" />
                  {currentSlide.badgeText}
                </span>
                <h2
                  className={`font-display text-[36px] font-bold leading-[1.06] tracking-[-0.035em] sm:text-[50px] lg:text-[56px] ${
                    isDarkSlide ? 'text-white' : 'text-[#1D1D1F]'
                  }`}
                >
                  {currentSlide.modelName}
                </h2>
                <p
                  className={`mt-2 text-[18px] font-medium leading-[1.3] tracking-[-0.015em] sm:text-[23px] ${
                    isDarkSlide ? 'text-white/85' : 'text-[#1D1D1F]/80'
                  }`}
                >
                  {currentSlide.headline}
                </p>
              </div>

              {/* Right-aligned Apple Pill CTAs (Button-in-Button + Link >) */}
              <div className="flex flex-wrap items-center gap-4 md:pt-2">
                <button
                  type="button"
                  onClick={() => handlePrimaryAction(currentSlide)}
                  className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#0071E3] py-2 pl-5 pr-2 text-[14px] font-semibold text-white transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#0077ED] active:scale-[0.98]"
                >
                  <span>{currentSlide.primaryCta}</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/18 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSecondaryAction(currentSlide)}
                  className={`group inline-flex cursor-pointer items-center gap-1 text-[15px] font-medium transition-opacity hover:opacity-80 ${
                    isDarkSlide ? 'text-[#2997FF]' : 'text-[#0066CC]'
                  }`}
                >
                  <span>{currentSlide.secondaryCta}</span>
                  <ChevronRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    strokeWidth={1.8}
                  />
                </button>
              </div>
            </div>

            {/* Bottom subtle corner info bar */}
            <div className="relative z-10 flex items-center justify-between px-6 pb-6 sm:px-12 sm:pb-7 lg:px-14">
              <div
                className={`text-[12px] font-medium tracking-[0.01em] ${
                  isDarkSlide ? 'text-white/65' : 'text-[#1D1D1F]/65'
                }`}
              >
                Garantía física real · Accesorios de regalo · Galería Center, Jesús María
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                {HERO_SLIDES.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    className={`cursor-pointer rounded-full px-3 py-1 text-[11.5px] font-medium transition-all duration-300 ${
                      i === activeIndex
                        ? isDarkSlide
                          ? 'bg-white text-black'
                          : 'bg-[#1D1D1F] text-white'
                        : isDarkSlide
                        ? 'bg-white/12 text-white/75 hover:bg-white/22'
                        : 'bg-black/6 text-[#1D1D1F]/70 hover:bg-black/12'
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

      {/* Exact Apple Frame 03 Bottom Pill Dots + Play/Pause Circular Button */}
      <div className="mt-5 flex items-center justify-center gap-3">
        <div
          role="tablist"
          aria-label="Seleccionar destaque principal"
          className="flex items-center gap-2.5 rounded-full px-4 py-2.5"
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
                className={`relative h-2 cursor-pointer overflow-hidden rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  active ? 'w-11' : 'w-2 opacity-45 hover:opacity-80'
                }`}
                style={{ backgroundColor: 'var(--ink-primary)' }}
              >
                {active && isPlaying && (
                  <span
                    key={`${activeIndex}-play`}
                    className="hero-progress-bar absolute inset-0 rounded-full bg-[#A855F7]"
                  />
                )}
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
