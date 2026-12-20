import { useEffect, useRef, useState } from "react";
import { Palette } from "@phosphor-icons/react";
import { useTheme } from "@/components/theme-provider";

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
}

const SECTIONS = [
  { id: "top", label: "about me" },
  { id: "experience", label: "experience" },
  { id: "work", label: "work" },
  { id: "awards", label: "awards" },
  { id: "certifications", label: "credentials" },
  { id: "life", label: "life, lately" },
  { id: "contact", label: "contact" },
];

export function Header({ onNavigate }: HeaderProps) {
  const { theme, toggleTheme } = useTheme();
  const [activeId, setActiveId] = useState("top");
  const [scrolled, setScrolled] = useState(false);
  const [mobileTocVisible, setMobileTocVisible] = useState(false);
  const hideTocTimerRef = useRef<number | null>(null);

  const revealMobileToc = () => {
    setMobileTocVisible(true);
    if (hideTocTimerRef.current) window.clearTimeout(hideTocTimerRef.current);
    hideTocTimerRef.current = window.setTimeout(() => {
      setMobileTocVisible(false);
    }, 1800);
  };

  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 16;
      setScrolled(isScrolled);
      if (isScrolled) {
        revealMobileToc();
      } else {
        setMobileTocVisible(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (hideTocTimerRef.current) window.clearTimeout(hideTocTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.1, 0.4, 0.7] }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Soft feathered blur layer behind top controls (zero hard bottom edge) */}
      <div
        aria-hidden="true"
        style={{
          maskImage: "linear-gradient(to bottom, black 45%, transparent 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, black 45%, transparent 100%)",
        }}
        className={[
          "pointer-events-none fixed top-0 right-0 left-0 z-40 h-16 bg-background/35 backdrop-blur-[5px] transition-opacity duration-300",
          scrolled ? "opacity-100" : "opacity-0",
        ].join(" ")}
      />

      {/* Top corner controls */}
      <div className="pointer-events-none fixed top-0 right-0 left-0 z-50 flex items-center justify-between px-5 pt-5">
        <a
          href="#top"
          data-cursor="pointer"
          aria-label="Joseph Angelo Petalio — Home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="pointer-events-auto inline-flex items-center transition-opacity duration-200 hover:opacity-75"
        >
          <img
            src="/logo.png"
            alt="Joseph Angelo Petalio"
            className="h-7 w-7 object-contain invert dark:invert-0"
          />
        </a>

        <button
          type="button"
          data-cursor="pointer"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "marple" ? "Forest" : "Marple"} theme`}
          title={`Switch theme [T] — currently ${theme}`}
          style={{
            boxShadow: theme === "forest" ? "3px 3px 0px #6B9071" : "3px 3px 0px #CA2851",
          }}
          className="pointer-events-auto inline-flex h-8 items-center gap-2 rounded-none border-[1.5px] border-foreground bg-card/95 px-2.5 font-mono text-micro text-foreground backdrop-blur-md transition-transform duration-150 hover:-translate-y-0.5"
        >
          <Palette size={14} weight="duotone" className="text-[var(--accent-3)]" />
          <span className="hidden sm:inline">{theme}</span>
          <span
            className="h-2.5 w-2.5 rounded-none"
            style={{
              backgroundColor: theme === "forest" ? "#6B9071" : "#CA2851",
            }}
          />
        </button>
      </div>

      {/* Notion-style floating left-side TOC (always on desktop; pops in on mobile scroll and hides after 1.8s delay) */}
      <nav
        aria-label="Page sections"
        onTouchStart={revealMobileToc}
        className={[
          "group/toc fixed top-1/2 left-2.5 z-40 flex -translate-y-1/2 flex-col gap-2.5 transition-all duration-300 lg:pointer-events-auto lg:left-5 lg:translate-x-0 lg:opacity-100",
          mobileTocVisible
            ? "pointer-events-auto translate-x-0 opacity-95"
            : "pointer-events-none -translate-x-4 opacity-0",
        ].join(" ")}
      >
        {SECTIONS.map(({ id, label }) => {
          const isActive = activeId === id;
          return (
            <button
              key={id}
              type="button"
              data-cursor="pointer"
              onClick={() => {
                if (id === "top") {
                  window.scrollTo({ top: 0, behavior: "smooth" });
                } else {
                  onNavigate(id);
                }
              }}
              className="group/item flex items-center gap-3 py-0.5 text-left"
            >
              {/* Notion-style horizontal indicator dash */}
              <span
                className={[
                  "block h-[2px] rounded-full transition-all duration-200",
                  isActive
                    ? "w-6 bg-[#FFB173]"
                    : "w-3 bg-muted-foreground/35 group-hover/item:w-5 group-hover/item:bg-foreground",
                ].join(" ")}
              />

              {/* Label revealed smoothly on hover */}
              <span
                className={[
                  "pointer-events-none font-mono text-micro transition-all duration-200 group-hover/toc:pointer-events-auto group-hover/toc:translate-x-0 group-hover/toc:opacity-100",
                  isActive
                    ? "translate-x-0 text-[#FFE3B3] opacity-90"
                    : "-translate-x-1.5 text-muted-foreground opacity-0 group-hover/item:text-foreground",
                ].join(" ")}
              >
                {label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
