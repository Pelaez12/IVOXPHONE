import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Search, ShieldCheck, X } from 'lucide-react';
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

type SortOrder = 'featured' | 'price-asc' | 'price-desc';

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

function getMatchingVariants(model: IphoneModel, conditionFilter: ConditionFilter) {
  const matched =
    conditionFilter === 'Sellados'
      ? model.variants.filter((v) => v.condition === 'Sellado')
      : conditionFilter === 'Open Box'
      ? model.variants.filter((v) => v.condition !== 'Sellado')
      : model.variants;
  return matched;
}

function modelMatchesQuery(model: IphoneModel, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  if (model.name.toLowerCase().includes(normalizedQuery)) return true;
  if (model.series.toLowerCase().includes(normalizedQuery)) return true;
  if (model.tagline.toLowerCase().includes(normalizedQuery)) return true;
  return model.variants.some(
    (v) =>
      v.storage.toLowerCase().includes(normalizedQuery) ||
      v.sim.toLowerCase().includes(normalizedQuery) ||
      v.price.toLowerCase().includes(normalizedQuery) ||
      v.label.toLowerCase().includes(normalizedQuery)
  );
}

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
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('featured');
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  // Models matching condition + search (used to show accurate counts on each Series pill)
  const conditionAndSearchMatches = useMemo(
    () =>
      IPHONE_MODELS.filter((m) => {
        const matchesCondition =
          conditionFilter === 'Todos' ||
          (conditionFilter === 'Sellados'
            ? m.conditions.includes('Sellado')
            : m.conditions.includes('Open Box'));
        return matchesCondition && modelMatchesQuery(m, normalizedQuery);
      }),
    [conditionFilter, normalizedQuery]
  );

  const seriesCounts = useMemo(() => {
    const counts: Record<SeriesFilter, number> = {
      Todas: conditionAndSearchMatches.length,
      'Serie 18': 0,
      'Serie 17': 0,
      'Serie 16': 0,
      'Serie 15': 0,
      'Serie 14': 0,
      'Serie 13': 0,
    };
    for (const m of conditionAndSearchMatches) {
      counts[m.series] += 1;
    }
    return counts;
  }, [conditionAndSearchMatches]);

  const visibleModels = useMemo(() => {
    const filtered = conditionAndSearchMatches.filter(
      (m) => seriesFilter === 'Todas' || m.series === seriesFilter
    );
    if (sortOrder === 'featured') return filtered;

    const getMinPrice = (m: IphoneModel) => {
      const vars = getMatchingVariants(m, conditionFilter);
      const list = vars.length > 0 ? vars : m.variants;
      return Math.min(...list.map((v) => v.priceNumeric));
    };

    return [...filtered].sort((a, b) =>
      sortOrder === 'price-asc' ? getMinPrice(a) - getMinPrice(b) : getMinPrice(b) - getMinPrice(a)
    );
  }, [conditionAndSearchMatches, seriesFilter, sortOrder, conditionFilter]);

  const updateScrollBounds = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) {
      setCanScrollPrev(false);
      setCanScrollNext(false);
      return;
    }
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
  }, [updateScrollBounds, visibleModels.length]);

  const scrollByCards = (direction: -1 | 1) => {
    scrollerRef.current?.scrollBy({ left: direction * 390, behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    onFilterChange('Todos');
    onSeriesChange('Todas');
    setSearchQuery('');
    scrollerRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  };

  const emptyWhatsappUrl = buildWhatsappUrl({
    customIntent: searchQuery.trim()
      ? `en consultar disponibilidad de «${searchQuery.trim()}»`
      : seriesFilter !== 'Todas'
      ? `en consultar disponibilidad de la ${seriesFilter}`
      : 'en cotizar un iPhone',
  });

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
              className="group inline-flex cursor-pointer items-center gap-1 text-[15px] font-medium text-[#0071E3] hover:underline dark:text-[#2997FF]"
            >
              <span>Comparar modelos</span>
              <ChevronRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
            </button>
          </div>
        </div>

        {/* Series quick-filter pills with live counts */}
        <div className="no-scrollbar mt-7 flex items-center gap-2 overflow-x-auto pb-1">
          {SERIES_FILTERS.map((sf) => {
            const active = seriesFilter === sf;
            const count = seriesCounts[sf];
            return (
              <button
                key={sf}
                type="button"
                onClick={() => {
                  onSeriesChange(sf);
                  scrollerRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                }}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition-all duration-300"
                style={{
                  backgroundColor: active ? '#A855F7' : 'var(--bg-card-elevated)',
                  color: active ? '#FFFFFF' : 'var(--ink-secondary)',
                  boxShadow: active ? 'none' : 'inset 0 0 0 1px var(--border-hairline)',
                  opacity: !active && count === 0 ? 0.55 : 1,
                }}
              >
                <span>{sf}</span>
                <span
                  className={`text-[11px] font-medium tabular-nums ${
                    active ? 'text-white/85' : 'opacity-65'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Quick Search & Price Sort Control Row */}
        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-[360px]">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--ink-muted)' }}
              strokeWidth={1.9}
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                scrollerRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
              }}
              placeholder="Buscar modelo o GB (ej. 16 Pro)"
              aria-label="Buscar modelo o capacidad en el catálogo"
              className="w-full rounded-full py-2 pl-10 pr-9 text-[16px] font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] sm:text-[13.5px]"
              style={{
                backgroundColor: 'var(--bg-card-elevated)',
                color: 'var(--ink-primary)',
                boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
              }}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition-opacity hover:opacity-80"
                style={{ backgroundColor: 'var(--bg-pill)', color: 'var(--ink-primary)' }}
              >
                <X className="h-3.5 w-3.5" strokeWidth={2} />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="catalog-sort"
              className="shrink-0 text-[12px] font-semibold"
              style={{ color: 'var(--ink-muted)' }}
            >
              Ordenar:
            </label>
            <select
              id="catalog-sort"
              value={sortOrder}
              onChange={(e) => {
                setSortOrder(e.target.value as SortOrder);
                scrollerRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
              }}
              className="cursor-pointer rounded-full px-3.5 py-2 text-[16px] font-semibold focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] sm:py-1.5 sm:text-[12.5px]"
              style={{
                backgroundColor: 'var(--bg-card-elevated)',
                color: 'var(--ink-primary)',
                boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
              }}
            >
              <option value="featured">Destacados</option>
              <option value="price-asc">Menor precio</option>
              <option value="price-desc">Mayor precio</option>
            </select>
          </div>
        </div>
      </div>

      {/* Horizontal Apple Product Lineup Gallery or Empty State Recovery */}
      <div className="mx-auto mt-10 max-w-[1360px] px-4 sm:px-6 lg:px-8">
        {visibleModels.length === 0 ? (
          <div
            className="mx-auto max-w-[720px] rounded-[28px] p-8 text-center sm:p-12"
            style={{
              backgroundColor: 'var(--bg-card-elevated)',
              boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
            }}
          >
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#A855F7]/12 text-[#A855F7]">
              <Search className="h-5 w-5" strokeWidth={1.9} />
            </div>
            <h3
              className="mt-4 font-display text-[22px] font-bold tracking-[-0.025em] sm:text-[26px]"
              style={{ color: 'var(--ink-primary)' }}
            >
              Sin resultados para este filtro
            </h3>
            <p className="mt-2 text-[14.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {normalizedQuery && seriesFilter !== 'Todas' && seriesCounts.Todas > 0
                ? `No encontramos «${searchQuery.trim()}» en ${seriesFilter}, pero hay ${seriesCounts.Todas} coincidencia${seriesCounts.Todas === 1 ? '' : 's'} en todas las series.`
                : normalizedQuery
                ? `No encontramos modelos que coincidan con «${searchQuery.trim()}».`
                : conditionFilter === 'Sellados' && seriesFilter !== 'Todas'
                ? `Los modelos de ${seriesFilter} en catálogo están disponibles actualmente en condición Open Box verificado.`
                : 'Prueba limpiando los filtros para explorar los 20 modelos disponibles en tienda.'}
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleResetFilters}
                className="w-full cursor-pointer whitespace-nowrap rounded-full bg-[#A855F7] px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#9333EA] sm:w-auto"
              >
                {normalizedQuery && seriesFilter !== 'Todas' && seriesCounts.Todas > 0
                  ? `Ver en Todas (${seriesCounts.Todas})`
                  : 'Ver modelos disponibles'}
              </button>
              <a
                href={emptyWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-[14px] font-semibold transition-opacity hover:opacity-85 sm:w-auto"
                style={{
                  backgroundColor: 'var(--bg-band)',
                  color: 'var(--ink-primary)',
                  boxShadow: 'inset 0 0 0 1px var(--border-strong)',
                }}
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Consultar por WhatsApp</span>
              </a>
            </div>
          </div>
        ) : (
          <>
            <div
              ref={scrollerRef}
              className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
            >
              {visibleModels.map((model, modelIdx) => {
                const finishIndex = selectedFinishes[model.id] ?? 0;
                const activeFinish = model.finishes[finishIndex] ?? model.finishes[0];

                const matchingVariants = getMatchingVariants(model, conditionFilter);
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
                        className="font-display text-[21px] font-bold tabular-nums tracking-[-0.025em] sm:text-[22px]"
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
                        rel="noopener noreferrer"
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#A855F7] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-all duration-300 hover:bg-[#9333EA] active:scale-[0.97]"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" monochrome />
                        <span>Cotizar aquí</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onInspectModel(model)}
                        className="group/cta inline-flex cursor-pointer items-center gap-0.5 text-[14px] font-medium text-[#0071E3] hover:underline dark:text-[#2997FF]"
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
                  disabled={!canScrollPrev}
                  onClick={() => scrollByCards(-1)}
                  aria-label="Modelo anterior de la familia"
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
                  aria-label="Siguiente modelo de la familia"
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
                Desliza para ver más →
              </span>
            </div>
          </>
        )}
      </div>
    </section>
  );
};
