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
  whatsappIntent: string;
}

const UPCOMING_CAMPAIGNS: UpcomingCampaign[] = [
  {
    id: 'proxima_campana_enero',
    eyebrow: 'PRÓXIMA · ENERO 2027',
    headline: 'PRÓXIMA CAMPAÑA ENERO',
    subtitle: 'Verano y Renovación 2027',
    highlights: [
      'Reserva con 50% y saldo al probar en tienda',
      'Migración asistida de tus datos en vivo',
      '12 pruebas presenciales + Pack de Regalo IVOX',
    ],
    ctaLabel: 'Separar cupo de enero',
    campaignRef: 'PRÓXIMA CAMPAÑA ENERO',
    whatsappIntent: 'en separar mi cupo para la Próxima Campaña de Enero',
  },
  {
    id: 'proxima_campana_febrero',
    eyebrow: 'PRÓXIMA · FEBRERO 2027',
    headline: 'PRÓXIMA CAMPAÑA FEBRERO',
    subtitle: 'San Valentín y Regalo Listo',
    highlights: [
      'Presentación en bolsa negra mate oficial IVOX',
      'Colores destacados en Sellados y Open Box',
      'Garantía directa en Galería Center (Stand 125)',
    ],
    ctaLabel: 'Reservar cupo de febrero',
    campaignRef: 'PRÓXIMA CAMPAÑA FEBRERO',
    whatsappIntent: 'en reservar mi cupo para la Próxima Campaña de Febrero',
  },
  {
    id: 'proxima_campana_marzo',
    eyebrow: 'PRÓXIMA · MARZO 2027',
    headline: 'PRÓXIMA CAMPAÑA MARZO',
    subtitle: 'Regreso a Clases y Productividad',
    highlights: [
      'Equipos 100% originales con batería verificada',
      'Registro en lista blanca OSIPTEL garantizado',
      'Soporte presencial en Jesús María, Lima',
    ],
    ctaLabel: 'Consultar campaña de marzo',
    campaignRef: 'PRÓXIMA CAMPAÑA MARZO',
    whatsappIntent: 'en consultar sobre la Próxima Campaña de Marzo',
  },
];

export const CampaignFunnelSection: React.FC<CampaignFunnelSectionProps> = ({
  onOpenQuote,
}) => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const activeWhatsappHref = buildWhatsappUrl({
    customIntent: 'en la Campaña Activa de Diciembre (Navidad y Año Nuevo IVOX)',
    campaignRef: 'CAMPAÑA ACTIVA DICIEMBRE',
  });

  return (
    <section
      id="campanas"
      className="w-full py-20 sm:py-24 transition-colors duration-500"
      style={{
        backgroundColor: 'var(--bg-page)',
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
              Sin estafas ni precios ocultos. Reserva segura con 50% en soles y entrega presencial en Jesús María.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 md:grid-cols-3">
            <button
              type="button"
              onClick={() => scrollTo('familia')}
              className="group flex cursor-pointer items-center justify-between rounded-[22px] p-5 text-left transition-all duration-300 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--bg-card)',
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
              onClick={() => onOpenQuote({})}
              className="group flex cursor-pointer items-center justify-between rounded-[22px] p-5 text-left transition-all duration-300 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--bg-card)',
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
                backgroundColor: 'var(--bg-card)',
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

        {/* Active Featured Campaign (Nano Banana Editorial Artwork) */}
        <div
          className="relative overflow-hidden rounded-[28px] bg-[#05030A] p-6 ring-1 ring-white/12 sm:p-10 lg:min-h-[390px] lg:p-12"
          style={{
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.28)',
          }}
        >
          <img
            src="/images/studio/campaign-navidad-ivox.jpg"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-y-0 right-0 h-full w-full object-cover object-[76%_center] sm:w-auto sm:max-w-none sm:object-contain sm:object-right"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(96deg, rgba(5,3,10,1) 0%, rgba(5,3,10,0.96) 44%, rgba(10,5,20,0.52) 66%, rgba(12,6,22,0.08) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 sm:hidden"
            style={{
              background:
                'linear-gradient(180deg, rgba(5,3,10,0.88) 0%, rgba(10,5,20,0.78) 60%, rgba(10,5,20,0.90) 100%)',
            }}
          />

          <div className="relative z-10 flex max-w-[630px] flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#A855F7]/22 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E9D5FF] ring-1 ring-[#A855F7]/45">
              <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
              Campaña activa · Diciembre 2026
            </span>
            <h3 className="mt-4 font-display text-[32px] font-extrabold leading-[1.03] tracking-[-0.035em] text-white sm:text-[46px] lg:text-[48px]">
              NAVIDAD Y AÑO NUEVO IVOX
            </h3>
            <p className="mt-3 max-w-[560px] text-[15px] leading-relaxed text-white/85 sm:text-[16.5px]">
              iPhones 100% originales Sellados y Open Box desde{' '}
              <strong className="text-white tabular-nums">S/&nbsp;1,450</strong>, registrados en lista blanca OSIPTEL y con{' '}
              <strong className="text-white">Pack de Regalo IVOX</strong> incluido. Entrega inmediata en Galería Center (Stand 125), Jesús María.
            </p>
            <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[12.5px] text-white/88">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#C084FC]" />
                Lista Blanca OSIPTEL
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#C084FC]" />
                12 pruebas en vivo
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#C084FC]" />
                Reserva con 50%
              </span>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={() => scrollTo('familia')}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-6 py-3.5 text-[14px] font-bold text-black transition-transform hover:scale-[1.02] active:scale-[0.98] sm:w-auto"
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
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#A855F7] px-6 py-3.5 text-[14px] font-bold text-white transition-colors hover:bg-[#9333EA] sm:w-auto"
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
              customIntent: campaign.whatsappIntent,
              campaignRef: campaign.campaignRef,
            });
            return (
              <article
                key={campaign.id}
                className="flex flex-col justify-between rounded-[26px] p-6 transition-all duration-300 hover:-translate-y-0.5 sm:p-7"
                style={{
                  backgroundColor: 'var(--bg-card)',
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
