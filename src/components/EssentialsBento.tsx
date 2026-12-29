import React from 'react';
import { ChevronRight } from 'lucide-react';
import { buildWhatsappUrl } from '../data/brandConfig';
import { useReveal } from '../hooks/useReveal';

interface EssentialsBentoProps {
  onOpenQuote?: (context: { model?: string; condition?: string }) => void;
}

export const EssentialsBento: React.FC<EssentialsBentoProps> = () => {
  const { ref, visible } = useReveal<HTMLElement>(0.08);
  const giftUrl = buildWhatsappUrl({
    customIntent: 'en conocer el Pack de Regalo IVOX incluido con la compra de un iPhone',
  });
  const accessoriesUrl = buildWhatsappUrl({
    customIntent: 'en consultar stock de AirPods y accesorios Apple',
  });

  return (
    <section id="accesorios" ref={ref} className="w-full py-24 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className={`reveal-up ${visible ? 'is-visible' : ''}`}>
          <span className="mb-2.5 inline-block text-[11px] font-semibold tracking-[0.18em] text-[#A855F7] uppercase">
            Incluido en tus compras y complementos
          </span>
          <h2
            className="font-display text-[36px] font-bold leading-[1.06] tracking-[-0.035em] sm:text-[48px] lg:text-[54px]"
            style={{ color: 'var(--ink-primary)' }}
          >
            Consiente a tu iPhone.
          </h2>
        </div>

        {/* Exact Apple Frame 07/08 Symmetric 2-Column Bento Cards (adaptive obsidian dark mode) */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1: Pack de Regalo IVOX */}
          <div className="group flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#F5F5F7] text-center ring-1 ring-black/6 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 dark:bg-[#14141A] dark:ring-white/10">
            <div className="px-8 pb-4 pt-12 sm:px-12 sm:pt-14">
              <span className="mb-3 inline-flex items-center rounded-full bg-[#A855F7]/12 px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#7E22CE] uppercase dark:bg-[#A855F7]/20 dark:text-[#D8B4FE]">
                Gratis con tu iPhone
              </span>
              <h3 className="font-display text-[28px] font-bold tracking-[-0.03em] text-[#1D1D1F] sm:text-[32px] dark:text-white">
                Pack de Regalo IVOX
              </h3>
              <p className="mx-auto mt-3 max-w-[400px] text-[15.5px] leading-[1.5] text-[#6E6E73] dark:text-[#A1A1AA]">
                Llévate tu equipo listo desde el minuto uno con cubo de carga, cable, mica de vidrio templado y case protector según promoción vigente.
              </p>
              <a
                href={giftUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link mt-4 inline-flex cursor-pointer items-center gap-0.5 text-[15px] font-medium text-[#0071E3] hover:underline dark:text-[#2997FF]"
              >
                <span>Consultar promoción vigente</span>
                <ChevronRight
                  className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5"
                  strokeWidth={1.8}
                />
              </a>
            </div>

            <div className="relative mx-4 mb-4 mt-4 overflow-hidden rounded-[22px] bg-[#F5F5F7] px-4 py-3 sm:mx-6 sm:mb-6">
              <img
                src="/images/studio/essentials-gift-kit.jpg"
                alt="Pack de regalo IVOX: cubo de carga, cable trenzado, case transparente MagSafe y mica de vidrio"
                loading="lazy"
                decoding="async"
                className="mx-auto h-[240px] w-full max-w-[500px] object-contain transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.03] sm:h-[290px]"
              />
            </div>
          </div>

          {/* Card 2: AirPods & MagSafe */}
          <div className="group flex flex-col justify-between overflow-hidden rounded-[28px] bg-[#F5F5F7] text-center ring-1 ring-black/6 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 dark:bg-[#14141A] dark:ring-white/10">
            <div className="px-8 pb-4 pt-12 sm:px-12 sm:pt-14">
              <span className="mb-3 inline-flex items-center rounded-full bg-black/6 px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#1D1D1F] uppercase dark:bg-white/10 dark:text-white/90">
                Complementos Apple
              </span>
              <h3 className="font-display text-[28px] font-bold tracking-[-0.03em] text-[#1D1D1F] sm:text-[32px] dark:text-white">
                AirPods y Accesorios
              </h3>
              <p className="mx-auto mt-3 max-w-[400px] text-[15.5px] leading-[1.5] text-[#6E6E73] dark:text-[#A1A1AA]">
                Completa tu ecosistema con AirPods, cargadores MagSafe y accesorios seleccionados disponibles para entrega inmediata en Jesús María.
              </p>
              <a
                href={accessoriesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link mt-4 inline-flex cursor-pointer items-center gap-0.5 text-[15px] font-medium text-[#0071E3] hover:underline dark:text-[#2997FF]"
              >
                <span>Consultar stock de accesorios</span>
                <ChevronRight
                  className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-0.5"
                  strokeWidth={1.8}
                />
              </a>
            </div>

            <div className="relative mx-4 mb-4 mt-4 overflow-hidden rounded-[22px] bg-[#F5F5F7] px-4 py-3 sm:mx-6 sm:mb-6">
              <img
                src="/images/studio/essentials-airpods.jpg"
                alt="AirPods en estuche de carga blanco brillante estilo estudio Apple"
                loading="lazy"
                decoding="async"
                className="mx-auto h-[240px] w-full max-w-[500px] object-contain transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.03] sm:h-[290px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
