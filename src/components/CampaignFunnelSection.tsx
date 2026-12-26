import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { buildWhatsappUrl } from '../data/brandConfig';
import { trackCampaignInterest } from '../lib/metaPixel';
import { WhatsAppIcon } from './BrandIcons';
import type { QuoteContext } from './Modals';

interface CampaignFunnelSectionProps {
  onOpenQuote: (ctx?: QuoteContext) => void;
}

interface UpcomingCampaign {
  id: string;
  eyebrow: string;
  headline: string;
  subtitle: string;
  highlights: string[];
  ctaLabel: string;
  campaignRef: string;
  whatsappModel: string;
}

const UPCOMING_CAMPAIGNS: UpcomingCampaign[] = [
  {
    id: 'proxima_campana_enero',
    eyebrow: 'PRÓXIMA · ENERO 2027',
    headline: 'PRÓXIMA CAMPAÑA ENERO',
    subtitle: 'Verano & Renovación 2027',
    highlights: [
      'Reserva con 50% y saldo al probar en tienda',
      'Migración asistida de tus datos en vivo',
      '12 pruebas presenciales + Pack de Regalo IVOX',
    ],
    ctaLabel: 'Separar cupo Enero por WhatsApp',
    campaignRef: 'PROXIMA CAMPAÑA ENERO',
    whatsappModel: 'separar cupo Próxima Campaña Enero',
  },
  {
    id: 'proxima_campana_febrero',
    eyebrow: 'PRÓXIMA · FEBRERO 2027',
    headline: 'PRÓXIMA CAMPAÑA FEBRERO',
    subtitle: 'San Valentín & Regalo Listo',
    highlights: [
      'Presentación en bolsa negra mate oficial IVOX',
      'Colores destacados en Sellados y Open Box',
      'Garantía directa en Galería Center Stand 125',
    ],
    ctaLabel: 'Pre-reservar Febrero por WhatsApp',
    campaignRef: 'PROXIMA CAMPAÑA FEBRERO',
    whatsappModel: 'pre-reserva Próxima Campaña Febrero',
  },
  {
    id: 'proxima_campana_marzo',
    eyebrow: 'PRÓXIMA · MARZO 2027',
    headline: 'PRÓXIMA CAMPAÑA MARZO',
    subtitle: 'Regreso a Clases & Productividad',
    highlights: [
      'Equipos 100% originales con batería verificada',
      'Registro en lista blanca OSIPTEL garantizado',
      'Soporte presencial en Jesús María, Lima',
    ],
    ctaLabel: 'Consultar campaña Marzo',
    campaignRef: 'PROXIMA CAMPAÑA MARZO',
    whatsappModel: 'consulta Próxima Campaña Marzo',
  },
];

export const CampaignFunnelSection: React.FC<CampaignFunnelSectionProps> = ({
  onOpenQuote,
}) => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const activeWhatsappHref = buildWhatsappUrl({
    model: 'cotizar iPhone de Campaña Activa Diciembre',
    campaignRef: 'CAMPAÑA ACTIVA DICIEMBRE',
  });

  return (
    <section
      id="campanas"
      className="w-full py-16 sm:py-22"
      style={{
        backgroundColor: 'var(--bg-band)',
        borderTop: '1px solid var(--border-hairline)',
        borderBottom: '1px solid var(--border-hairline)',
      }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* 3-Click Sales Funnel Strip */}
        <div className="mb-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#A855F7]">
                <Sparkles className="h-3.5 w-3.5" strokeWidth={2} />
                Embudo de compra rápida · 3 clics
              </span>
              <h2
                className="mt-2 font-display text-[28px] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-[38px]"
                style={{ color: 'var(--ink-primary)' }}
              >
                Elige, separa y prueba en vivo.
              </h2>
            </div>
            <p
              className="max-w-[380px] text-[13.5px] leading-relaxed"
              style={{ color: 'var(--ink-secondary)' }}
            >
              Sin pagos a desconocidos ni precios ocultos. Todo el stock real en soles y retiro inmediato en Jesús María.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-3">
            <button
              type="button"
              onClick={() => scrollTo('familia')}
              className="group flex cursor-pointer items-center justify-between rounded-[22px] p-5 text-left transition-all duration-300 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--bg-card-elevated)',
                boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
              }}
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#A855F7]">
                  Paso 01
                </p>
                <p
                  className="mt-1 font-display text-[17px] font-bold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  Elige tu modelo
                </p>
                <p className="mt-0.5 text-[12.5px]" style={{ color: 'var(--ink-secondary)' }}>
                  Series 13 a 18 Pro Max con precios reales
                </p>
              </div>
              <ArrowRight
                className="h-5 w-5 shrink-0 text-[#A855F7] transition-transform group-hover:translate-x-1"
                strokeWidth={1.8}
              />
            </button>

            <button
              type="button"
              onClick={() => onOpenQuote({ model: 'consulta embudo web' })}
              className="group flex cursor-pointer items-center justify-between rounded-[22px] p-5 text-left transition-all duration-300 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--bg-card-elevated)',
                boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
              }}
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#A855F7]">
                  Paso 02
                </p>
                <p
                  className="mt-1 font-display text-[17px] font-bold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  Separa con 50% por WhatsApp
                </p>
                <p className="mt-0.5 text-[12.5px]" style={{ color: 'var(--ink-secondary)' }}>
                  Confirmación directa de stock y color
                </p>
              </div>
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('ubicacion')}
              className="group flex cursor-pointer items-center justify-between rounded-[22px] p-5 text-left transition-all duration-300 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--bg-card-elevated)',
                boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
              }}
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#A855F7]">
                  Paso 03
                </p>
                <p
                  className="mt-1 font-display text-[17px] font-bold"
                  style={{ color: 'var(--ink-primary)' }}
                >
                  12 pruebas en Stand 125
                </p>
                <p className="mt-0.5 text-[12.5px]" style={{ color: 'var(--ink-secondary)' }}>
                  Galería Center, Jesús María · Lista Blanca OSIPTEL
                </p>
              </div>
              <MapPin
                className="h-5 w-5 shrink-0 text-[#A855F7] transition-transform group-hover:scale-110"
                strokeWidth={1.8}
              />
            </button>
          </div>
        </div>

        {/* Active Featured Campaign */}
        <div
          className="relative overflow-hidden rounded-[28px] p-6 sm:p-10"
          style={{
            background:
              'linear-gradient(135deg, #000000 0%, #120820 58%, #2E1065 100%)',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.22)',
          }}
        >
          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#A855F7]/20 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E9D5FF] ring-1 ring-[#A855F7]/40">
                <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                Campaña activa · Diciembre 2026
              </span>
              <h3 className="mt-4 font-display text-[32px] font-extrabold leading-[1.03] tracking-[-0.035em] text-white sm:text-[48px]">
                NAVIDAD &amp; AÑO NUEVO IVOX
              </h3>
              <p className="mt-3 max-w-[620px] text-[15px] leading-relaxed text-white/80 sm:text-[16.5px]">
                iPhones 100% originales Sellados y Open Box desde{' '}
                <strong className="text-white">S/ 1,450</strong>, registrados en lista blanca OSIPTEL y con{' '}
                <strong className="text-white">Pack de Regalo IVOX</strong> incluido. Entrega inmediata en Galería Center (Stand 125), Jesús María.
              </p>
              <div className="mt-5 flex flex-wrap gap-3 text-[12.5px] text-white/85">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#A855F7]" />
                  Lista Blanca OSIPTEL
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#A855F7]" />
                  12 pruebas en vivo
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#A855F7]" />
                  Reserva con 50%
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-4 lg:items-end">
              <button
                type="button"
                onClick={() => scrollTo('familia')}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-[14px] font-bold text-black transition-transform hover:scale-[1.02] active:scale-[0.98] lg:w-auto"
              >
                <span>Ver catálogo ahora</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              </button>
              <a
                href={activeWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-pixel-handled="true"
                onClick={() =>
                  trackCampaignInterest(
                    'campana_activa_diciembre',
                    'Campaña Activa Diciembre'
                  )
                }
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#A855F7] px-6 py-3.5 text-[14px] font-bold text-white transition-colors hover:bg-[#9333EA] lg:w-auto"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" monochrome />
                <span>Cotizar por WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </a>
            </div>
          </div>
        </div>

        {/* Upcoming Monthly Campaigns in Large Editorial Typography */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {UPCOMING_CAMPAIGNS.map((campaign) => {
            const href = buildWhatsappUrl({
              model: campaign.whatsappModel,
              campaignRef: campaign.campaignRef,
            });
            return (
              <article
                key={campaign.id}
                className="flex flex-col justify-between rounded-[26px] p-6 transition-all duration-300 hover:-translate-y-0.5 sm:p-7"
                style={{
                  backgroundColor: 'var(--bg-card-elevated)',
                  boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
                }}
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#A855F7]/12 px-3 py-1 text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#A855F7]">
                    <Calendar className="h-3.5 w-3.5" strokeWidth={2} />
                    {campaign.eyebrow}
                  </span>
                  <h3
                    className="mt-4 font-display text-[26px] font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-[30px]"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    {campaign.headline}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] font-semibold text-[#A855F7]">
                    {campaign.subtitle}
                  </p>
                  <ul className="mt-5 space-y-2.5 text-[13.5px]">
                    {campaign.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2"
                        style={{ color: 'var(--ink-secondary)' }}
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#A855F7]"
                          strokeWidth={2}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-pixel-handled="true"
                  onClick={() =>
                    trackCampaignInterest(campaign.id, campaign.headline)
                  }
                  className="group mt-7 inline-flex w-full cursor-pointer items-center justify-between rounded-full py-2.5 pl-4 pr-2.5 text-[13.5px] font-semibold transition-all hover:opacity-90"
                  style={{
                    backgroundColor: 'var(--ink-primary)',
                    color: 'var(--bg-page)',
                  }}
                >
                  <span className="inline-flex items-center gap-2">
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>{campaign.ctaLabel}</span>
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#A855F7] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
                  </span>
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
