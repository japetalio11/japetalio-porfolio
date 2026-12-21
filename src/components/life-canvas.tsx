import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { TypingTitle } from "@/components/scroll-effects";

export interface StickerItem {
  id: string;
  src: string;
  alt: string;
  label: string;
  x: number;
  y: number;
  mobileX: number;
  mobileY: number;
  rotate?: number;
  width?: number;
  mobileWidth?: number;
  framed?: boolean;
}

/**
 * Add your own stickers here (drop images into `public/stickers/`):
 */
const STICKERS: StickerItem[] = [
  {
    id: "dinner-crew",
    src: "/stickers/dinner-sticker.webp",
    alt: "Dinner with the crew",
    label: "post regional startup competition",
    x: 56,
    y: 72,
    mobileX: 18,
    mobileY: 28,
    rotate: -4,
    width: 175,
    mobileWidth: 130,
  },
  {
    id: "date-night",
    src: "/stickers/date-sticker.webp",
    alt: "With the wife",
    label: "with the wife",
    x: 275,
    y: 84,
    mobileX: 120,
    mobileY: 44,
    rotate: 4,
    width: 155,
    mobileWidth: 115,
  },
  {
    id: "poe2-duelist",
    src: "/stickers/poe2-duelist.webp",
    alt: "CAPTAINJJ — Level 28 Duelist",
    label: "50hrs poe2",
    x: 475,
    y: 44,
    mobileX: 28,
    mobileY: 138,
    rotate: -3,
    width: 130,
    mobileWidth: 96,
  },
  {
    id: "backtesting",
    src: "/stickers/backtesting.jpg",
    alt: "TradingView backtesting chart",
    label: "backtesting",
    x: 195,
    y: 225,
    mobileX: 112,
    mobileY: 186,
    rotate: -2,
    width: 150,
    mobileWidth: 120,
    framed: true,
  },
  {
    id: "blue-lock",
    src: "/stickers/blue-lock.webp",
    alt: "Blue Lock manga panel",
    label: "reading blue lock",
    x: 425,
    y: 205,
    mobileX: 24,
    mobileY: 248,
    rotate: 3,
    width: 120,
    mobileWidth: 96,
    framed: true,
  },
];

export function LifeCanvas() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const topZRef = useRef(10);
  const [zMap, setZMap] = useState<Record<string, number>>({});
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const bringToFront = (id: string) => {
    topZRef.current += 1;
    const next = topZRef.current;
    setZMap((m) => ({ ...m, [id]: next }));
  };

  return (
    <section id="life" className="scroll-mt-20 py-10 sm:py-12">
      <div className="mb-6 space-y-1">
        <div className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
          right now
        </div>
        <TypingTitle text="life, lately" />
        <p className="text-body text-muted-foreground">
          hackathons, rooms i showed up in, systems i’m building, and gear.
        </p>
      </div>

      {/* Dotted dark sticker canvas */}
      <div
        ref={canvasRef}
        className="relative h-[400px] w-full overflow-hidden rounded-2xl border border-border bg-[#080707] sm:h-[420px]"
        style={{
          backgroundImage: "radial-gradient(rgba(255, 227, 179, 0.12) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      >
        {STICKERS.map((sticker, idx) => {
          const x = isMobile ? sticker.mobileX : sticker.x;
          const y = isMobile ? sticker.mobileY : sticker.y;
          const width = isMobile ? (sticker.mobileWidth ?? 115) : (sticker.width ?? 160);

          return (
            <motion.div
              key={`${sticker.id}-${isMobile ? "m" : "d"}`}
              drag
              dragConstraints={canvasRef}
              dragElastic={0.12}
              dragMomentum={false}
              initial={{ x, y, rotate: sticker.rotate ?? 0 }}
              whileHover={{ scale: 1.04 }}
              whileDrag={{ scale: 1.08, cursor: "grabbing" }}
              onPointerDown={() => bringToFront(sticker.id)}
              style={{
                zIndex: zMap[sticker.id] ?? idx + 1,
                WebkitBackfaceVisibility: "hidden",
                backfaceVisibility: "hidden",
              }}
              className="group absolute top-0 left-0 cursor-grab select-none active:cursor-grabbing"
            >
              {/* Hover tooltip matching site-wide tooltip design */}
              <div className="pointer-events-none absolute -top-10 left-1/2 z-20 -translate-x-1/2 translate-y-1.5 whitespace-nowrap rounded-md border border-border bg-[#FFE3B3] px-3 py-1.5 font-mono text-[11px] font-medium text-[#1D1B1A] opacity-0 transition-all duration-150 group-hover:translate-y-0 group-hover:opacity-100">
                {sticker.label}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1 left-1/2 size-2.5 -translate-x-1/2 rotate-45 rounded-[2px] bg-[#FFE3B3]"
                />
              </div>

              <img
                src={sticker.src}
                alt={sticker.alt}
                loading="eager"
                decoding="sync"
                draggable={false}
                style={{ width, maxWidth: "none" }}
                className={[
                  "pointer-events-none block h-auto select-none",
                  sticker.framed
                    ? "rounded-xl border-[6px] border-[#F5EFE8] shadow-[0_10px_20px_rgba(0,0,0,0.55)] outline outline-1 outline-[#0B0A0A]/40"
                    : "",
                ].join(" ")}
              />
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
