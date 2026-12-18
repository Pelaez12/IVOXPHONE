import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { ConditionFilter, IPHONE_MODELS, IphoneModel } from '../data/catalog';
import { useReveal } from '../hooks/useReveal';

interface FamilyLineupProps {
  conditionFilter: ConditionFilter;
  onFilterChange: (filter: ConditionFilter) => void;
  highlightedModelId: string | null;
  onInspectModel: (model: IphoneModel) => void;
  onOpenCompare: () => void;
  onOpenQuote: (context: {
    model: string;
    condition: string;
    storage: string;
    finish: string;
  }) => void;
}

const FILTERS: ConditionFilter[] = ['Todos', 'Sellados', 'Open Box'];

export const FamilyLineup: React.FC<FamilyLineupProps> = ({
  conditionFilter,
  onFilterChange,
  highlightedModelId,
  onInspectModel,
  onOpenCompare,
  onOpenQuote,
}) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const { ref: sectionRef, visible } = useReveal<HTMLElement>(0.08);
  const [selectedFinishes, setSelectedFinishes] = useState<Record<string, number>>({});
  const [selectedStorages, setSelectedStorages] = useState<Record<string, string>>({});

  const visibleModels = IPHONE_MODELS.filter((m) => {
    if (conditionFilter === 'Todos') return true;
    if (conditionFilter === 'Sellados') return m.conditions.includes('Sellado');
    return m.conditions.includes('Open Box');
  });

  const scrollByCards = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 390, behavior: 'smooth' });
  };

  return (
    <section
      id="familia"
      ref={sectionRef}
      className="w-full py-24 sm:py-28 transition-colors duration-500"
      style={{ backgroundColor: 'var(--bg-band)' }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* Exact Apple Frame 04 Header Row: "Conoce a la familia." + "Comparar todos los modelos >" */}
        <div
          className={`reveal-up flex flex-col justify-between gap-5 md:flex-row md:items-end ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div>
            <span className="mb-2.5 inline-block text-[11px] font-semibold tracking-[0.18em] text-[#A855F7] uppercase">
              Catálogo verificado en tienda
            </span>
            <h2
              className="font-display text-[36px] font-bold leading-[1.06] tracking-[-0.035em] sm:text-[48px] lg:text-[54px]"
              style={{ color: 'var(--ink-primary)' }}
            >
              Conoce a la familia.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            {/* Condition Segmented Pill Filter */}
            <div
              className="inline-flex rounded-full p-1"
              style={{
                backgroundColor: 'var(--bg-card-elevated)',
                boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
              }}
            >
              {FILTERS.map((f) => {
                const active = conditionFilter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => onFilterChange(f)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-all duration-300 ${
                      active ? 'bg-[#1D1D1F] text-white dark:bg-white dark:text-black' : ''
                    }`}
                    style={
                      active
                        ? undefined
                        : { color: 'var(--ink-secondary)' }
                    }
                  >
                    {f}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenCompare}
              className="group inline-flex cursor-pointer items-center gap-1 text-[15px] font-medium text-[#0071E3] hover:underline"
            >
              <span>Comparar todos los modelos</span>
              <ChevronRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Apple Product Lineup Gallery (Exact Frame 04 / Frame 05 anatomy) */}
      <div className="mx-auto mt-12 max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div
          ref={scrollerRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {visibleModels.map((model) => {
            const finishIndex = selectedFinishes[model.id] ?? 0;
            const activeFinish = model.finishes[finishIndex] ?? model.finishes[0];
            const activeStorage = selectedStorages[model.id] ?? model.storages[0];
            const isHighlighted = highlightedModelId === model.id;
            const defaultCondition =
              conditionFilter === 'Open Box' && model.conditions.includes('Open Box')
                ? 'Open Box'
                : model.conditions[0];

            return (
              <article
                key={model.id}
                id={`model-${model.id}`}
                className={`group flex w-[310px] shrink-0 snap-start flex-col items-center text-center transition-transform duration-500 sm:w-[360px] ${
                  isHighlighted ? 'scale-[1.01]' : ''
                }`}
              >
                {/* Tonal Studio Product Portrait Card (Exact Apple Frame 04 rounded-[28px] card) */}
                <button
                  type="button"
                  onClick={() => onInspectModel(model)}
                  aria-label={`Ver ficha técnica de ${model.name}`}
                  className={`relative aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-[28px] p-0 text-left transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    isHighlighted ? 'ring-2 ring-[#A855F7] ring-offset-4 ring-offset-transparent' : ''
                  }`}
                  style={{ background: model.cardBackdrop }}
                >
                  {model.finishes.map((fin, fIdx) => (
                    <img
                      key={fin.name}
                      src={fin.image}
                      alt={`${model.name} en acabado ${fin.name}`}
                      loading={fIdx === 0 ? 'eager' : 'lazy'}
                      className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.04] ${
                        fIdx === finishIndex
                          ? 'opacity-100 scale-100'
                          : 'pointer-events-none opacity-0 scale-[1.02]'
                      }`}
                    />
                  ))}

                  {/* Subtle top-left legal verification & condition pill */}
                  <div className="relative z-10 flex flex-wrap gap-1.5 p-4">
                    {model.conditions.map((cond) => (
                      <span
                        key={cond}
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.02em] transition-colors duration-300 ${
                          activeFinish.isDarkCard
                            ? 'bg-black/50 text-white/95 ring-1 ring-white/18'
                            : 'bg-white/85 text-[#1D1D1F] ring-1 ring-black/8'
                        }`}
                      >
                        <ShieldCheck className="h-3 w-3 text-[#A855F7]" strokeWidth={2} />
                        {cond}
                      </span>
                    ))}
                  </div>
                </button>

                {/* Color Swatch Dots (Exact Apple Frame 05 centered dot row + active finish label) */}
                <div className="mt-5 flex flex-col items-center">
                  <div className="flex items-center gap-2" role="radiogroup" aria-label={`Acabados de ${model.name}`}>
                    {model.finishes.map((finish, idx) => {
                      const selected = idx === finishIndex;
                      return (
                        <button
                          key={finish.name}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          aria-label={finish.name}
                          title={finish.name}
                          onClick={() =>
                            setSelectedFinishes((prev) => ({ ...prev, [model.id]: idx }))
                          }
                          className={`h-3.5 w-3.5 cursor-pointer rounded-full transition-transform duration-300 ${
                            selected
                              ? 'scale-110 ring-2 ring-[#A855F7] ring-offset-2'
                              : 'opacity-85 hover:scale-110 hover:opacity-100'
                          }`}
                          style={{
                            backgroundColor: finish.hex,
                            boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.22)',
                          }}
                        />
                      );
                    })}
                  </div>
                  <span
                    className="mt-2 text-[11px] font-medium"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {activeFinish.name}
                  </span>
                </div>

                {/* Eyebrow + Model Name + 2-line Apple Tagline */}
                <div className="mt-2.5 flex min-h-[18px] items-center justify-center">
                  {model.eyebrow && (
                    <span
                      className="text-[12px] font-semibold tracking-[0.01em]"
                      style={{
                        color:
                          model.eyebrowTone === 'new'
                            ? 'var(--accent-new)'
                            : model.eyebrowTone === 'violet'
                            ? '#A855F7'
                            : 'var(--ink-secondary)',
                      }}
                    >
                      {model.eyebrow}
                    </span>
                  )}
                </div>

                <h3
                  className="mt-0.5 font-display text-[24px] font-bold leading-tight tracking-[-0.025em] sm:text-[26px]"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  {model.name}
                </h3>

                <p
                  className="mt-2 line-clamp-2 max-w-[300px] text-[14.5px] leading-[1.45]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {model.tagline}
                </p>

                {/* Storage Selector Chips + Transparent Price */}
                <div className="mt-4 flex items-center justify-center gap-1.5">
                  {model.storages.map((cap) => {
                    const active = cap === activeStorage;
                    return (
                      <button
                        key={cap}
                        type="button"
                        onClick={() =>
                          setSelectedStorages((prev) => ({ ...prev, [model.id]: cap }))
                        }
                        className="cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all duration-300"
                        style={{
                          backgroundColor: active ? 'var(--ink-primary)' : 'var(--bg-card-elevated)',
                          color: active ? 'var(--bg-page)' : 'var(--ink-secondary)',
                          boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
                        }}
                      >
                        {cap}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-3.5">
                  <p
                    className="font-display text-[17px] font-bold tracking-[-0.02em]"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {model.priceLabel}
                  </p>
                  <p className="mt-0.5 text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                    {model.priceNote}
                  </p>
                </div>

                {/* Exact Apple Frame 05 CTA Pair: Pill Button + Secondary Link > */}
                <div className="mt-5 flex items-center justify-center gap-5">
                  <button
                    type="button"
                    onClick={() => onInspectModel(model)}
                    className="cursor-pointer rounded-full bg-[#0071E3] px-5 py-2.5 text-[14px] font-medium text-white transition-all duration-300 hover:bg-[#0077ED] active:scale-[0.97]"
                  >
                    Más información
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenQuote({
                        model: model.name,
                        condition: defaultCondition,
                        storage: activeStorage,
                        finish: activeFinish.name,
                      })
                    }
                    className="group/cta inline-flex cursor-pointer items-center gap-0.5 text-[14.5px] font-medium text-[#0071E3] hover:underline"
                  >
                    <span>Cotizar</span>
                    <ChevronRight
                      className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-0.5"
                      strokeWidth={1.8}
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Exact Apple Frame 05 Bottom-Right Prev / Next Circular Buttons */}
        <div className="mt-8 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            aria-label="Modelo anterior de la familia"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
            style={{
              backgroundColor: 'var(--bg-pill)',
              color: 'var(--ink-primary)',
            }}
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.7} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCards(1)}
            aria-label="Siguiente modelo de la familia"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-all duration-300 hover:scale-105 active:scale-95"
            style={{
              backgroundColor: 'var(--bg-pill)',
              color: 'var(--ink-primary)',
            }}
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.7} />
          </button>
        </div>
      </div>
    </section>
  );
};
