import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

const MOMENTS = [
  {
    id: "stage",
    src: "/moments/stage.jpg",
    alt: "Speaking on stage",
    rotate: -6,
    yOffset: 10,
  },
  {
    id: "unite-pitch",
    src: "/moments/unite-pitch.jpg",
    alt: "UNITE team session",
    rotate: 3.5,
    yOffset: -8,
  },
  {
    id: "magis-podcast",
    src: "/moments/magis-podcast.jpg",
    alt: "ADNU MAGIS TBI interview",
    rotate: -3.5,
    yOffset: 8,
  },
  {
    id: "ignite",
    src: "/moments/ignite.jpg",
    alt: "IGNITE Cohort 2 Demo Day",
    rotate: 4.5,
    yOffset: -6,
  },
  {
    id: "ignite-kickoff",
    src: "/moments/ignite-kickoff.jpg",
    alt: "IGNITE Cohort 2 Kickoff Launch",
    rotate: -4.5,
    yOffset: 6,
  },
  {
    id: "hackathon",
    src: "/moments/hackathon.jpg",
    alt: "TACTICS Hackathon",
    rotate: 5,
    yOffset: -4,
  },
];

export function ScatteredGallery() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);
  const mobilePausedRef = useRef(false);
  const mobileItems = [...MOMENTS, ...MOMENTS];

  useEffect(() => {
    const el = mobileTrackRef.current;
    if (!el) return;

    el.scrollLeft = el.scrollWidth / 2;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let lastTime = performance.now();
    let carry = 0;
    const pxPerSec = 58; // smooth, frame-rate independent rightward drift

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!mobilePausedRef.current && el && el.offsetParent !== null) {
        carry += pxPerSec * dt;
        const step = Math.trunc(carry);
        if (step >= 1) {
          carry -= step;
          el.scrollLeft -= step;
          const half = el.scrollWidth / 2;
          if (el.scrollLeft <= 0) {
            el.scrollLeft += half;
          } else if (el.scrollLeft >= half) {
            el.scrollLeft -= half;
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMobileScrollWrap = () => {
    const el = mobileTrackRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    if (el.scrollLeft <= 2) {
      el.scrollLeft += half;
    } else if (el.scrollLeft >= half + 2) {
      el.scrollLeft -= half;
    }
  };

  return (
    <section aria-label="Moments" className="py-8 sm:py-12">
      {/* Mobile: auto-scrolling rightward + freely swipeable left/right Polaroid carousel */}
      <div
        className="relative -mx-5 sm:hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        }}
      >
        <div
          ref={mobileTrackRef}
          onScroll={handleMobileScrollWrap}
          onTouchStart={() => {
            mobilePausedRef.current = true;
          }}
          onTouchEnd={() => {
            window.setTimeout(() => {
              mobilePausedRef.current = false;
            }, 900);
          }}
          onMouseEnter={() => {
            mobilePausedRef.current = true;
          }}
          onMouseLeave={() => {
            mobilePausedRef.current = false;
          }}
          className="no-scrollbar flex items-center gap-5 overflow-x-auto px-5 py-6"
        >
          {mobileItems.map((photo, idx) => (
            <div
              key={`${photo.id}-m-${idx}`}
              style={{ transform: `rotate(${photo.rotate}deg)` }}
              className="w-56 shrink-0 rounded-none bg-[#F5EFE8] p-2.5 pb-9 shadow-[0_14px_32px_rgba(0,0,0,0.6)]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                draggable={false}
                className="aspect-[4/3] w-full rounded-none object-cover select-none"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Desktop: wide breakout overlapping Polaroid fan */}
      <div
        className="relative left-1/2 hidden w-[min(94vw,1180px)] -translate-x-1/2 items-center justify-center py-12 sm:flex"
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {MOMENTS.map((photo, idx) => {
          const isHovered = hoveredIdx === idx;
          const isDimmed = hoveredIdx !== null && !isHovered;

          return (
            <motion.div
              key={photo.id}
              data-cursor="pointer"
              onMouseEnter={() => setHoveredIdx(idx)}
              initial={{ opacity: 0, y: photo.yOffset + 24, rotate: photo.rotate * 1.4, scale: 0.92 }}
              whileInView={{
                opacity: isDimmed ? 0.45 : 1,
                y: isHovered ? -18 : photo.yOffset,
                rotate: isHovered ? 0 : photo.rotate,
                scale: isHovered ? 1.45 : 1,
              }}
              viewport={{ once: false, margin: "-40px" }}
              transition={{ type: "spring", stiffness: 280, damping: 24, mass: 0.6 }}
              style={{ zIndex: isHovered ? 30 : idx + 1 }}
              className={[
                "relative w-[210px] shrink-0 rounded-none bg-[#F5EFE8] p-2.5 pb-10 shadow-[0_18px_40px_rgba(0,0,0,0.65)] md:w-[235px]",
                idx > 0 ? "-ml-8 md:-ml-10" : "",
              ].join(" ")}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                draggable={false}
                className="aspect-[4/3] w-full rounded-none object-cover select-none"
              />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
