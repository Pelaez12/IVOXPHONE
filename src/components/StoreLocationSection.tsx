import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Clock, Store } from 'lucide-react';
import { BRAND_CONFIG, buildWhatsappUrl } from '../data/brandConfig';
import { useReveal } from '../hooks/useReveal';
import { GoogleMapsIcon, InstagramIcon, TikTokIcon, WhatsAppIcon } from './BrandIcons';

interface StoreLocationSectionProps {
  onOpenQuote: (context?: { model?: string; condition?: string }) => void;
}

type MapTab =
  | { id: 'embed'; label: string; kind: 'iframe' }
  | { id: 'facade' | 'route' | 'pin' | 'satellite'; label: string; kind: 'image'; image: string; alt: string };

const MAP_TABS: MapTab[] = [
  {
    id: 'embed',
    label: 'Mapa en vivo',
    kind: 'iframe',
  },
  {
    id: 'facade',
    label: 'Fachada',
    kind: 'image',
    image: '/images/store/fachada_galeria_center_real.jpg',
    alt: 'Fachada real de Galería Center en Jr. Mariscal Luzuriaga 355, Jesús María',
  },
  {
    id: 'route',
    label: 'Ruta',
    kind: 'image',
    image: '/images/maps/mapa_ruta_desde_metro_garzon.png',
    alt: 'Mapa de ruta peatonal desde Metro de Garzón hasta Galería Center',
  },
  {
    id: 'pin',
    label: 'Pin',
    kind: 'image',
    image: '/images/maps/mapa_pin_galeria_center.png',
    alt: 'Mapa con pin exacto de Galería Center en Jesús María',
  },
  {
    id: 'satellite',
    label: 'Satélite',
    kind: 'image',
    image: '/images/maps/mapa_satelital_galeria_center.jpg',
    alt: 'Vista satelital de Galería Center y Metro de Garzón',
  },
];

export const StoreLocationSection: React.FC<StoreLocationSectionProps> = ({ onOpenQuote: _onOpenQuote }) => {
  const [activeTab, setActiveTab] = useState(0);
  const { ref, visible } = useReveal<HTMLElement>(0.08);
  const currentMap = MAP_TABS[activeTab];

  const visitWhatsappUrl = buildWhatsappUrl({
    customIntent: 'en coordinar una visita a tienda en Galería Center (Stand 125)',
  });

  return (
    <section
      id="ubicacion"
      ref={ref}
      className="w-full py-24 sm:py-28 transition-colors duration-500"
      style={{ backgroundColor: 'var(--bg-band)' }}
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div
          className={`reveal-up flex flex-col justify-between gap-4 md:flex-row md:items-end ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div>
            <span className="mb-2.5 inline-block text-[11px] font-semibold tracking-[0.18em] text-[#A855F7] uppercase">
              Tienda física verificada · Lima, Perú
            </span>
            <h2
              className="font-display text-[36px] font-bold leading-[1.06] tracking-[-0.035em] sm:text-[48px] lg:text-[54px]"
              style={{ color: 'var(--ink-primary)' }}
            >
              Visítanos hoy mismo.
            </h2>
          </div>
          <a
            href={BRAND_CONFIG.location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 text-[15px] font-semibold text-[#0071E3] hover:underline dark:text-[#2997FF]"
          >
            <GoogleMapsIcon className="h-4 w-4 shrink-0" />
            <span>Abrir ruta en Google Maps</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Interactive Map / Store Facade Showcase (Double-Bezel) */}
          <div
            className="rounded-[30px] p-1.5 lg:col-span-7"
            style={{
              backgroundColor: 'var(--bg-card-elevated)',
              boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
            }}
          >
            <div className="flex h-full flex-col justify-between rounded-[24px] p-4 sm:p-5">
              {/* Switcher Pills — compact on mobile so every tab fits cleanly */}
              <div className="mb-4 flex flex-wrap gap-1.5 sm:gap-2">
                {MAP_TABS.map((tab, i) => {
                  const selected = i === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(i)}
                      className="shrink-0 cursor-pointer rounded-full px-2.5 py-1.5 text-[11.5px] font-semibold transition-all duration-300 sm:px-3.5 sm:text-[12px]"
                      style={{
                        backgroundColor: selected ? '#A855F7' : 'var(--bg-band)',
                        color: selected ? '#FFFFFF' : 'var(--ink-secondary)',
                      }}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#e5e7eb]">
                {currentMap.kind === 'iframe' ? (
                  <iframe
                    src={BRAND_CONFIG.location.googleMapsEmbedUrl}
                    title="Ubicación de IVOX PHONE en Jr. Mariscal Luzuriaga 355, Jesús María, Lima"
                    className="h-full w-full border-0"
                    sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                  />
                ) : (
                  <img
                    src={currentMap.image}
                    alt={currentMap.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
                  />
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[12.5px]">
                <span className="flex items-center gap-1.5 font-medium" style={{ color: 'var(--ink-primary)' }}>
                  <GoogleMapsIcon className="h-4 w-4 shrink-0" />
                  {BRAND_CONFIG.location.fullAddress}
                </span>
                <span style={{ color: 'var(--ink-muted)' }}>Jesús María · Lima 15072</span>
              </div>
            </div>
          </div>

          {/* Right Information & Direct Action Card (Double-Bezel Obsidian / Elevated) */}
          <div
            className="rounded-[30px] p-1.5 lg:col-span-5"
            style={{
              backgroundColor: 'var(--bg-card-elevated)',
              boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
            }}
          >
            <div className="flex h-full flex-col justify-between rounded-[24px] p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#A855F7]/12 text-[#A855F7]">
                    <Store className="h-5 w-5" strokeWidth={1.7} />
                  </div>
                  <div>
                    <h3
                      className="font-display text-[22px] font-bold tracking-[-0.025em]"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {BRAND_CONFIG.location.gallery} · Stand 125
                    </h3>
                    <p className="text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
                      {BRAND_CONFIG.location.address}, {BRAND_CONFIG.location.district}
                    </p>
                  </div>
                </div>

                {/* Verified Landmarks */}
                <ul className="mt-6 space-y-3">
                  {BRAND_CONFIG.location.landmarks.map((lm) => (
                    <li
                      key={lm}
                      className="flex items-start gap-2.5 text-[14.5px]"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#A855F7]"
                        strokeWidth={1.8}
                      />
                      <span>{lm}</span>
                    </li>
                  ))}
                </ul>

                {/* Store Meta Info */}
                <div
                  className="mt-6 space-y-2.5 rounded-2xl p-4 text-[13px]"
                  style={{
                    backgroundColor: 'var(--bg-band)',
                    boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
                  }}
                >
                  <div className="flex items-center gap-2.5" style={{ color: 'var(--ink-primary)' }}>
                    <WhatsAppIcon className="h-4 w-4 shrink-0" />
                    <a
                      href={visitWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold hover:text-[#25D366] hover:underline"
                    >
                      WhatsApp: {BRAND_CONFIG.productionFields.whatsappDisplay}
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5" style={{ color: 'var(--ink-secondary)' }}>
                    <Clock className="h-4 w-4 shrink-0 text-[#A855F7]" strokeWidth={1.7} />
                    <span>{BRAND_CONFIG.productionFields.hours}</span>
                  </div>
                  <div className="flex items-center gap-2.5" style={{ color: 'var(--ink-primary)' }}>
                    <GoogleMapsIcon className="h-4 w-4 shrink-0" />
                    <span className="font-semibold">{BRAND_CONFIG.productionFields.standNumber}</span>
                  </div>
                </div>

                {/* Official Social Handles */}
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <a
                    href={BRAND_CONFIG.social.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition-opacity hover:opacity-80"
                    style={{
                      backgroundColor: 'var(--bg-band)',
                      color: 'var(--ink-primary)',
                      boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
                    }}
                  >
                    <TikTokIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>TikTok {BRAND_CONFIG.social.tiktokHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A855F7]" />
                  </a>
                  <a
                    href={BRAND_CONFIG.social.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[12.5px] font-semibold transition-opacity hover:opacity-80"
                    style={{
                      backgroundColor: 'var(--bg-band)',
                      color: 'var(--ink-primary)',
                      boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
                    }}
                  >
                    <InstagramIcon className="h-3.5 w-3.5 shrink-0" />
                    <span>Instagram {BRAND_CONFIG.social.instagramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A855F7]" />
                  </a>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href={visitWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-1 cursor-pointer items-center justify-between rounded-full bg-[#15803D] py-2.5 pl-4 pr-2.5 text-[14px] font-semibold text-white transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#166534] active:scale-[0.98]"
                >
                  <span className="inline-flex items-center gap-2">
                    <WhatsAppIcon className="h-4.5 w-4.5 shrink-0" monochrome />
                    <span>WhatsApp</span>
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/22 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
                  </span>
                </a>
                <a
                  href={BRAND_CONFIG.location.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[14px] font-semibold transition-opacity hover:opacity-85"
                  style={{
                    backgroundColor: 'var(--bg-band)',
                    color: 'var(--ink-primary)',
                    boxShadow: 'inset 0 0 0 1px var(--border-strong)',
                  }}
                >
                  <GoogleMapsIcon className="h-4 w-4 shrink-0" />
                  <span>Google Maps</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
