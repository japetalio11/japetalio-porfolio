import { useRef, useState } from "react";
import { motion } from "motion/react";
import { TypingTitle } from "@/components/scroll-effects";

export interface StickerItem {
  id: string;
  src: string;
  alt: string;
  label: string;
  x: number;
  y: number;
  rotate?: number;
  width?: number;
  framed?: boolean;
}

/**
 * Add your own stickers here (drop images into `public/stickers/`):
 *
 * {
 *   id: "my-sticker",
 *   src: "/stickers/my-sticker.png",
 *   alt: "My sticker",
 *   x: 80,
 *   y: 60,
 *   rotate: -4,
 *   width: 120,
 * }
 */
const STICKERS: StickerItem[] = [
  {
    id: "dinner-crew",
    src: "/stickers/dinner-sticker.png",
    alt: "Dinner with the crew",
    label: "post regional startup competition",
    x: 56,
    y: 72,
    rotate: -4,
    width: 175,
  },
  {
    id: "date-night",
    src: "/stickers/date-sticker.png",
    alt: "With the wife",
    label: "with the wife",
    x: 275,
    y: 84,
    rotate: 4,
    width: 155,
  },
  {
    id: "poe2-duelist",
    src: "/stickers/poe2-duelist.png",
    alt: "CAPTAINJJ — Level 28 Duelist",
    label: "50hrs poe2",
    x: 475,
    y: 44,
    rotate: -3,
    width: 130,
  },
  {
    id: "backtesting",
    src: "/stickers/backtesting.jpg",
    alt: "TradingView backtesting chart",
    label: "backtesting",
    x: 195,
    y: 225,
    rotate: -2,
    width: 150,
    framed: true,
  },
  {
    id: "blue-lock",
    src: "/stickers/blue-lock.webp",
    alt: "Blue Lock manga panel",
    label: "reading blue lock",
    x: 425,
    y: 205,
    rotate: 3,
    width: 120,
    framed: true,
  },
];

export function LifeCanvas() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const topZRef = useRef(10);
  const [zMap, setZMap] = useState<Record<string, number>>({});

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
        {STICKERS.map((sticker) => (
          <motion.div
            key={sticker.id}
            drag
            dragConstraints={canvasRef}
            dragElastic={0.12}
            dragMomentum={false}
            initial={{ x: sticker.x, y: sticker.y, rotate: sticker.rotate ?? 0 }}
            whileHover={{ scale: 1.04 }}
            whileDrag={{ scale: 1.08, cursor: "grabbing" }}
            onPointerDown={() => bringToFront(sticker.id)}
            style={{ zIndex: zMap[sticker.id] ?? 1 }}
            className="group absolute top-0 left-0 cursor-grab select-none active:cursor-grabbing"
          >
            {/* Hover title popup */}
            <div
              style={{ boxShadow: "2px 2px 0px #CA2851" }}
              className="pointer-events-none absolute -top-9 left-1/2 z-20 -translate-x-1/2 translate-y-1.5 whitespace-nowrap rounded-none border border-[#0B0A0A] bg-[#FFE3B3] px-2.5 py-1 font-mono text-micro font-medium text-[#0B0A0A] opacity-0 transition-all duration-150 group-hover:translate-y-0 group-hover:opacity-100"
            >
              {sticker.label}
            </div>

            <img
              src={sticker.src}
              alt={sticker.alt}
              draggable={false}
              style={{ width: sticker.width ?? 160 }}
              className={[
                "pointer-events-none h-auto select-none drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]",
                sticker.framed
                  ? "rounded-xl border-[6px] border-[#F5EFE8] outline outline-1 outline-[#0B0A0A]/40"
                  : "",
              ].join(" ")}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
