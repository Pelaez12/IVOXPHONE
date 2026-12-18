import React, { useEffect, useState } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { Navbar } from './components/Navbar';
import { ChapterNav } from './components/ChapterNav';
import { HeroCarousel } from './components/HeroCarousel';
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
import {
  ChapterItem,
  ConditionFilter,
  DiscoverCard,
  IPHONE_MODELS,
  IphoneModel,
} from './data/catalog';

export const App: React.FC = () => {
  // Default to Apple's signature Gallery Light mode (exact apple.com/la/iphone/ look),
  // with instant switch to IVOX Official Obsidian Dark (#000000) in the top bar.
  const [isDark, setIsDark] = useState(false);
  const [replayKey, setReplayKey] = useState(0);
  const [conditionFilter, setConditionFilter] = useState<ConditionFilter>('Todos');
  const [highlightedModelId, setHighlightedModelId] = useState<string | null>(null);

  // Active modals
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
  }, [isDark]);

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
      setConditionFilter('Open Box');
      document.getElementById('familia')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (item.targetModelId) {
      setConditionFilter('Todos');
      setHighlightedModelId(item.targetModelId);
      document.getElementById('familia')?.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        document.getElementById(`model-${item.targetModelId}`)?.scrollIntoView({
          behavior: 'smooth',
          inline: 'center',
          block: 'nearest',
        });
      }, 280);
      window.setTimeout(() => setHighlightedModelId(null), 3200);
    }
  };

  const handleInspectModelById = (modelId: string) => {
    const found = IPHONE_MODELS.find((m) => m.id === modelId);
    if (found) setActiveModelModal(found);
  };

  const handleOpenQuote = (ctx?: QuoteContext) => {
    setQuoteContext(ctx ?? {});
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

        <HeroCarousel
          onOpenQuote={handleOpenQuote}
          onInspectModel={handleInspectModelById}
        />

        <FamilyLineup
          conditionFilter={conditionFilter}
          onFilterChange={setConditionFilter}
          highlightedModelId={highlightedModelId}
          onInspectModel={setActiveModelModal}
          onOpenCompare={() => setCompareOpen(true)}
          onOpenQuote={handleOpenQuote}
        />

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
          onQuote={(ctx) => {
            setActiveModelModal(null);
            handleOpenQuote(ctx);
          }}
        />
      )}

      {activeDiscoverModal && (
        <DiscoverDetailModal
          card={activeDiscoverModal}
          onClose={() => setActiveDiscoverModal(null)}
          onQuote={() => handleOpenQuote()}
        />
      )}

      {compareOpen && (
        <CompareModal
          onClose={() => setCompareOpen(false)}
          onQuote={(ctx) => handleOpenQuote(ctx)}
        />
      )}

      {quoteContext && (
        <QuoteModal
          initialContext={quoteContext}
          onClose={() => setQuoteContext(null)}
        />
      )}
      </div>
    </>
  );
};

export default App;
