import { useEffect, useState } from 'react';
import { ViewModeProvider, useViewMode } from './context/ViewModeContext';
import { site } from './content';
import { MotionProvider } from './context/MotionContext';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { TechStack } from './components/TechStack';
import { ZoneTransition } from './components/ZoneTransition';
import { StudioShowcase } from './components/StudioShowcase';
import { Footer } from './components/Footer';
import { SketchbookDrawer } from './components/SketchbookDrawer';
import { PointerSpotlight } from './components/PointerSpotlight';
import { IntroCurtain } from './components/IntroCurtain';
import { ScrollProgress } from './components/ScrollProgress';
import { ModeWipe } from './components/ModeWipe';
import { cn } from './lib/cn';

function AppContent() {
  const { mode } = useViewMode();
  const [sketchbookOpen, setSketchbookOpen] = useState(false);
  const { accentColor, visibility } = site;

  useEffect(() => {
    if (!accentColor) return;
    const root = document.documentElement;
    const previous = root.style.getPropertyValue('--mode-accent');
    root.style.setProperty('--mode-accent', accentColor);
    return () => {
      if (previous) root.style.setProperty('--mode-accent', previous);
      else root.style.removeProperty('--mode-accent');
    };
  }, [accentColor]);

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
          {visibility.hero && <Hero onOpenSketchbook={() => setSketchbookOpen(true)} />}
          {visibility.projects && <ProjectsSection />}
          {visibility.stack && <TechStack />}
          {visibility.zoneTransition && <ZoneTransition />}
          {visibility.studio && (
            <StudioShowcase onOpenSketchbook={() => setSketchbookOpen(true)} />
          )}
        </main>

        {visibility.footer && <Footer />}
      </div>

      <SketchbookDrawer isOpen={sketchbookOpen} onClose={() => setSketchbookOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <MotionProvider>
      <ViewModeProvider>
        <AppContent />
      </ViewModeProvider>
    </MotionProvider>
  );
}
