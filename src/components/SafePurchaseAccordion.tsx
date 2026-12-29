import React, { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { SAFE_PURCHASE_STEPS } from '../data/catalog';
import { useReveal } from '../hooks/useReveal';
import { GoogleMapsIcon } from './BrandIcons';

export const SafePurchaseAccordion: React.FC = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const { ref, visible } = useReveal<HTMLElement>(0.01);

  return (
    <section id="paso-a-paso" ref={ref} className="w-full py-24 sm:py-28">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className={`reveal-up ${visible ? 'is-visible' : ''}`}>
          <span className="mb-2.5 inline-block text-[11px] font-semibold tracking-[0.18em] text-[#A855F7] uppercase">
            Reserva con 50% · Entrega 100% presencial
          </span>
          <h2
            className="font-display text-[36px] font-bold leading-[1.06] tracking-[-0.035em] sm:text-[48px] lg:text-[54px]"
            style={{ color: 'var(--ink-primary)' }}
          >
            Siempre bien acompañado.
          </h2>
        </div>

        {/* Exact Apple Frame 08/09 Wide Split Accordion Container */}
        <div
          className="mt-12 overflow-hidden rounded-[28px] transition-colors duration-500"
          style={{
            backgroundColor: 'var(--bg-card)',
            boxShadow: 'inset 0 0 0 1px var(--border-hairline)',
          }}
        >
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            {/* Left Accordion Column */}
            <div className="p-6 sm:p-10 lg:col-span-6 lg:p-12">
              <div className="divide-y" style={{ borderColor: 'var(--border-hairline)' }}>
                {SAFE_PURCHASE_STEPS.map((step, idx) => {
                  const isOpen = idx === openIndex;
                  return (
                    <div
                      key={step.id}
                      className="py-5 first:pt-0 last:pb-0"
                      style={{ borderColor: 'var(--border-hairline)' }}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenIndex(idx)}
                        className="flex w-full cursor-pointer items-center justify-between gap-4 text-left focus:outline-none"
                      >
                        <span
                          className="font-display text-[21px] font-bold leading-snug tracking-[-0.025em] transition-colors duration-300 sm:text-[24px]"
                          style={{
                            color: isOpen ? 'var(--ink-primary)' : 'var(--ink-secondary)',
                          }}
                        >
                          {step.title}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                            isOpen ? 'rotate-180 text-[#A855F7]' : ''
                          }`}
                          style={isOpen ? undefined : { color: 'var(--ink-muted)' }}
                          strokeWidth={1.8}
                        />
                      </button>

                      <div
                        className={`grid transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                          isOpen ? 'mt-3.5 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p
                            className="text-[15.5px] leading-[1.62]"
                            style={{ color: 'var(--ink-secondary)' }}
                          >
                            {step.description}
                          </p>
                          {step.ctaHref && step.ctaLabel && (
                            <a
                              href={step.ctaHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#0071E3] hover:underline dark:text-[#2997FF]"
                            >
                              <GoogleMapsIcon className="h-4 w-4 shrink-0" />
                              <span>{step.ctaLabel}</span>
                              <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.8} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Visual Showcase Column */}
            <div className="p-4 sm:p-6 lg:col-span-6 lg:p-8">
              <div className="relative flex h-[320px] w-full items-center justify-center overflow-hidden rounded-[24px] bg-[#0B0B0F] sm:h-[440px] lg:h-[480px]">
                {SAFE_PURCHASE_STEPS.map((step, idx) => {
                  const isActive = idx === openIndex;
                  const isPortrait = step.layout === 'portrait-showcase';

                  if (isPortrait) {
                    return (
                      <div
                        key={step.id}
                        aria-hidden={!isActive}
                        className={`absolute inset-0 flex items-center justify-center p-4 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] sm:p-6 ${
                          isActive
                            ? 'scale-100 opacity-100'
                            : 'pointer-events-none scale-[1.03] opacity-0'
                        }`}
                      >
                        {/* Ambient dimmed backdrop from the same image (no scrolling blur cost — static contained panel) */}
                        <img
                          src={step.image}
                          alt=""
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-35 brightness-50"
                        />
                        <div
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              'radial-gradient(circle at 50% 45%, rgba(168,85,247,0.16) 0%, rgba(0,0,0,0.72) 85%)',
                          }}
                        />

                        {/* Full-frame uncropped 9:16 crisp portrait showcase card */}
                        <div className="relative z-10 h-full max-h-[580px] aspect-[9/16] overflow-hidden rounded-[22px] bg-black shadow-[0_24px_64px_rgba(0,0,0,0.65)] ring-1 ring-white/18">
                          <img
                            src={step.image}
                            alt={step.caption}
                            loading="eager"
                            className="h-full w-full object-cover object-center"
                          />
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={step.id}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                        isActive
                          ? 'scale-100 opacity-100'
                          : 'pointer-events-none scale-[1.03] opacity-0'
                      }`}
                    >
                      <img
                        src={step.image}
                        alt={step.caption}
                        loading="lazy"
                        className="h-full w-full object-cover object-center"
                      />
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
                        style={{
                          background:
                            'linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.78) 100%)',
                        }}
                      />
                      <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5 rounded-full bg-black/72 px-3.5 py-2 text-white ring-1 ring-white/15 backdrop-blur-md">
                          <GoogleMapsIcon className="h-4 w-4 shrink-0" />
                          <div className="text-left leading-tight">
                            <p className="text-[12px] font-semibold">{step.caption}</p>
                            <p className="text-[10.5px] text-white/75">{step.captionSub}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
