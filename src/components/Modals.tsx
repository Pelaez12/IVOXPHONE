import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Gift,
  MessageCircle,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  BRAND_CONFIG,
  buildWhatsappQuoteMessage,
} from '../data/brandConfig';
import { DiscoverCard, IPHONE_MODELS, IphoneModel } from '../data/catalog';

interface ModalShellProps {
  onClose: () => void;
  maxWidthClass?: string;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({
  onClose,
  maxWidthClass = 'max-w-[680px]',
  children,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/65 p-3 backdrop-blur-md sm:items-center sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`animate-apple-modal relative max-h-[90dvh] w-full overflow-y-auto rounded-[28px] p-6 sm:p-9 ${maxWidthClass}`}
        style={{
          backgroundColor: 'var(--bg-card-elevated)',
          color: 'var(--ink-primary)',
          boxShadow: '0 24px 80px rgba(0,0,0,0.45), inset 0 0 0 1px var(--border-hairline)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar ventana"
          className="sticky float-right right-0 top-0 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-transform duration-300 hover:scale-105"
          style={{
            backgroundColor: 'var(--bg-pill)',
            color: 'var(--ink-primary)',
          }}
        >
          <X className="h-4 w-4" strokeWidth={2} />
        </button>
        {children}
      </div>
    </div>
  );
};

/* ---------------- 1. MODEL SPECIFICATION & VERIFICATION MODAL ---------------- */

interface ModelSpecModalProps {
  model: IphoneModel;
  onClose: () => void;
  onQuote: (context: {
    model: string;
    condition: string;
    storage: string;
    finish: string;
  }) => void;
}

export const ModelSpecModal: React.FC<ModelSpecModalProps> = ({
  model,
  onClose,
  onQuote,
}) => {
  const [selectedFinish, setSelectedFinish] = useState(model.finishes[0]);
  const [selectedStorage, setSelectedStorage] = useState(model.storages[0]);
  const [selectedCondition, setSelectedCondition] = useState<'Sellado' | 'Open Box'>(
    model.conditions[0]
  );

  return (
    <ModalShell onClose={onClose} maxWidthClass="max-w-[780px]">
      <div className="grid grid-cols-1 gap-7 md:grid-cols-12">
        <div className="md:col-span-5">
          <div
            className="relative aspect-[3/4] overflow-hidden rounded-[22px]"
            style={{ background: model.cardBackdrop }}
          >
            {model.finishes.map((f) => (
              <img
                key={f.name}
                src={f.image}
                alt={`${model.name} en acabado ${f.name}`}
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  selectedFinish.name === f.name ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
              />
            ))}
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {model.finishes.map((f) => (
              <button
                key={f.name}
                type="button"
                onClick={() => setSelectedFinish(f)}
                className={`flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium transition-all ${
                  selectedFinish.name === f.name ? 'ring-1 ring-[#A855F7]' : 'opacity-75'
                }`}
                style={{ backgroundColor: 'var(--bg-band)', color: 'var(--ink-primary)' }}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: f.hex }}
                />
                {f.name}
              </button>
            ))}
          </div>
        </div>

        <div className="md:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A855F7]/12 px-3 py-1 text-[11px] font-semibold text-[#A855F7]">
            <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
            Lista Blanca OSIPTEL Verificada
          </span>
          <h3 className="mt-2.5 font-display text-[30px] font-bold leading-tight tracking-[-0.03em]">
            {model.name}
          </h3>
          <p className="mt-1.5 text-[14.5px]" style={{ color: 'var(--ink-secondary)' }}>
            {model.tagline}
          </p>

          {/* Selectors */}
          <div className="mt-5 flex flex-wrap gap-5">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'var(--ink-muted)' }}>
                Condición
              </p>
              <div className="mt-1.5 flex gap-2">
                {model.conditions.map((cond) => (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => setSelectedCondition(cond)}
                    className="cursor-pointer rounded-full px-3.5 py-1 text-[12px] font-semibold transition-all"
                    style={{
                      backgroundColor:
                        selectedCondition === cond ? '#A855F7' : 'var(--bg-band)',
                      color: selectedCondition === cond ? '#FFFFFF' : 'var(--ink-primary)',
                    }}
                  >
                    {cond}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'var(--ink-muted)' }}>
                Almacenamiento
              </p>
              <div className="mt-1.5 flex gap-1.5">
                {model.storages.map((cap) => (
                  <button
                    key={cap}
                    type="button"
                    onClick={() => setSelectedStorage(cap)}
                    className="cursor-pointer rounded-full px-3 py-1 text-[12px] font-semibold transition-all"
                    style={{
                      backgroundColor:
                        selectedStorage === cap ? 'var(--ink-primary)' : 'var(--bg-band)',
                      color: selectedStorage === cap ? 'var(--bg-page)' : 'var(--ink-primary)',
                    }}
                  >
                    {cap}
                  </button>
                ))}
              </div>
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
          <div
            className="mt-5 rounded-2xl p-3.5"
            style={{ backgroundColor: 'var(--bg-band)' }}
          >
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

          {/* Price + CTA */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-[22px] font-bold">{model.priceLabel}</p>
              <p className="text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                {model.priceNote}
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onQuote({
                  model: model.name,
                  condition: selectedCondition,
                  storage: selectedStorage,
                  finish: selectedFinish.name,
                })
              }
              className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#A855F7] py-2.5 pl-5 pr-2.5 text-[14px] font-semibold text-white transition-all hover:bg-[#9333EA]"
            >
              <span>Cotizar este equipo</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20">
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
              </span>
            </button>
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
  onQuote: () => void;
}

export const DiscoverDetailModal: React.FC<DiscoverDetailModalProps> = ({
  card,
  onClose,
  onQuote,
}) => {
  return (
    <ModalShell onClose={onClose} maxWidthClass="max-w-[660px]">
      <span className="text-[12px] font-semibold tracking-[0.14em] text-[#A855F7] uppercase">
        {card.category}
      </span>
      <h3 className="mt-2 pr-8 font-display text-[28px] font-bold leading-tight tracking-[-0.03em] sm:text-[34px]">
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
        <button
          type="button"
          onClick={() => {
            onClose();
            onQuote();
          }}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0071E3] px-5 py-2.5 text-[14px] font-semibold text-white hover:bg-[#0077ED]"
        >
          <span>Consultar por WhatsApp</span>
          <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
        </button>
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
  onQuote: (context: { model: string; condition: string }) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({ onClose, onQuote }) => {
  const [selectedIds, setSelectedIds] = useState<[string, string, string]>([
    IPHONE_MODELS[0].id,
    IPHONE_MODELS[1].id,
    IPHONE_MODELS[3].id,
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

  return (
    <ModalShell onClose={onClose} maxWidthClass="max-w-[960px]">
      <span className="text-[11px] font-semibold tracking-[0.16em] text-[#A855F7] uppercase">
        Comparador IVOX PHONE
      </span>
      <h3 className="mt-1.5 font-display text-[28px] font-bold tracking-[-0.03em] sm:text-[34px]">
        Compara los modelos de iPhone.
      </h3>
      <p className="mt-1 text-[14.5px]" style={{ color: 'var(--ink-secondary)' }}>
        Elige hasta 3 modelos para decidir exactamente cuál se ajusta a tu presupuesto y uso diario.
      </p>

      <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {selectedModels.map((m, slotIdx) => (
          <div
            key={`${slotIdx}-${m.id}`}
            className="flex flex-col rounded-[22px] p-4"
            style={{
              backgroundColor: 'var(--bg-band)',
              boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
            }}
          >
            <select
              aria-label={`Modelo columna ${slotIdx + 1}`}
              value={m.id}
              onChange={(e) => updateSlot(slotIdx as 0 | 1 | 2, e.target.value)}
              className="w-full cursor-pointer rounded-xl px-3 py-2 text-[13.5px] font-semibold focus:outline-none"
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
              className="mt-3.5 overflow-hidden rounded-[16px]"
              style={{ background: m.cardBackdrop }}
            >
              <img
                src={m.image}
                alt={m.name}
                className="aspect-[4/4.3] w-full object-cover"
              />
            </div>

            <div className="mt-4 text-center">
              <p className="font-display text-[18px] font-bold">{m.priceLabel}</p>
              <p className="text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                {m.conditions.join(' / ')}
              </p>
            </div>

            <dl className="mt-4 flex-1 space-y-2.5 border-t pt-3.5 text-[12.5px]" style={{ borderColor: 'var(--border-hairline)' }}>
              <div>
                <dt className="font-semibold" style={{ color: 'var(--ink-muted)' }}>Pantalla</dt>
                <dd>{m.specs.display}</dd>
              </div>
              <div>
                <dt className="font-semibold" style={{ color: 'var(--ink-muted)' }}>Chip</dt>
                <dd>{m.specs.chip}</dd>
              </div>
              <div>
                <dt className="font-semibold" style={{ color: 'var(--ink-muted)' }}>Cámaras</dt>
                <dd>{m.specs.camera}</dd>
              </div>
              <div>
                <dt className="font-semibold" style={{ color: 'var(--ink-muted)' }}>Legalidad</dt>
                <dd className="text-[#A855F7] font-medium">Lista Blanca OSIPTEL ✓</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => {
                onClose();
                onQuote({ model: m.name, condition: m.conditions[0] });
              }}
              className="mt-5 w-full cursor-pointer rounded-full bg-[#0071E3] py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#0077ED]"
            >
              Cotizar {m.name.split(' · ')[0]}
            </button>
          </div>
        ))}
      </div>
    </ModalShell>
  );
};

/* ---------------- 4. WHATSAPP QUICK QUOTE MODAL ---------------- */

export interface QuoteContext {
  model?: string;
  condition?: string;
  storage?: string;
  finish?: string;
}

interface QuoteModalProps {
  initialContext: QuoteContext;
  onClose: () => void;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({ initialContext, onClose }) => {
  const [model, setModel] = useState(initialContext.model || IPHONE_MODELS[0].name);
  const [condition, setCondition] = useState(initialContext.condition || 'Sellado');
  const [storage, setStorage] = useState(initialContext.storage || '256 GB');
  const [finish, setFinish] = useState(initialContext.finish || 'A consultar en tienda');
  const [copied, setCopied] = useState(false);

  const message = buildWhatsappQuoteMessage({ model, condition, storage, finish });

  const whatsappUrl = BRAND_CONFIG.productionFields.whatsappE164
    ? `https://wa.me/${BRAND_CONFIG.productionFields.whatsappE164}?text=${encodeURIComponent(message)}`
    : `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <ModalShell onClose={onClose} maxWidthClass="max-w-[580px]">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A855F7]/12 px-3 py-1 text-[11px] font-semibold text-[#A855F7]">
        <MessageCircle className="h-3.5 w-3.5" strokeWidth={2} />
        Cotización directa · Sin pagos por adelantado
      </span>
      <h3 className="mt-2.5 font-display text-[26px] font-bold tracking-[-0.03em] sm:text-[30px]">
        Cotiza tu próximo iPhone.
      </h3>
      <p className="mt-1.5 text-[14px]" style={{ color: 'var(--ink-secondary)' }}>
        Personaliza tu consulta para confirmar stock del día y separar tu revisión presencial en Galería Center, Jesús María.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <label className="block">
          <span className="text-[11.5px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
            Modelo de interés
          </span>
          <select
            value={model}
            onChange={(e) => setModel(e.target.value)}
            className="mt-1 w-full rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium focus:outline-none"
            style={{
              backgroundColor: 'var(--bg-band)',
              color: 'var(--ink-primary)',
              boxShadow: 'inset 0 0 0 1px var(--border-strong)',
            }}
          >
            {IPHONE_MODELS.map((m) => (
              <option key={m.id} value={m.name}>
                {m.name}
              </option>
            ))}
            <option value="AirPods y Accesorios Apple">AirPods y Accesorios Apple</option>
            <option value="iPhone con Pack de Regalo IVOX">Asesoría por presupuesto</option>
          </select>
        </label>

        <label className="block">
          <span className="text-[11.5px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
            Condición preferida
          </span>
          <select
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            className="mt-1 w-full rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium focus:outline-none"
            style={{
              backgroundColor: 'var(--bg-band)',
              color: 'var(--ink-primary)',
              boxShadow: 'inset 0 0 0 1px var(--border-strong)',
            }}
          >
            <option value="Sellado">Sellado de fábrica</option>
            <option value="Open Box">Open Box Verificado</option>
            <option value="Sellado / Open Box">Cotizar ambos</option>
          </select>
        </label>

        <label className="block">
          <span className="text-[11.5px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
            Capacidad
          </span>
          <select
            value={storage}
            onChange={(e) => setStorage(e.target.value)}
            className="mt-1 w-full rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium focus:outline-none"
            style={{
              backgroundColor: 'var(--bg-band)',
              color: 'var(--ink-primary)',
              boxShadow: 'inset 0 0 0 1px var(--border-strong)',
            }}
          >
            <option value="128 GB">128 GB</option>
            <option value="256 GB">256 GB</option>
            <option value="512 GB">512 GB</option>
            <option value="1 TB">1 TB</option>
          </select>
        </label>

        <label className="block">
          <span className="text-[11.5px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
            Acabado / Color
          </span>
          <input
            type="text"
            value={finish}
            onChange={(e) => setFinish(e.target.value)}
            className="mt-1 w-full rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium focus:outline-none"
            style={{
              backgroundColor: 'var(--bg-band)',
              color: 'var(--ink-primary)',
              boxShadow: 'inset 0 0 0 1px var(--border-strong)',
            }}
          />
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
        <p className="text-[11px] font-semibold uppercase tracking-[0.12em]" style={{ color: 'var(--ink-muted)' }}>
          Vista previa del mensaje
        </p>
        <p className="mt-1.5 text-[13.5px] leading-relaxed">{message}</p>
      </div>

      {BRAND_CONFIG.productionFields.isWhatsappPlaceholder && (
        <p className="mt-3 text-[11.5px] leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
          Nota de despliegue: el número oficial de ventas (<code className="font-semibold">{BRAND_CONFIG.productionFields.whatsappDisplay}</code>) se configura en <code className="font-semibold">src/data/brandConfig.ts</code> antes de publicar en producción.
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#A855F7] px-5 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-[#9333EA]"
        >
          <MessageCircle className="h-4 w-4" strokeWidth={2} />
          <span>Abrir en WhatsApp</span>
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
