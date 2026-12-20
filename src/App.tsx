import { useCallback, useState } from "react";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { ScatteredGallery } from "@/components/scattered-gallery";
import { Experience } from "@/components/experience";
import { SelectedWork } from "@/components/selected-work";
import { Recognition } from "@/components/recognition";
import { LifeCanvas } from "@/components/life-canvas";
import { ContactFooter } from "@/components/contact-footer";
import { CustomCursor } from "@/components/custom-cursor";
import { CommandPalette } from "@/components/command-palette";
import { MusicPlayer } from "@/components/music-player";
import { IntroPreloader } from "@/components/intro-preloader";
import { ScrollDivider, ScrollEffects, ScrollReveal } from "@/components/scroll-effects";
import { useTheme } from "@/components/theme-provider";
import { useLenis } from "@/hooks/use-lenis";
import { useKeyboardShortcuts } from "@/hooks/use-keyboard-shortcuts";

export default function App() {
  const [commandOpen, setCommandOpen] = useState(false);
  const { toggleTheme } = useTheme();

  useLenis();

  const navigateTo = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useKeyboardShortcuts({
    onNavigate: navigateTo,
    onToggleTheme: toggleTheme,
    onOpenCommand: () => setCommandOpen((prev) => !prev),
  });

  return (
    <div className="min-h-screen bg-transparent text-foreground">
      <IntroPreloader />
      <ScrollEffects />
      <CustomCursor />
      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onNavigate={navigateTo}
      />

      <Header onNavigate={navigateTo} />
      <MusicPlayer />

      <main className="relative z-10 mx-auto max-w-3xl px-5 sm:px-6">
        <Hero />
        <ScatteredGallery />
        <ScrollReveal>
          <Experience />
        </ScrollReveal>
        <ScrollDivider />
        <ScrollReveal>
          <SelectedWork />
        </ScrollReveal>
        <ScrollDivider />
        <ScrollReveal>
          <Recognition />
        </ScrollReveal>
        <ScrollDivider />
        <ScrollReveal>
          <LifeCanvas />
        </ScrollReveal>
        <ScrollReveal>
          <ContactFooter />
        </ScrollReveal>
      </main>
    </div>
  );
}
