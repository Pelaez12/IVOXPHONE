import React, { useEffect, useState } from 'react';
import { WhatsAppIcon } from './components/BrandIcons';
import { SplashScreen } from './components/SplashScreen';
import { Navbar } from './components/Navbar';
import { ChapterNav } from './components/ChapterNav';
import { HeroCarousel } from './components/HeroCarousel';
import { CampaignFunnelSection } from './components/CampaignFunnelSection';
import { FamilyLineup } from './components/FamilyLineup';
import { DiscoverIvox } from './components/DiscoverIvox';
import { EssentialsBento } from './components/EssentialsBento';
import { SafePurchaseAccordion } from './components/SafePurchaseAccordion';
import { StoreLocationSection } from './components/StoreLocationSection';
import { Footer } from './components/Footer';
import {
  CompareModal,
  DiscoverDetailModal,
  ModelSpecModal,
  QuoteContext,
  QuoteModal,
} from './components/Modals';
import { buildWhatsappUrl } from './data/brandConfig';
import {
  getAttributionContext,
  trackFilterChange,
  trackFindLocation,
  trackHighIntentEngagement,
  trackInitiateCheckout,
  trackViewModel,
  trackWhatsappContact,
} from './lib/metaPixel';
import {
  ChapterItem,
  ConditionFilter,
  DiscoverCard,
  IPHONE_MODELS,
  IphoneModel,
  SeriesFilter,
} from './data/catalog';

export const App: React.FC = () => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('ivox_theme_v1') === 'dark';
    } catch {
      return false;
    }
  });
  const [replayKey, setReplayKey] = useState(0);
  const [conditionFilter, setConditionFilter] = useState<ConditionFilter>('Todos');
  const [seriesFilter, setSeriesFilter] = useState<SeriesFilter>('Todas');
  const [highlightedModelId, setHighlightedModelId] = useState<string | null>(null);

  const [activeModelModal, setActiveModelModal] = useState<IphoneModel | null>(null);
  const [activeDiscoverModal, setActiveDiscoverModal] = useState<DiscoverCard | null>(null);
  const [compareOpen, setCompareOpen] = useState(false);
  const [quoteContext, setQuoteContext] = useState<QuoteContext | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('ivox_theme_v1', isDark ? 'dark' : 'light');
    } catch {
      // ignore storage restrictions
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', isDark ? '#000000' : '#ffffff');
    }
  }, [isDark]);

  useEffect(() => {
    if (activeModelModal) {
      trackViewModel(activeModelModal);
    }
  }, [activeModelModal]);

  useEffect(() => {
    getAttributionContext();
    const timer = window.setTimeout(() => {
      trackHighIntentEngagement();
    }, 30000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleTrackedLinkClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest(
        'a[href]'
      ) as HTMLAnchorElement | null;
      if (!anchor || anchor.dataset.pixelHandled === 'true') {
        return;
      }
      const href = anchor.getAttribute('href') || '';
      if (href.includes('wa.me/') || href.includes('api.whatsapp.com')) {
        const label =
          anchor.textContent?.trim() ||
          anchor.getAttribute('aria-label') ||
          'WhatsApp IVOX PHONE';
        trackWhatsappContact('whatsapp_direct', label);
      } else if (href.includes('google.com/maps')) {
        trackFindLocation('google_maps');
      }
    };

    document.addEventListener('click', handleTrackedLinkClick);
    return () => document.removeEventListener('click', handleTrackedLinkClick);
  }, []);

  const handleSelectChapter = (item: ChapterItem) => {
    if (item.action === 'open-compare') {
      setCompareOpen(true);
      return;
    }
    if (item.action === 'scroll-gifts') {
      document.getElementById('accesorios')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (item.action === 'filter-openbox') {
      setSeriesFilter('Todas');
      setConditionFilter('Open Box');
      document.getElementById('familia')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (item.targetSeries) {
      setConditionFilter('Todos');
      setSeriesFilter(item.targetSeries);
      document.getElementById('familia')?.scrollIntoView({ behavior: 'smooth' });
      const firstInSeries = IPHONE_MODELS.find((m) => m.series === item.targetSeries);
      if (firstInSeries) {
        setHighlightedModelId(firstInSeries.id);
        window.setTimeout(() => setHighlightedModelId(null), 2600);
      }
    }
  };

  const handleInspectModelById = (modelId: string) => {
    const found = IPHONE_MODELS.find((m) => m.id === modelId);
    if (found) setActiveModelModal(found);
  };

  const handleOpenQuote = (ctx?: QuoteContext) => {
    trackInitiateCheckout({
      modelName: ctx?.model,
      price: ctx?.price,
      source: 'quote_modal_open',
    });
    setQuoteContext(ctx ?? {});
  };

  const handleFilterChange = (next: ConditionFilter) => {
    setConditionFilter(next);
    trackFilterChange('condition', next);
  };

  const handleSeriesChange = (next: SeriesFilter) => {
    setSeriesFilter(next);
    trackFilterChange('series', next);
  };

  return (
    <>
      <SplashScreen replayKey={replayKey} />
      <div id="app-content" className="min-h-[100dvh] w-full">
        <Navbar
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onOpenQuote={handleOpenQuote}
          onOpenCompare={() => setCompareOpen(true)}
        />

        <main>
          <ChapterNav onSelectChapter={handleSelectChapter} />

          <HeroCarousel onInspectModel={handleInspectModelById} />

          <FamilyLineup
            conditionFilter={conditionFilter}
            seriesFilter={seriesFilter}
            onFilterChange={handleFilterChange}
            onSeriesChange={handleSeriesChange}
            highlightedModelId={highlightedModelId}
            onInspectModel={setActiveModelModal}
            onOpenCompare={() => setCompareOpen(true)}
          />

          <CampaignFunnelSection onOpenQuote={handleOpenQuote} />

          <DiscoverIvox onSelectCard={setActiveDiscoverModal} />

          <EssentialsBento onOpenQuote={handleOpenQuote} />

          <SafePurchaseAccordion />

          <StoreLocationSection onOpenQuote={handleOpenQuote} />
        </main>

        <Footer
          onSelectModel={setActiveModelModal}
          onOpenCompare={() => setCompareOpen(true)}
          onOpenQuote={() => handleOpenQuote()}
          onReplayIntro={() => {
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
            setReplayKey((k) => k + 1);
          }}
        />

        {activeModelModal && (
          <ModelSpecModal
            model={activeModelModal}
            onClose={() => setActiveModelModal(null)}
          />
        )}

        {activeDiscoverModal && (
          <DiscoverDetailModal
            card={activeDiscoverModal}
            onClose={() => setActiveDiscoverModal(null)}
          />
        )}

        {compareOpen && <CompareModal onClose={() => setCompareOpen(false)} />}

        {quoteContext && (
          <QuoteModal
            initialContext={quoteContext}
            onClose={() => setQuoteContext(null)}
          />
        )}

        {/* Quick one-thumb WhatsApp button on mobile viewports (hidden when any modal is open) */}
        {!activeModelModal && !activeDiscoverModal && !compareOpen && !quoteContext && (
          <a
            href={buildWhatsappUrl({ customIntent: 'en cotizar un iPhone desde la web' })}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Cotizar por WhatsApp"
            className="fixed right-4 bottom-5 z-30 flex h-13 w-13 items-center justify-center rounded-full bg-[#15803D] text-white shadow-[0_10px_28px_rgba(21,128,61,0.42)] ring-2 ring-white/80 transition-transform duration-300 active:scale-95 md:hidden"
          >
            <WhatsAppIcon className="h-6.5 w-6.5" monochrome />
          </a>
        )}
      </div>
    </>
  );
};

export default App;
