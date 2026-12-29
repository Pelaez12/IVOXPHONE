import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Gift,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  buildWhatsappQuoteMessage,
  buildWhatsappUrl,
} from '../data/brandConfig';
import { DiscoverCard, IPHONE_MODELS, IphoneModel } from '../data/catalog';
import { trackQuoteLead } from '../lib/metaPixel';
import { WhatsAppIcon } from './BrandIcons';

interface ModalShellProps {
  onClose: () => void;
  titleId?: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), select:not([disabled]), textarea:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])';

const ModalShell: React.FC<ModalShellProps> = ({
  onClose,
  titleId,
  maxWidthClass = 'max-w-[680px]',
  children,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    closeBtnRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseRef.current();
        return;
      }

      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusable.length === 0) {
          e.preventDefault();
          dialogRef.current.focus({ preventScroll: true });
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement as HTMLElement | null;

        if (e.shiftKey) {
          if (!active || !dialogRef.current.contains(active) || active === first) {
            e.preventDefault();
            last.focus({ preventScroll: true });
          }
        } else if (!active || !dialogRef.current.contains(active) || active === last) {
          e.preventDefault();
          first.focus({ preventScroll: true });
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      if (previousFocus && previousFocus.isConnected) {
        previousFocus.focus({ preventScroll: true });
      }
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 isolate flex items-end justify-center p-3 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-md"
        aria-hidden="true"
        onClick={onClose}
      />
      <div
        ref={dialogRef}
        tabIndex={-1}
        className={`animate-apple-modal relative z-10 max-h-[90dvh] w-full overflow-y-auto rounded-[28px] p-5 focus:outline-none sm:p-9 ${maxWidthClass}`}
        style={{
          backgroundColor: 'var(--bg-card-elevated)',
          color: 'var(--ink-primary)',
          boxShadow: '0 24px 80px rgba(0,0,0,0.45), inset 0 0 0 1px var(--border-hairline)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="pointer-events-none sticky top-0 z-20 -mb-9 flex justify-end">
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="pointer-events-auto flex h-9 w-9 cursor-pointer items-center justify-center rounded-full shadow-sm transition-transform duration-300 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A855F7] active:scale-95"
            style={{
              backgroundColor: 'var(--bg-pill)',
              color: 'var(--ink-primary)',
            }}
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

/* ---------------- 1. MODEL SPECIFICATION & LIVE PRICE MODAL ---------------- */

interface ModelSpecModalProps {
  model: IphoneModel;
  onClose: () => void;
}

export const ModelSpecModal: React.FC<ModelSpecModalProps> = ({ model, onClose }) => {
  const [selectedFinish, setSelectedFinish] = useState(model.finishes[0]);
  const [selectedVariantId, setSelectedVariantId] = useState(model.variants[0].id);

  const activeVariant =
    model.variants.find((v) => v.id === selectedVariantId) ?? model.variants[0];

  const quoteHref = buildWhatsappUrl({
    model: model.name,
    condition:
      activeVariant.condition === 'Sellado'
        ? 'Nuevo Sellado'
        : activeVariant.condition,
    storage: activeVariant.storage,
    sim: activeVariant.sim,
    finish: selectedFinish.name,
    price: activeVariant.price,
  });

  const titleId = 'ivox-spec-modal-title';

  return (
    <ModalShell onClose={onClose} maxWidthClass="max-w-[820px]" titleId={titleId}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-7">
        <div className="md:col-span-5">
          <div
            className="relative mx-auto aspect-[3/3.4] w-full max-w-[240px] overflow-hidden rounded-[22px] ring-1 ring-black/8 dark:ring-white/10 sm:max-w-none sm:aspect-[3/4]"
            style={{ backgroundColor: selectedFinish.isDarkCard ? '#000000' : '#FFFFFF' }}
          >
            <img
              key={selectedFinish.image}
              src={selectedFinish.image}
              alt={`${model.name} en acabado ${selectedFinish.name}`}
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="mt-3.5 flex flex-wrap justify-center gap-1.5 sm:gap-2">
            {model.finishes.map((f) => (
              <button
                key={f.name}
                type="button"
                onClick={() => setSelectedFinish(f)}
                className={`flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-[11.5px] font-medium transition-all ${
                  selectedFinish.name === f.name ? 'ring-1 ring-[#A855F7]' : 'opacity-75'
                }`}
                style={{ backgroundColor: 'var(--bg-band)', color: 'var(--ink-primary)' }}
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: f.hex }} />
                {f.name}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A855F7]/12 px-3 py-1 text-[11px] font-semibold text-[#A855F7]">
            <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
            {model.series} · Lista Blanca OSIPTEL
          </span>
          <h3 id={titleId} className="mt-2.5 font-display text-[30px] font-bold leading-tight tracking-[-0.03em]">
            {model.name}
          </h3>
          <p className="mt-1.5 text-[14.5px]" style={{ color: 'var(--ink-secondary)' }}>
            {model.tagline}
          </p>

          {/* Exact Catalog Price Table (select any variant) */}
          <div className="mt-5">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.12em]"
              style={{ color: 'var(--ink-muted)' }}
            >
              Elige versión y precio en catálogo
            </p>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {model.variants.map((v) => {
                const active = v.id === activeVariant.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setSelectedVariantId(v.id)}
                    className={`flex cursor-pointer items-center justify-between rounded-2xl px-3.5 py-2.5 text-left transition-all ${
                      active ? 'ring-2 ring-[#A855F7]' : 'ring-1 ring-black/8 dark:ring-white/10'
                    }`}
                    style={{
                      backgroundColor: active ? 'var(--bg-card)' : 'var(--bg-band)',
                    }}
                  >
                    <div className="leading-tight">
                      <p className="text-[12.5px] font-semibold">
                        {v.storage !== 'Por confirmar'
                          ? `${v.storage}${
                              v.sim !== 'Por confirmar' && v.sim !== 'No especificado' ? ` · ${v.sim}` : ''
                            }`
                          : v.price === 'Consultar precio'
                          ? 'Capacidades disponibles'
                          : v.label}
                      </p>
                      <p className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                        {v.condition === 'Sellado'
                          ? 'Nuevo Sellado'
                          : v.condition === 'Por confirmar'
                          ? 'Condición por confirmar'
                          : v.condition}
                      </p>
                    </div>
                    <span className="font-display text-[15px] font-bold tabular-nums text-[#A855F7]">
                      {v.price}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Specs Grid */}
          <dl className="mt-5 space-y-2.5 text-[13.5px]">
            {[
              ['Pantalla', model.specs.display],
              ['Chip', model.specs.chip],
              ['Cámaras', model.specs.camera],
              ['Batería', model.specs.battery],
              ['Red y Legalidad', model.specs.connectivity],
              ['Revisión en tienda', model.specs.verification],
            ].map(([label, val]) => (
              <div
                key={label}
                className="flex flex-col justify-between gap-0.5 border-b pb-2 sm:flex-row sm:gap-4"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <dt className="shrink-0 font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  {label}
                </dt>
                <dd className="sm:text-right" style={{ color: 'var(--ink-primary)' }}>
                  {val}
                </dd>
              </div>
            ))}
          </dl>

          {/* Included Gifts */}
          <div className="mt-5 rounded-2xl p-3.5" style={{ backgroundColor: 'var(--bg-band)' }}>
            <p className="flex items-center gap-1.5 text-[12px] font-semibold text-[#A855F7]">
              <Gift className="h-3.5 w-3.5" strokeWidth={2} />
              Incluye accesorios de regalo IVOX
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {model.includedGifts.map((gift) => (
                <span
                  key={gift}
                  className="rounded-full px-2.5 py-0.5 text-[11.5px] font-medium"
                  style={{
                    backgroundColor: 'var(--bg-card-elevated)',
                    color: 'var(--ink-primary)',
                  }}
                >
                  ✓ {gift}
                </span>
              ))}
            </div>
          </div>

          {/* Price + Direct WhatsApp CTA */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-[24px] font-bold tabular-nums">{activeVariant.price}</p>
              <p className="text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                WhatsApp directo: {BRAND_CONFIG.productionFields.whatsappDisplay}
              </p>
            </div>
            <a
              href={quoteHref}
              target="_blank"
              rel="noopener noreferrer"
              data-pixel-handled="true"
              onClick={() =>
                trackQuoteLead({
                  modelId: activeVariant.id,
                  modelName: model.name,
                  variantLabel: activeVariant.label,
                  price: activeVariant.price,
                  source: 'model_spec_modal',
                })
              }
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#A855F7] py-2.5 pl-5 pr-2.5 text-[14px] font-semibold text-white transition-all hover:bg-[#9333EA]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" monochrome />
              <span>Cotizar aquí</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
              </span>
            </a>
          </div>
        </div>
      </div>
    </ModalShell>
  );
};

/* ---------------- 2. DISCOVER FEATURE "+" MODAL ---------------- */

interface DiscoverDetailModalProps {
  card: DiscoverCard;
  onClose: () => void;
}

export const DiscoverDetailModal: React.FC<DiscoverDetailModalProps> = ({ card, onClose }) => {
  const quoteHref = buildWhatsappUrl({
    customIntent: `en recibir información sobre ${card.category}`,
  });

  const titleId = 'ivox-discover-modal-title';

  return (
    <ModalShell onClose={onClose} maxWidthClass="max-w-[660px]" titleId={titleId}>
      <span className="text-[12px] font-semibold tracking-[0.14em] text-[#A855F7] uppercase">
        {card.category}
      </span>
      <h3 id={titleId} className="mt-2 pr-8 font-display text-[28px] font-bold leading-tight tracking-[-0.03em] sm:text-[34px]">
        {card.modalTitle}
      </h3>
      <p className="mt-3 text-[16px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
        {card.modalLead}
      </p>

      <div className="mt-7 space-y-4">
        {card.bullets.map((b) => (
          <div
            key={b.title}
            className="rounded-2xl p-4 sm:p-5"
            style={{
              backgroundColor: 'var(--bg-band)',
              boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
            }}
          >
            <h4 className="font-display text-[16px] font-bold">{b.title}</h4>
            <p className="mt-1.5 text-[14px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
              {b.desc}
            </p>
          </div>
        ))}
      </div>

      {card.footnote && (
        <p className="mt-5 text-[12px]" style={{ color: 'var(--ink-muted)' }}>
          {card.footnote}
        </p>
      )}

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
        <a
          href={quoteHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#A855F7] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#9333EA]"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" monochrome />
          <span>Consultar por WhatsApp</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
        </a>
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer text-[14px] font-medium hover:underline"
          style={{ color: 'var(--ink-secondary)' }}
        >
          Seguir explorando
        </button>
      </div>
    </ModalShell>
  );
};

/* ---------------- 3. COMPARE MODELS MODAL ---------------- */

interface CompareModalProps {
  onClose: () => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({ onClose }) => {
  const [selectedIds, setSelectedIds] = useState<[string, string, string]>([
    IPHONE_MODELS[0].id, // 18 Pro Max
    IPHONE_MODELS[2].id, // 17 Pro Max
    IPHONE_MODELS[5].id, // 16 Pro Max
  ]);

  const selectedModels = selectedIds.map(
    (id) => IPHONE_MODELS.find((m) => m.id === id) ?? IPHONE_MODELS[0]
  );

  const updateSlot = (slot: 0 | 1 | 2, newId: string) => {
    setSelectedIds((prev) => {
      const next: [string, string, string] = [...prev];
      next[slot] = newId;
      return next;
    });
  };

  const titleId = 'ivox-compare-modal-title';

  return (
    <ModalShell onClose={onClose} maxWidthClass="max-w-[960px]" titleId={titleId}>
      <div className="pr-11">
        <span className="text-[11px] font-semibold tracking-[0.14em] text-[#A855F7] uppercase">
          Comparador IVOX PHONE · Series 13 a 18 Pro Max
        </span>
        <h3 id={titleId} className="mt-1.5 font-display text-[26px] font-bold leading-tight tracking-[-0.03em] sm:text-[34px]">
          Compara los modelos de iPhone.
        </h3>
        <p className="mt-1 text-[14px] sm:text-[14.5px]" style={{ color: 'var(--ink-secondary)' }}>
          Elige hasta 3 modelos de nuestro catálogo real para comparar lado a lado.
        </p>
      </div>

      <p className="mt-4 text-[11.5px] font-medium sm:hidden" style={{ color: 'var(--ink-muted)' }}>
        Desliza horizontalmente para comparar los 3 modelos →
      </p>

      <div className="no-scrollbar mt-3 flex snap-x snap-mandatory gap-3.5 overflow-x-auto pb-2 sm:mt-7 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible">
        {selectedModels.map((m, slotIdx) => {
          const baseVariant = m.variants[0];
          const href = buildWhatsappUrl({
            model: m.name,
            condition:
              baseVariant.condition === 'Sellado'
                ? 'Nuevo Sellado'
                : baseVariant.condition,
            storage: baseVariant.storage,
            sim: baseVariant.sim,
            price: baseVariant.price,
          });

          return (
            <div
              key={`${slotIdx}-${m.id}`}
              className="flex w-[256px] shrink-0 snap-start flex-col rounded-[22px] p-4 sm:w-auto"
              style={{
                backgroundColor: 'var(--bg-band)',
                boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
              }}
            >
              <select
                aria-label={`Modelo columna ${slotIdx + 1}`}
                value={m.id}
                onChange={(e) => updateSlot(slotIdx as 0 | 1 | 2, e.target.value)}
                className="w-full cursor-pointer rounded-xl px-3 py-2 text-[16px] font-semibold focus:outline-none sm:text-[13.5px]"
                style={{
                  backgroundColor: 'var(--bg-card-elevated)',
                  color: 'var(--ink-primary)',
                  boxShadow: 'inset 0 0 0 1px var(--border-strong)',
                }}
              >
                {IPHONE_MODELS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.name}
                  </option>
                ))}
              </select>

              <div
                className="mt-3.5 overflow-hidden rounded-[16px] ring-1 ring-black/6 dark:ring-white/10"
                style={{ backgroundColor: m.isDarkCard ? '#000000' : '#FFFFFF' }}
              >
                <img
                  src={m.image}
                  alt={m.name}
                  className="aspect-[3/3.4] w-full object-cover"
                />
              </div>

              <div className="mt-4 text-center">
                <p className="font-display text-[19px] font-bold tabular-nums">
                  {m.pricePrefix ? `${m.pricePrefix} ` : ''}
                  {m.priceLabel}
                </p>
                <p className="text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                  {m.conditions.join(' / ')}
                </p>
              </div>

              <dl
                className="mt-4 flex-1 space-y-2.5 border-t pt-3.5 text-[12.5px]"
                style={{ borderColor: 'var(--border-hairline)' }}
              >
                <div>
                  <dt className="font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    Pantalla
                  </dt>
                  <dd>{m.specs.display}</dd>
                </div>
                <div>
                  <dt className="font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    Chip
                  </dt>
                  <dd>{m.specs.chip}</dd>
                </div>
                <div>
                  <dt className="font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    Cámaras
                  </dt>
                  <dd>{m.specs.camera}</dd>
                </div>
                <div>
                  <dt className="font-semibold" style={{ color: 'var(--ink-muted)' }}>
                    Legalidad
                  </dt>
                  <dd className="font-medium text-[#A855F7]">Lista Blanca OSIPTEL ✓</dd>
                </div>
              </dl>

              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                data-pixel-handled="true"
                onClick={() =>
                  trackQuoteLead({
                    modelId: baseVariant.id,
                    modelName: m.name,
                    variantLabel: baseVariant.label,
                    price: baseVariant.price,
                    source: 'compare_modal',
                  })
                }
                className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#A855F7] py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#9333EA]"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" monochrome />
                <span>Cotizar aquí</span>
              </a>
            </div>
          );
        })}
      </div>
    </ModalShell>
  );
};

/* ---------------- 4. WHATSAPP QUICK QUOTE MODAL ---------------- */

export interface QuoteContext {
  model?: string;
  condition?: string;
  storage?: string;
  sim?: string;
  finish?: string;
  price?: string;
}

interface QuoteModalProps {
  initialContext: QuoteContext;
  onClose: () => void;
}

const resolveInitialVariantId = (model: IphoneModel, ctx: QuoteContext): string => {
  const normCond = ctx.condition?.toLowerCase() ?? '';
  const matchesCond = (condition: string) => {
    const c = condition.toLowerCase();
    return c === normCond || (normCond.includes('sellado') && c === 'sellado');
  };

  if (ctx.price) {
    const byPrice = model.variants.find((v) => v.price === ctx.price);
    if (byPrice) return byPrice.id;
  }
  if (ctx.storage && ctx.condition && ctx.sim) {
    const byAll = model.variants.find(
      (v) => v.storage === ctx.storage && matchesCond(v.condition) && v.sim === ctx.sim
    );
    if (byAll) return byAll.id;
  }
  if (ctx.storage && ctx.condition) {
    const byBoth = model.variants.find(
      (v) => v.storage === ctx.storage && matchesCond(v.condition)
    );
    if (byBoth) return byBoth.id;
  }
  if (ctx.storage) {
    const byStorage = model.variants.find((v) => v.storage === ctx.storage);
    if (byStorage) return byStorage.id;
  }
  if (ctx.condition) {
    const byCond = model.variants.find((v) => matchesCond(v.condition));
    if (byCond) return byCond.id;
  }
  return model.variants[0].id;
};

export const QuoteModal: React.FC<QuoteModalProps> = ({ initialContext, onClose }) => {
  const initialModel =
    IPHONE_MODELS.find((m) => m.name === initialContext.model) ?? IPHONE_MODELS[0];
  const [selectedModelId, setSelectedModelId] = useState(initialModel.id);
  const modelObj =
    IPHONE_MODELS.find((m) => m.id === selectedModelId) ?? IPHONE_MODELS[0];

  const [selectedVariantId, setSelectedVariantId] = useState(() =>
    resolveInitialVariantId(initialModel, initialContext)
  );
  const variantObj =
    modelObj.variants.find((v) => v.id === selectedVariantId) ?? modelObj.variants[0];

  const [finish, setFinish] = useState(
    initialContext.finish || modelObj.finishes[0]?.name || 'Por confirmar'
  );
  const [copied, setCopied] = useState(false);

  const handleModelChange = (newId: string) => {
    setSelectedModelId(newId);
    const found = IPHONE_MODELS.find((m) => m.id === newId);
    if (found) {
      setSelectedVariantId(found.variants[0].id);
      setFinish(found.finishes[0]?.name ?? 'Por confirmar');
    }
  };

  const quoteParams = {
    model: modelObj.name,
    condition:
      variantObj.condition === 'Sellado' ? 'Nuevo Sellado' : variantObj.condition,
    storage: variantObj.storage,
    sim: variantObj.sim,
    finish,
    price: variantObj.price,
  };

  const message = buildWhatsappQuoteMessage(quoteParams);
  const whatsappUrl = buildWhatsappUrl(quoteParams);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const titleId = 'ivox-quote-modal-title';

  return (
    <ModalShell onClose={onClose} maxWidthClass="max-w-[580px]" titleId={titleId}>
      <div className="pr-11">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366]/12 px-3 py-1 text-[11px] font-semibold text-[#1EBE5B]">
          <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
          WhatsApp Oficial · {BRAND_CONFIG.productionFields.whatsappDisplay}
        </span>
        <h3 id={titleId} className="mt-2.5 font-display text-[25px] font-bold leading-tight tracking-[-0.03em] sm:text-[30px]">
          Cotiza tu próximo iPhone.
        </h3>
        <p className="mt-1.5 text-[14px]" style={{ color: 'var(--ink-secondary)' }}>
          Envíanos tu consulta directa con modelo, versión y precio del catálogo para confirmar stock y recojo en Galería Center (Stand 125), Jesús María.
        </p>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <label className="block sm:col-span-2">
          <span className="text-[11.5px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
            Modelo (Series 13 a 18 Pro Max)
          </span>
          <select
            value={selectedModelId}
            onChange={(e) => handleModelChange(e.target.value)}
            className="mt-1 w-full rounded-xl px-3.5 py-2.5 text-[16px] font-medium focus:outline-none sm:text-[13.5px]"
            style={{
              backgroundColor: 'var(--bg-band)',
              color: 'var(--ink-primary)',
              boxShadow: 'inset 0 0 0 1px var(--border-strong)',
            }}
          >
            {IPHONE_MODELS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} — {m.pricePrefix ? `${m.pricePrefix} ` : ''}
                {m.priceLabel}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-[11.5px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
            Versión y Precio
          </span>
          <select
            value={variantObj.id}
            onChange={(e) => setSelectedVariantId(e.target.value)}
            className="mt-1 w-full rounded-xl px-3.5 py-2.5 text-[16px] font-medium focus:outline-none sm:text-[13.5px]"
            style={{
              backgroundColor: 'var(--bg-band)',
              color: 'var(--ink-primary)',
              boxShadow: 'inset 0 0 0 1px var(--border-strong)',
            }}
          >
            {modelObj.variants.map((v) => (
              <option key={v.id} value={v.id}>
                {v.price === 'Consultar precio' ? v.label : `${v.label} — ${v.price}`}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="text-[11.5px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
            Acabado / Color
          </span>
          <select
            value={finish}
            onChange={(e) => setFinish(e.target.value)}
            className="mt-1 w-full rounded-xl px-3.5 py-2.5 text-[16px] font-medium focus:outline-none sm:text-[13.5px]"
            style={{
              backgroundColor: 'var(--bg-band)',
              color: 'var(--ink-primary)',
              boxShadow: 'inset 0 0 0 1px var(--border-strong)',
            }}
          >
            {modelObj.finishes.map((f) => (
              <option key={f.name} value={f.name}>
                {f.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Live Preview of Pre-filled WhatsApp Message */}
      <div
        className="mt-5 rounded-2xl p-4"
        style={{
          backgroundColor: 'var(--bg-band)',
          boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
        }}
      >
        <p
          className="text-[11px] font-semibold uppercase tracking-[0.12em]"
          style={{ color: 'var(--ink-muted)' }}
        >
          Mensaje prellenado para {BRAND_CONFIG.productionFields.whatsappDisplay}
        </p>
        <p className="mt-1.5 text-[13.5px] leading-relaxed">{message}</p>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-pixel-handled="true"
          onClick={() =>
            trackQuoteLead({
              modelId: variantObj.id,
              modelName: modelObj.name,
              variantLabel: variantObj.label,
              price: variantObj.price,
              source: 'quote_modal',
            })
          }
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#15803D] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#166534]"
        >
          <WhatsAppIcon className="h-4 w-4 shrink-0" monochrome />
          <span>Enviar por WhatsApp</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
        </a>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-3 text-[13.5px] font-semibold transition-opacity hover:opacity-85"
          style={{
            backgroundColor: 'var(--bg-band)',
            color: 'var(--ink-primary)',
            boxShadow: 'inset 0 0 0 1px var(--border-strong)',
          }}
        >
          {copied ? <Check className="h-4 w-4 text-[#A855F7]" /> : <Copy className="h-4 w-4" />}
          <span>{copied ? 'Mensaje copiado' : 'Copiar mensaje'}</span>
        </button>
      </div>
    </ModalShell>
  );
};
