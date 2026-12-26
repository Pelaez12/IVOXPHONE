import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { DISCOVER_CARDS, DiscoverCard } from '../data/catalog';
import { useReveal } from '../hooks/useReveal';

interface DiscoverIvoxProps {
  onSelectCard: (card: DiscoverCard) => void;
}

export const DiscoverIvox: React.FC<DiscoverIvoxProps> = ({ onSelectCard }) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const { ref: sectionRef, visible } = useReveal<HTMLElement>(0.08);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const updateScrollBounds = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanScrollPrev(el.scrollLeft > 4);
    setCanScrollNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollBounds();
    const el = scrollerRef.current;
    window.addEventListener('resize', updateScrollBounds);
    if (el) el.addEventListener('scroll', updateScrollBounds, { passive: true });
    return () => {
      window.removeEventListener('resize', updateScrollBounds);
      if (el) el.removeEventListener('scroll', updateScrollBounds);
    };
  }, [updateScrollBounds]);

  const scrollByCards = (direction: -1 | 1) => {
    scrollerRef.current?.scrollBy({ left: direction * 396, behavior: 'smooth' });
  };

  return (
    <section id="descubre" ref={sectionRef} className="w-full py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div
          className={`reveal-up flex flex-col justify-between gap-4 md:flex-row md:items-end ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div>
            <span className="mb-2.5 inline-block text-[11px] font-semibold tracking-[0.18em] text-[#A855F7] uppercase">
              Respaldo real · Cero improvisación
            </span>
            <h2
              className="font-display text-[36px] font-bold leading-[1.06] tracking-[-0.035em] sm:text-[48px] lg:text-[54px]"
              style={{ color: 'var(--ink-primary)' }}
            >
              Descubre IVOX PHONE.
            </h2>
          </div>
          <p
            className="max-w-[380px] text-[15px] leading-relaxed"
            style={{ color: 'var(--ink-secondary)' }}
          >
            Toca el botón <span className="font-semibold" style={{ color: 'var(--ink-primary)' }}>+</span> en cada tarjeta para conocer cómo protegemos tu compra paso a paso.
          </p>
        </div>
      </div>

      {/* Exact Apple Frame 06/07 Tall Portrait Editorial Cards */}
      <div className="mx-auto mt-12 max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div
          ref={scrollerRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4"
        >
          {DISCOVER_CARDS.map((card) => {
            const isLight = card.theme === 'light';
            const isBelowHeader = card.imageLayout === 'below-header';
            return (
              <article
                key={card.id}
                onClick={() => onSelectCard(card)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectCard(card);
                  }
                }}
                aria-label={`Más información sobre ${card.category}`}
                className="group relative flex h-[540px] w-[308px] shrink-0 cursor-pointer snap-start flex-col justify-between overflow-hidden rounded-[28px] transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 sm:h-[620px] sm:w-[372px]"
                style={{
                  backgroundColor: isLight ? '#F5F5F7' : '#0B0B0F',
                  boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
                }}
              >
                {isBelowHeader ? (
                  <>
                    {/* Clean dark editorial header so text never covers the subject's face */}
                    <div className="relative z-10 shrink-0 px-7 pt-4 pb-2 sm:px-8 sm:pt-5 sm:pb-2">
                      <p className="text-[13px] font-semibold tracking-[0.01em] text-white/80">
                        {card.category}
                      </p>
                      <h3 className="mt-1 font-display text-[22px] font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-[24px]">
                        {card.headline}
                      </h3>
                    </div>

                    {/* Cropped photo seated below header showing full face and complete IVOX bag */}
                    <div className="relative min-h-0 flex-1 overflow-hidden">
                      <img
                        src={card.image}
                        alt={card.headline}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.03]"
                      />
                      <div
                        className="pointer-events-none absolute inset-x-0 top-0 h-2.5"
                        style={{
                          background: 'linear-gradient(180deg, #0B0B0F 0%, rgba(11,11,15,0) 100%)',
                        }}
                      />
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-14"
                        style={{
                          background: 'linear-gradient(0deg, rgba(11,11,15,0.34) 0%, rgba(11,11,15,0) 100%)',
                        }}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    {/* Edge-to-Edge Studio / Store Photography */}
                    <img
                      src={card.image}
                      alt={card.headline}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04]"
                    />

                    {/* Top gradient scrim ensuring effortless typography legibility */}
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background: isLight
                          ? 'linear-gradient(180deg, rgba(245,245,247,0.96) 0%, rgba(245,245,247,0.75) 34%, rgba(245,245,247,0) 60%)'
                          : 'linear-gradient(180deg, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.48) 38%, rgba(0,0,0,0.08) 68%, rgba(0,0,0,0.5) 100%)',
                      }}
                    />

                    {/* Top-Left Category Eyebrow + Bold Display Headline */}
                    <div className="relative z-10 p-7 sm:p-8">
                      <p
                        className={`text-[13.5px] font-semibold tracking-[0.01em] ${
                          isLight ? 'text-[#1D1D1F]/75' : 'text-white/80'
                        }`}
                      >
                        {card.category}
                      </p>
                      <h3
                        className={`mt-2.5 font-display text-[25px] font-bold leading-[1.14] tracking-[-0.025em] sm:text-[28px] ${
                          isLight ? 'text-[#1D1D1F]' : 'text-white'
                        }`}
                      >
                        {card.headline}
                      </h3>
                    </div>
                  </>
                )}

                {/* Exact Apple Bottom-Right Circular "+" Expansion Button */}
                <div
                  className={
                    isBelowHeader
                      ? 'pointer-events-none absolute right-5 bottom-5 z-10 sm:right-6 sm:bottom-6'
                      : 'relative z-10 flex items-center justify-end p-5 sm:p-6'
                  }
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-110 ${
                      isLight
                        ? 'bg-[#1D1D1F] text-white group-hover:bg-[#A855F7]'
                        : 'bg-white/95 text-[#1D1D1F] group-hover:bg-[#A855F7] group-hover:text-white'
                    }`}
                  >
                    <Plus className="h-5 w-5" strokeWidth={2.1} />
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Exact Apple Frame 07 Carousel Prev/Next Controls (left-aligned on mobile so floating WhatsApp never overlaps) */}
        <div className="mt-8 flex items-center justify-between gap-3 sm:justify-end">
          <div className="flex items-center gap-2.5 sm:order-2">
            <button
              type="button"
              disabled={!canScrollPrev}
              onClick={() => scrollByCards(-1)}
              aria-label="Tarjeta anterior de Descubre IVOX"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-all duration-300 hover:scale-105 active:scale-95 disabled:pointer-events-none disabled:opacity-30 sm:h-9 sm:w-9"
              style={{
                backgroundColor: 'var(--bg-pill)',
                color: 'var(--ink-primary)',
              }}
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.7} />
            </button>
            <button
              type="button"
              disabled={!canScrollNext}
              onClick={() => scrollByCards(1)}
              aria-label="Siguiente tarjeta de Descubre IVOX"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-all duration-300 hover:scale-105 active:scale-95 disabled:pointer-events-none disabled:opacity-30 sm:h-9 sm:w-9"
              style={{
                backgroundColor: 'var(--bg-pill)',
                color: 'var(--ink-primary)',
              }}
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.7} />
            </button>
          </div>
          <span className="pr-14 text-[12px] font-medium sm:hidden" style={{ color: 'var(--ink-muted)' }}>
            Desliza para explorar →
          </span>
        </div>
      </div>
    </section>
  );
};
