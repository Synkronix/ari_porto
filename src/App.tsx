import { useState } from 'react';
import { ViewModeProvider, useViewMode } from './context/ViewModeContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStack } from './components/TechStack';
import { MarqueeDivider } from './components/MarqueeDivider';
import { StudioShowcase } from './components/StudioShowcase';
import { Footer } from './components/Footer';
import { SketchbookDrawer } from './components/SketchbookDrawer';
import { PointerSpotlight } from './components/PointerSpotlight';
import { CursorBadge } from './components/CursorBadge';
import { IntroCurtain } from './components/IntroCurtain';
import { ScrollProgress } from './components/ScrollProgress';
import { ModeWipe } from './components/ModeWipe';
import { cn } from './lib/cn';

function AppContent() {
  const { mode } = useViewMode();
  const [sketchbookOpen, setSketchbookOpen] = useState(false);

  return (
    <div id="top" className="relative min-h-dvh">
      <div
        aria-hidden="true"
        className={cn(
          'blueprint-grid pointer-events-none fixed inset-0 z-0 transition-opacity duration-[420ms] ease-standard',
          mode === 'SYSTEM' ? 'opacity-100' : 'opacity-0',
        )}
      />
      <PointerSpotlight />
      <CursorBadge />
      <ScrollProgress />
      <ModeWipe />
      <IntroCurtain />

      <div className="relative z-10">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-on-accent"
        >
          Skip to content
        </a>

        <Header onSketchbookToggle={() => setSketchbookOpen(true)} />

        <main id="main">
          <Hero onOpenSketchbook={() => setSketchbookOpen(true)} />
          <ProjectsSection />
          <TechStack />
          <MarqueeDivider />
          <StudioShowcase onOpenSketchbook={() => setSketchbookOpen(true)} />
        </main>

        <Footer />
      </div>

      <SketchbookDrawer isOpen={sketchbookOpen} onClose={() => setSketchbookOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ViewModeProvider>
      <AppContent />
    </ViewModeProvider>
  );
}
