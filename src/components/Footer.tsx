import React from 'react';
import { BRAND_CONFIG, buildWhatsappUrl } from '../data/brandConfig';
import { IPHONE_MODELS, IphoneModel } from '../data/catalog';
import { GoogleMapsIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from './BrandIcons';
import { IvoxLogo } from './IvoxLogo';

interface FooterProps {
  onSelectModel: (model: IphoneModel) => void;
  onOpenCompare: () => void;
  onOpenQuote: () => void;
  onReplayIntro?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectModel,
  onOpenCompare,
  onOpenQuote,
  onReplayIntro,
}) => {
  return (
    <footer className="w-full">
      {/* Exact Apple Frame 09 Index Directory ("iPhone" giant heading + 2 crisp link columns) */}
      <section
        className="w-full py-20 sm:py-24 transition-colors duration-500"
        style={{ backgroundColor: 'var(--bg-page)' }}
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <h2
            className="font-display text-[40px] font-bold tracking-[-0.035em] sm:text-[52px]"
            style={{ color: 'var(--ink-primary)' }}
          >
            iPhone en IVOX
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-12">
            <div className="sm:col-span-6">
              <h3 className="text-[12.5px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                Conoce el iPhone ({IPHONE_MODELS.length} modelos)
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2">
                {IPHONE_MODELS.map((m) => (
                  <li key={m.id}>
                    <button
                      type="button"
                      onClick={() => onSelectModel(m)}
                      className="cursor-pointer text-left font-display text-[17px] font-bold tracking-[-0.02em] transition-colors hover:text-[#A855F7] sm:text-[18.5px]"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {m.name}
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-4">
                <button
                  type="button"
                  onClick={onOpenCompare}
                  className="cursor-pointer text-[14.5px] font-semibold text-[#0071E3] hover:underline dark:text-[#2997FF]"
                >
                  Comparar los modelos de iPhone →
                </button>
              </div>
            </div>

            <div className="sm:col-span-3">
              <h3 className="text-[12.5px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                Compra segura en IVOX
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14.5px] font-semibold">
                <li>
                  <a href="#campanas" className="transition-colors hover:text-[#A855F7]" style={{ color: 'var(--ink-primary)' }}>
                    Campañas y promociones
                  </a>
                </li>
                <li>
                  <a href="#descubre" className="transition-colors hover:text-[#A855F7]" style={{ color: 'var(--ink-primary)' }}>
                    Validación Lista Blanca OSIPTEL
                  </a>
                </li>
                <li>
                  <a href="#descubre" className="transition-colors hover:text-[#A855F7]" style={{ color: 'var(--ink-primary)' }}>
                    Diferencia Sellados vs Open Box
                  </a>
                </li>
                <li>
                  <a href="#descubre" className="transition-colors hover:text-[#A855F7]" style={{ color: 'var(--ink-primary)' }}>
                    Reserva Segura (50% de adelanto)
                  </a>
                </li>
                <li>
                  <a href="#accesorios" className="transition-colors hover:text-[#A855F7]" style={{ color: 'var(--ink-primary)' }}>
                    Accesorios de Regalo Incluidos
                  </a>
                </li>
                <li>
                  <a href="#ubicacion" className="transition-colors hover:text-[#A855F7]" style={{ color: 'var(--ink-primary)' }}>
                    Cómo llegar a Galería Center
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onOpenQuote}
                    className="cursor-pointer text-[#A855F7] hover:underline"
                  >
                    Cotizar stock de hoy por WhatsApp
                  </button>
                </li>
              </ul>
            </div>

            <div className="sm:col-span-3">
              <h3 className="text-[12.5px] font-semibold" style={{ color: 'var(--ink-muted)' }}>
                Canales Oficiales
              </h3>
              <ul className="mt-4 space-y-2.5 text-[14.5px] font-semibold">
                <li>
                  <a
                    href={BRAND_CONFIG.social.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#A855F7]"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    <TikTokIcon className="h-4 w-4 shrink-0" />
                    <span>TikTok · {BRAND_CONFIG.social.tiktokHandle}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND_CONFIG.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#A855F7]"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    <InstagramIcon className="h-4 w-4 shrink-0" />
                    <span>Instagram · {BRAND_CONFIG.social.instagramHandle}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={buildWhatsappUrl({ customIntent: 'en cotizar un iPhone del catálogo' })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#25D366]"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <span>WhatsApp · {BRAND_CONFIG.productionFields.whatsappDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND_CONFIG.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#A855F7]"
                    style={{ color: 'var(--ink-primary)' }}
                  >
                    <GoogleMapsIcon className="h-4 w-4 shrink-0" />
                    <span>Google Maps · Galería Center (Stand 125)</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Exact Apple Frame 09 Footnotes + Official IVOX Dark Signature Footer */}
      <div className="w-full bg-[#000000] text-white">
        <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-8">
          {/* Numbered Legal & Transparency Footnotes */}
          <ol className="space-y-2.5 border-b border-white/10 pb-8 text-[11.5px] leading-relaxed text-[#A1A1AA] list-decimal pl-4">
            <li>
              IVOX PHONE es un revendedor físico independiente especializado en equipos iPhone 100% originales (Sellados de fábrica y Open Box seleccionados). Apple, el logotipo de Apple, iPhone, AirPods y MagSafe son marcas comerciales registradas de Apple Inc. en EE. UU. y otros países.
            </li>
            <li>
              Todos los equipos se entregan verificados presencialmente en tienda (reserva con 50% de adelanto): validación de IMEI en lista blanca OSIPTEL, consulta de número de serie oficial, revisión de estética, batería, cámaras y sensores antes de cancelar el saldo restante.
            </li>
            <li>
              Los precios referenciales en soles (S/) mostrados en modelos seleccionados están sujetos a disponibilidad diaria de stock, capacidad de almacenamiento, condición (Sellado u Open Box) y tipo de cambio vigente en tienda.
            </li>
            <li>
              El pack de accesorios de regalo (cubo de carga, cable, mica de vidrio templado y case protector) aplica según modelo y promoción vigente al momento de la compra presencial en Galería Center (Stand 125), Jesús María.
            </li>
          </ol>

          {/* Brand Closing Bar matching bible_style.md official #000000 Outro */}
          <div className="mt-8 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <IvoxLogo variant="light" showSlogan />

            <div className="space-y-1 text-[12px] text-[#A1A1AA] sm:text-right">
              <p className="font-medium text-white/90">{BRAND_CONFIG.location.fullAddress}</p>
              <p>
                WhatsApp {BRAND_CONFIG.productionFields.whatsappDisplay} · {BRAND_CONFIG.social.tiktokHandle} · {BRAND_CONFIG.social.instagramHandle}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-white/45 sm:justify-end">
                <span>
                  © {new Date().getFullYear()} {BRAND_CONFIG.brandName}. Todos los derechos reservados.
                </span>
                {onReplayIntro && (
                  <button
                    type="button"
                    onClick={onReplayIntro}
                    className="cursor-pointer text-[#A855F7] underline-offset-4 hover:underline"
                  >
                    Repetir intro
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
