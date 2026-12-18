import React from 'react';
import { CHAPTER_ITEMS, ChapterItem } from '../data/catalog';

interface ChapterNavProps {
  onSelectChapter: (item: ChapterItem) => void;
}

export const ChapterNav: React.FC<ChapterNavProps> = ({ onSelectChapter }) => {
  return (
    <section
      id="inicio"
      className="mx-auto max-w-[1280px] px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:px-8"
    >
      {/* Apple Frame 01 Monumental Header Row */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#A855F7]/25 bg-[#A855F7]/10 px-3 py-1 text-[10.5px] font-semibold tracking-[0.18em] text-[#A855F7] uppercase">
            IVOX PHONE · Revendedor Especialista en Lima
          </span>
          <h1
            className="font-display text-[52px] font-bold leading-[1.02] tracking-[-0.04em] sm:text-[72px] lg:text-[84px]"
            style={{ color: 'var(--ink-primary)' }}
          >
            iPhone
          </h1>
        </div>
        <p
          className="max-w-[340px] text-[18px] font-semibold leading-[1.28] tracking-[-0.02em] sm:text-[22px] md:pb-2 md:text-right"
          style={{ color: 'var(--ink-primary)' }}
        >
          Tu próximo iPhone.
          <span className="block font-medium" style={{ color: 'var(--ink-secondary)' }}>
            Original, legal y en tus manos hoy.
          </span>
        </p>
      </div>

      {/* Apple Frame 01 Visual Chapter Nav Strip (8 miniature thumbnails) */}
      <nav
        aria-label="Familia iPhone en IVOX"
        className="no-scrollbar mt-9 flex items-start gap-5 overflow-x-auto pb-3 pt-1 sm:gap-7 md:justify-between"
      >
        {CHAPTER_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectChapter(item)}
            className="group flex min-w-[82px] shrink-0 cursor-pointer flex-col items-center text-center focus:outline-none sm:min-w-[96px]"
          >
            <div
              className="relative mb-2.5 flex h-[62px] w-[62px] items-center justify-center overflow-hidden rounded-[18px] p-0.5 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-1 group-hover:scale-105 sm:h-[68px] sm:w-[68px]"
              style={{
                backgroundColor: 'var(--bg-band)',
                boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
              }}
            >
              <img
                src={item.thumbnail}
                alt={item.label}
                loading="eager"
                className="h-full w-full rounded-[16px] object-cover"
              />
            </div>
            <span
              className="text-[12px] font-medium leading-tight tracking-[-0.01em] transition-colors duration-300 group-hover:text-[#A855F7]"
              style={{ color: 'var(--ink-primary)' }}
            >
              {item.label}
            </span>
            {item.badge ? (
              <span
                className="mt-0.5 text-[10.5px] font-semibold tracking-[0.01em]"
                style={{
                  color: item.badge === 'Nuevo' ? 'var(--accent-new)' : '#A855F7',
                }}
              >
                {item.badge}
              </span>
            ) : (
              <span className="mt-0.5 h-[15px]" aria-hidden="true" />
            )}
          </button>
        ))}
      </nav>
    </section>
  );
};
