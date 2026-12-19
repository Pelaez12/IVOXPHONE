import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { buildWhatsappUrl } from '../data/brandConfig';
import {
  ConditionFilter,
  IPHONE_MODELS,
  IphoneModel,
  SeriesFilter,
} from '../data/catalog';
import { useReveal } from '../hooks/useReveal';
import { WhatsAppIcon } from './BrandIcons';

interface FamilyLineupProps {
  conditionFilter: ConditionFilter;
  seriesFilter: SeriesFilter;
  onFilterChange: (filter: ConditionFilter) => void;
  onSeriesChange: (series: SeriesFilter) => void;
  highlightedModelId: string | null;
  onInspectModel: (model: IphoneModel) => void;
  onOpenCompare: () => void;
}

const CONDITION_FILTERS: ConditionFilter[] = ['Todos', 'Sellados', 'Open Box'];
const SERIES_FILTERS: SeriesFilter[] = [
  'Todas',
  'Serie 18',
  'Serie 17',
  'Serie 16',
  'Serie 15',
  'Serie 14',
  'Serie 13',
];

export const FamilyLineup: React.FC<FamilyLineupProps> = ({
  conditionFilter,
  seriesFilter,
  onFilterChange,
  onSeriesChange,
  highlightedModelId,
  onInspectModel,
  onOpenCompare,
}) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const { ref: sectionRef, visible } = useReveal<HTMLElement>(0.02);
  const [selectedFinishes, setSelectedFinishes] = useState<Record<string, number>>({});
  const [selectedVariantIds, setSelectedVariantIds] = useState<Record<string, string>>({});

  const visibleModels = IPHONE_MODELS.filter((m) => {
    const matchesCondition =
      conditionFilter === 'Todos' ||
      (conditionFilter === 'Sellados'
        ? m.conditions.includes('Sellado')
        : m.conditions.includes('Open Box'));
    const matchesSeries = seriesFilter === 'Todas' || m.series === seriesFilter;
    return matchesCondition && matchesSeries;
  });

  const scrollByCards = (direction: -1 | 1) => {
    scrollerRef.current?.scrollBy({ left: direction * 390, behavior: 'smooth' });
  };

  return (
    <section
      id="familia"
      ref={sectionRef}
      className="w-full py-24 sm:py-28 transition-colors duration-500"
      style={{ backgroundColor: 'var(--bg-band)' }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div
          className={`reveal-up flex flex-col justify-between gap-5 md:flex-row md:items-end ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div>
            <span className="mb-2.5 inline-block text-[11px] font-semibold tracking-[0.18em] text-[#A855F7] uppercase">
              Catálogo oficial IVOX · Series 13 a 18 Pro Max ({visibleModels.length})
            </span>
            <h2
              className="font-display text-[36px] font-bold leading-[1.06] tracking-[-0.035em] sm:text-[48px] lg:text-[54px]"
              style={{ color: 'var(--ink-primary)' }}
            >
              Conoce a la familia.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div
              className="inline-flex rounded-full p-1"
              style={{
                backgroundColor: 'var(--bg-card-elevated)',
                boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
              }}
            >
              {CONDITION_FILTERS.map((f) => {
                const active = conditionFilter === f;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => onFilterChange(f)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold transition-all duration-300 ${
                      active ? 'bg-[#1D1D1F] text-white dark:bg-white dark:text-black' : ''
                    }`}
                    style={active ? undefined : { color: 'var(--ink-secondary)' }}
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
              <span>Comparar modelos</span>
              <ChevronRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </button>
          </div>
        </div>

        {/* Series quick-filter pills */}
        <div className="no-scrollbar mt-7 flex items-center gap-2 overflow-x-auto pb-1">
          {SERIES_FILTERS.map((sf) => {
            const active = seriesFilter === sf;
            return (
              <button
                key={sf}
                type="button"
                onClick={() => {
                  onSeriesChange(sf);
                  scrollerRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                }}
                className="shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition-all duration-300"
                style={{
                  backgroundColor: active ? '#A855F7' : 'var(--bg-card-elevated)',
                  color: active ? '#FFFFFF' : 'var(--ink-secondary)',
                  boxShadow: active ? 'none' : 'inset 0 0 0 1px var(--border-hairline)',
                }}
              >
                {sf}
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal Apple Product Lineup Gallery */}
      <div className="mx-auto mt-10 max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div
          ref={scrollerRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
        >
          {visibleModels.map((model, modelIdx) => {
            const finishIndex = selectedFinishes[model.id] ?? 0;
            const activeFinish = model.finishes[finishIndex] ?? model.finishes[0];

            // Pick variants matching active condition filter when applicable
            const matchingVariants =
              conditionFilter === 'Sellados'
                ? model.variants.filter((v) => v.condition === 'Sellado')
                : conditionFilter === 'Open Box'
                ? model.variants.filter((v) => v.condition !== 'Sellado')
                : model.variants;
            const availableVariants =
              matchingVariants.length > 0 ? matchingVariants : model.variants;

            const chosenVariantId = selectedVariantIds[model.id];
            const activeVariant =
              availableVariants.find((v) => v.id === chosenVariantId) ?? availableVariants[0];

            const isHighlighted = highlightedModelId === model.id;

            const quoteUrl = buildWhatsappUrl({
              model: model.name,
              condition:
                activeVariant.condition === 'Sellado'
                  ? 'Nuevo Sellado'
                  : activeVariant.condition,
              storage: activeVariant.storage,
              sim: activeVariant.sim,
              finish: activeFinish.name,
              price: activeVariant.price,
            });

            return (
              <article
                key={model.id}
                id={`model-${model.id}`}
                className={`group flex w-[288px] shrink-0 snap-start flex-col items-center text-center transition-transform duration-500 sm:w-[362px] ${
                  isHighlighted ? 'scale-[1.01]' : ''
                }`}
              >
                {/* Condition badges kept neatly above the studio frame so camera lenses stay unobstructed */}
                <div className="mb-2.5 flex min-h-[26px] flex-wrap items-center justify-center gap-1.5">
                  {model.conditions.map((cond) => (
                    <span
                      key={cond}
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold tracking-[0.02em]"
                      style={{
                        backgroundColor: 'var(--bg-card-elevated)',
                        color: 'var(--ink-primary)',
                        boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
                      }}
                    >
                      <ShieldCheck className="h-3 w-3 text-[#A855F7]" strokeWidth={2} />
                      {cond === 'Sellado' ? 'Nuevo Sellado' : cond}
                    </span>
                  ))}
                </div>

                {/* Studio Product Card using exact selected official Apple images */}
                <button
                  type="button"
                  onClick={() => onInspectModel(model)}
                  aria-label={`Ver ficha y todos los precios de ${model.name}`}
                  className={`relative h-[308px] w-full cursor-pointer overflow-hidden rounded-[28px] p-0 text-left transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] sm:h-auto sm:aspect-[3/4] ${
                    isHighlighted
                      ? 'ring-2 ring-[#A855F7] ring-offset-4 ring-offset-transparent'
                      : 'ring-1 ring-black/6 dark:ring-white/10'
                  }`}
                  style={{ backgroundColor: activeFinish.isDarkCard ? '#000000' : '#FFFFFF' }}
                >
                  <img
                    key={activeFinish.image}
                    src={activeFinish.image}
                    alt={`${model.name} en acabado ${activeFinish.name}`}
                    loading={modelIdx < 2 ? 'eager' : 'lazy'}
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.03]"
                  />
                </button>

                {/* Color Swatch Dots (generous 32px mobile tap target around each crisp 16px dot) */}
                <div className="mt-3 flex flex-col items-center sm:mt-4">
                  <div
                    className="flex items-center gap-0.5 sm:gap-1"
                    role="radiogroup"
                    aria-label={`Acabados de ${model.name}`}
                  >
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
                          className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7]"
                        >
                          <span
                            className={`block h-4 w-4 rounded-full transition-transform duration-300 ${
                              selected
                                ? 'scale-110 ring-2 ring-[#A855F7] ring-offset-2'
                                : 'opacity-85 hover:scale-110 hover:opacity-100'
                            }`}
                            style={{
                              backgroundColor: finish.hex,
                              boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.22)',
                            }}
                          />
                        </button>
                      );
                    })}
                  </div>
                  <span
                    className="mt-0.5 text-[11px] font-medium"
                    style={{ color: 'var(--ink-muted)' }}
                  >
                    {activeFinish.name}
                  </span>
                </div>

                {/* Eyebrow + Name + Tagline */}
                <div className="mt-2 flex min-h-[18px] items-center justify-center">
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
                  className="mt-2 line-clamp-2 max-w-[300px] text-[14px] leading-[1.45]"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {model.tagline}
                </p>

                {/* Live Variant Selector Chips (updates exact catalog price & WhatsApp message!) */}
                <div className="mt-4 flex flex-wrap items-center justify-center gap-1.5 px-1">
                  {availableVariants.map((variant) => {
                    const active = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() =>
                          setSelectedVariantIds((prev) => ({
                            ...prev,
                            [model.id]: variant.id,
                          }))
                        }
                        className="cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-semibold transition-all duration-300"
                        style={{
                          backgroundColor: active
                            ? 'var(--ink-primary)'
                            : 'var(--bg-card-elevated)',
                          color: active ? 'var(--bg-page)' : 'var(--ink-secondary)',
                          boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
                        }}
                      >
                        {variant.label}
                      </button>
                    );
                  })}
                </div>

                {/* Live Selected Variant Price */}
                <div className="mt-3.5">
                  <p
                    className="font-display text-[21px] font-bold tracking-[-0.025em] sm:text-[22px]"
                    style={{
                      color:
                        activeVariant.price === 'Consultar precio'
                          ? '#A855F7'
                          : 'var(--ink-primary)',
                    }}
                  >
                    {activeVariant.price}
                  </p>
                  <p className="mt-0.5 text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                    {activeVariant.condition === 'Por confirmar' &&
                    activeVariant.storage === 'Por confirmar'
                      ? model.priceNote
                      : `${
                          activeVariant.condition === 'Sellado'
                            ? 'Nuevo Sellado'
                            : activeVariant.condition
                        }${
                          activeVariant.storage !== 'Por confirmar'
                            ? ` · ${activeVariant.storage}`
                            : ''
                        }${
                          activeVariant.sim !== 'Por confirmar' &&
                          activeVariant.sim !== 'No especificado'
                            ? ` · ${activeVariant.sim}`
                            : ''
                        }`}
                  </p>
                </div>

                {/* Direct WhatsApp Quote CTA + Spec Sheet */}
                <div className="mt-5 flex items-center justify-center gap-4">
                  <a
                    href={quoteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#A855F7] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-all duration-300 hover:bg-[#9333EA] active:scale-[0.97]"
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" monochrome />
                    <span>Cotizar aquí</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onInspectModel(model)}
                    className="group/cta inline-flex cursor-pointer items-center gap-0.5 text-[14px] font-medium text-[#0071E3] hover:underline"
                  >
                    <span>Ver ficha</span>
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

        <div className="mt-8 flex items-center justify-between gap-3 sm:justify-end">
          <div className="flex items-center gap-2.5 sm:order-2">
            <button
              type="button"
              onClick={() => scrollByCards(-1)}
              aria-label="Modelo anterior de la familia"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-all duration-300 hover:scale-105 active:scale-95 sm:h-9 sm:w-9"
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
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-all duration-300 hover:scale-105 active:scale-95 sm:h-9 sm:w-9"
              style={{
                backgroundColor: 'var(--bg-pill)',
                color: 'var(--ink-primary)',
              }}
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.7} />
            </button>
          </div>
          <span className="pr-14 text-[12px] font-medium sm:hidden" style={{ color: 'var(--ink-muted)' }}>
            Desliza para ver más →
          </span>
        </div>
      </div>
    </section>
  );
};
