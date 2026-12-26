import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Moon, Sun, ShieldCheck } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';
import { IvoxLogo } from './IvoxLogo';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenQuote: (context?: { model?: string; condition?: string }) => void;
  onOpenCompare: () => void;
}

const NAV_LINKS = [
  { label: 'Campañas', href: '#campanas', id: 'campanas' },
  { label: 'Familia iPhone', href: '#familia', id: 'familia' },
  { label: 'Por qué IVOX', href: '#descubre', id: 'descubre' },
  { label: 'Regalos', href: '#accesorios', id: 'accesorios' },
  { label: 'Compra segura', href: '#paso-a-paso', id: 'paso-a-paso' },
  { label: 'Galería Center', href: '#ubicacion', id: 'ubicacion' },
];

export const Navbar: React.FC<NavbarProps> = ({
  isDark,
  onToggleTheme,
  onOpenQuote,
  onOpenCompare,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Close drawer on Escape and if viewport widens past mobile breakpoint
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    const mql = window.matchMedia('(min-width: 768px)');
    const onResize = (e: MediaQueryListEvent) => {
      if (e.matches) setMenuOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    mql.addEventListener('change', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      mql.removeEventListener('change', onResize);
    };
  }, [menuOpen]);

  // Track active section in viewport for desktop nav indicator
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const elements = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visibleEntries[0]?.target.id) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <header
        className="sticky top-0 z-40 w-full backdrop-blur-xl transition-colors duration-500"
        style={{
          backgroundColor: 'var(--bg-nav)',
          borderBottom: '1px solid var(--border-hairline)',
        }}
      >
        <a
          href="#familia"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-50 focus:rounded-full focus:bg-[#A855F7] focus:px-4 focus:py-1.5 focus:text-xs focus:font-semibold focus:text-white focus:outline-none"
        >
          Saltar al catálogo
        </a>

        <div className="mx-auto flex h-12 max-w-[1280px] items-center justify-between px-4 sm:px-6 lg:px-8">
          <a
            href="#inicio"
            className="flex items-center gap-2.5 focus:outline-none"
            aria-label="IVOX PHONE Inicio"
            id="header-ivox-brand"
          >
            <IvoxLogo variant="auto" />
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Navegación principal">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'true' : undefined}
                  className="relative py-1 text-[12.5px] font-medium tracking-[-0.01em] transition-all duration-300 hover:opacity-100"
                  style={{
                    color: isActive ? '#A855F7' : 'var(--ink-primary)',
                    opacity: isActive ? 1 : 0.78,
                  }}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 mx-auto h-[2px] w-4 rounded-full bg-[#A855F7]"
                    />
                  )}
                </a>
              );
            })}
            <button
              type="button"
              onClick={onOpenCompare}
              className="cursor-pointer py-1 text-[12.5px] font-medium tracking-[-0.01em] transition-opacity duration-300 hover:opacity-100"
              style={{ color: 'var(--ink-primary)', opacity: 0.78 }}
            >
              Comparar
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Cambiar a modo galería claro' : 'Cambiar a modo editorial oscuro IVOX'}
              title={isDark ? 'Modo Galería Claro (Apple)' : 'Modo Editorial Oscuro (IVOX)'}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-all duration-300 active:scale-95"
              style={{
                backgroundColor: 'var(--bg-pill)',
                color: 'var(--ink-primary)',
              }}
            >
              {isDark ? <Sun className="h-3.5 w-3.5" strokeWidth={1.6} /> : <Moon className="h-3.5 w-3.5" strokeWidth={1.6} />}
            </button>

            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="group hidden cursor-pointer items-center gap-2 rounded-full bg-[#A855F7] py-1 pl-3.5 pr-1 text-[12px] font-semibold text-white transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-[#9333EA] active:scale-[0.97] sm:inline-flex"
            >
              <span>Cotizar hoy</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/18 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105">
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.8} />
              </span>
            </button>

            {/* Morphing Hamburger Button */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              className="relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full md:hidden"
              style={{ backgroundColor: 'var(--bg-pill)' }}
            >
              <span
                className={`absolute h-[1.5px] w-4 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  menuOpen ? 'translate-y-0 rotate-45' : '-translate-y-[3.5px]'
                }`}
                style={{ backgroundColor: 'var(--ink-primary)' }}
              />
              <span
                className={`absolute h-[1.5px] w-4 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  menuOpen ? 'translate-y-0 -rotate-45' : 'translate-y-[3.5px]'
                }`}
                style={{ backgroundColor: 'var(--ink-primary)' }}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Subtle Legal Trust Micro-Ribbon (Apple Store promo ribbon pattern) */}
      <div
        className="w-full px-4 py-2 text-center text-[12px] leading-snug sm:py-2.5 sm:text-[13px]"
        style={{
          backgroundColor: 'var(--bg-band)',
          color: 'var(--ink-secondary)',
          borderBottom: '1px solid var(--border-hairline)',
        }}
      >
        <p className="mx-auto max-w-[1280px]">
          <ShieldCheck
            className="mr-1.5 inline-block h-3.5 w-3.5 align-[-2px] text-[#A855F7]"
            strokeWidth={1.9}
          />
          Equipos <strong style={{ color: 'var(--ink-primary)' }}>100% originales en lista blanca OSIPTEL</strong> ·
          Reserva con 50% de adelanto y cancela el saldo en{' '}
          <a
            href="#ubicacion"
            className="font-semibold text-[#A855F7] underline-offset-4 hover:underline"
          >
            Galería Center (Stand 125), Jesús María
          </a>
          .
        </p>
      </div>

      {/* Full-Screen Staggered Glass Mobile Drawer */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-50 flex flex-col justify-between px-6 pb-10 pt-20 backdrop-blur-3xl transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] md:hidden ${
          menuOpen ? 'pointer-events-auto visible opacity-100' : 'pointer-events-none invisible opacity-0'
        }`}
        style={{
          backgroundColor: isDark ? 'rgba(0,0,0,0.92)' : 'rgba(255,255,255,0.94)',
        }}
      >
        <button
          type="button"
          onClick={() => setMenuOpen(false)}
          aria-label="Cerrar menú"
          tabIndex={menuOpen ? 0 : -1}
          className="absolute right-4 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full"
          style={{ backgroundColor: 'var(--bg-pill)', color: 'var(--ink-primary)' }}
        >
          ✕
        </button>

        <nav className="flex flex-col gap-5" aria-label="Menú móvil">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              style={{
                color: 'var(--ink-primary)',
                transitionDelay: menuOpen ? `${idx * 55}ms` : '0ms',
              }}
              className={`font-display text-3xl font-bold tracking-[-0.03em] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => {
              setMenuOpen(false);
              onOpenCompare();
            }}
            style={{
              color: '#A855F7',
              transitionDelay: menuOpen ? `${NAV_LINKS.length * 55}ms` : '0ms',
            }}
            className={`text-left font-display text-3xl font-bold tracking-[-0.03em] transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
              menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            Comparar modelos →
          </button>
        </nav>

        <div className="space-y-4">
          <button
            type="button"
            tabIndex={menuOpen ? 0 : -1}
            onClick={() => {
              setMenuOpen(false);
              onOpenQuote();
            }}
            className="flex w-full cursor-pointer items-center justify-between rounded-full bg-[#15803D] py-3 pl-5 pr-3 text-base font-semibold text-white"
          >
            <span className="inline-flex items-center gap-2">
              <WhatsAppIcon className="h-5 w-5 shrink-0" monochrome />
              <span>Cotizar por WhatsApp</span>
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20">
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} />
            </span>
          </button>
          <p className="text-center text-xs" style={{ color: 'var(--ink-secondary)' }}>
            Galería Center · Stand 125 · Jr. Mariscal Luzuriaga 355, Jesús María
          </p>
        </div>
      </div>
    </>
  );
};
