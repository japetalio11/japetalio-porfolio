import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ImageSquare } from "@phosphor-icons/react";
import { PROJECTS } from "@/data/portfolio";
import { TypingTitle } from "@/components/scroll-effects";

const PROJECT_IMAGES: Record<string, string | undefined> = {
  unite: "/projects/unite.jpg",
  silang: "/projects/silang.jpg",
  baylan: "/projects/baylan.jpg",
  dalan: "/projects/dalan.jpg",
  clerqy: "/projects/clerqy.jpg",
  prometheus: undefined,
};

export function SelectedWork() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragScrollLeftRef = useRef(0);

  // Duplicate array for seamless infinite loop
  const items = [...PROJECTS, ...PROJECTS];

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    // Start slightly past 0 so both directions have room to wrap seamlessly
    el.scrollLeft = 4;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    let rafId = 0;
    let lastTime = performance.now();
    let carry = 0;
    const pxPerSec = 55; // smooth, frame-rate independent right-to-left drift

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current && !draggingRef.current && el) {
        carry += pxPerSec * dt;
        const step = Math.trunc(carry);
        if (step >= 1) {
          carry -= step;
          el.scrollLeft += step;
          const half = el.scrollWidth / 2;
          if (el.scrollLeft >= half) {
            el.scrollLeft -= half;
          } else if (el.scrollLeft <= 0) {
            el.scrollLeft += half;
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleScrollWrap = () => {
    const el = trackRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    if (el.scrollLeft <= 2) {
      el.scrollLeft += half;
    } else if (el.scrollLeft >= half + 2) {
      el.scrollLeft -= half;
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    draggingRef.current = true;
    dragStartXRef.current = e.clientX;
    dragScrollLeftRef.current = el.scrollLeft;
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !trackRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    trackRef.current.scrollLeft = dragScrollLeftRef.current - dx;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !trackRef.current) return;
    draggingRef.current = false;
    try {
      trackRef.current.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  return (
    <section id="work" className="scroll-mt-20 py-10 sm:py-12">
      <div className="mb-6 space-y-1">
        <div className="font-mono text-micro uppercase tracking-widest text-muted-foreground">
          selected work
        </div>
        <TypingTitle text="proof of shipped things" />
      </div>

      {/* Interactive auto-scrolling + touchpad/mouse-draggable marquee carousel */}
      <div
        className="relative"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        <div
          ref={trackRef}
          onScroll={handleScrollWrap}
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
            setHoveredIdx(null);
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="no-scrollbar flex cursor-grab gap-6 overflow-x-auto py-10 select-none active:cursor-grabbing"
        >
          {items.map((project, i) => {
            const imageSrc = PROJECT_IMAGES[project.id];
            const isHovered = hoveredIdx === i;
            const isLeftNeighbor = hoveredIdx !== null && i === hoveredIdx - 1;
            const isRightNeighbor = hoveredIdx !== null && i === hoveredIdx + 1;
            const isDimmed = hoveredIdx !== null && !isHovered;

            const animateProps = isHovered
              ? { scale: 1.18, y: -8, x: 0, rotate: 0, opacity: 1 }
              : isLeftNeighbor
                ? { scale: 0.95, y: 2, x: -16, rotate: -3.5, opacity: 0.72 }
                : isRightNeighbor
                  ? { scale: 0.95, y: 2, x: 16, rotate: 3.5, opacity: 0.72 }
                  : isDimmed
                    ? { scale: 0.93, y: 0, x: 0, rotate: 0, opacity: 0.45 }
                    : { scale: 1, y: 0, x: 0, rotate: 0, opacity: 1 };

            return (
              <motion.article
                key={`${project.id}-${i}`}
                data-cursor="pointer"
                onMouseEnter={() => setHoveredIdx(i)}
                animate={animateProps}
                transition={{ type: "spring", stiffness: 320, damping: 26, mass: 0.6 }}
                style={{ zIndex: isHovered ? 30 : isLeftNeighbor || isRightNeighbor ? 10 : 1 }}
                className="relative w-80 shrink-0 sm:w-[380px]"
              >
                {/* Sharp neo-brutalist image card matching music player */}
                <div
                  style={{
                    boxShadow: `4px 4px 0px ${["#CA2851", "#FF6766", "#FFB173"][i % 3]}`,
                  }}
                  className="aspect-[16/10] w-full overflow-hidden rounded-none border-[1.5px] border-foreground bg-[#0E0D0C]"
                >
                  {imageSrc ? (
                    <img
                      src={imageSrc}
                      alt={project.name}
                      draggable={false}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center">
                      <ImageSquare size={38} weight="duotone" className="text-[#FFB173]/55" />
                    </div>
                  )}
                </div>

                {/* Larger title + description below the card */}
                <div className="mt-3.5 space-y-1.5 px-0.5">
                  <h3 className="text-xl font-semibold tracking-tight text-foreground">
                    {project.name}
                  </h3>
                  <p className="line-clamp-2 text-body leading-relaxed text-muted-foreground">
                    {project.summary}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
