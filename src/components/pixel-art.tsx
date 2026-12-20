import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useTheme } from "@/components/theme-provider";

/**
 * Tiny 8-bit steaming pixel coffee cup sprite (crispEdges SVG)
 */
export function PixelCoffee() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      className="inline-block shrink-0"
      aria-hidden="true"
    >
      <g className="pixel-steam">
        <rect x="4" y="1" width="1" height="2" fill="var(--accent-3)" />
        <rect x="7" y="0" width="1" height="2" fill="var(--accent-4)" />
      </g>
      <rect x="2" y="4" width="7" height="6" fill="var(--accent-4)" />
      <rect x="3" y="5" width="5" height="2" fill="var(--accent-1)" />
      <rect x="9" y="5" width="2" height="1" fill="var(--accent-3)" />
      <rect x="10" y="6" width="1" height="2" fill="var(--accent-3)" />
      <rect x="9" y="8" width="2" height="1" fill="var(--accent-3)" />
      <rect x="1" y="10" width="9" height="1" fill="var(--accent-2)" />
    </svg>
  );
}

/**
 * Interactive 8-bit companion patrolling along the footer track.
 * Marple theme: pixel buddy ("pretty princess wandering").
 * Forest theme: 8-bit forest dragon ("pretty princess incoming").
 */
export function PixelTrack() {
  const { theme } = useTheme();
  const isForest = theme === "forest";
  const [hearts, setHearts] = useState<number[]>([]);
  const [hopping, setHopping] = useState(false);

  const handleInteract = () => {
    setHopping(true);
    const id = Date.now();
    setHearts((prev) => [...prev.slice(-3), id]);
    window.setTimeout(() => setHopping(false), 320);
    window.setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h !== id));
    }, 900);
  };

  return (
    <div className="relative flex h-28 w-full items-end overflow-hidden border-b border-border/80">
      {/* Subtle 8-bit pixel stars in background */}
      <svg
        width="14"
        height="14"
        viewBox="0 0 5 5"
        shapeRendering="crispEdges"
        className="pixel-blink absolute top-4 left-[14%] opacity-60"
        aria-hidden="true"
      >
        <rect x="2" y="0" width="1" height="5" fill="var(--accent-3)" />
        <rect x="0" y="2" width="5" height="1" fill="var(--accent-3)" />
      </svg>
      <svg
        width="12"
        height="12"
        viewBox="0 0 5 5"
        shapeRendering="crispEdges"
        className="pixel-blink-delayed absolute top-7 right-[22%] opacity-50"
        aria-hidden="true"
      >
        <rect x="2" y="0" width="1" height="5" fill="var(--accent-2)" />
        <rect x="0" y="2" width="5" height="1" fill="var(--accent-2)" />
      </svg>
      <svg
        width="10"
        height="10"
        viewBox="0 0 5 5"
        shapeRendering="crispEdges"
        className="pixel-blink absolute top-5 left-[54%] opacity-45"
        aria-hidden="true"
      >
        <rect x="2" y="0" width="1" height="5" fill="var(--accent-4)" />
        <rect x="0" y="2" width="5" height="1" fill="var(--accent-4)" />
      </svg>

      {/* Patrolling 8-bit companion + speech bubble */}
      <div className="pixel-patrol relative pb-1">
        <div
          style={{ boxShadow: isForest ? "2px 2px 0px #375534" : "2px 2px 0px #CA2851" }}
          className={[
            "pointer-events-none relative mb-1.5 inline-block whitespace-nowrap rounded-none border border-foreground px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#0B0A0A]",
            isForest ? "bg-[#E3EED4]" : "bg-[#FFE3B3]",
          ].join(" ")}
        >
          {isForest ? "pretty princess incoming" : "pretty princess wandering"}
          <span
            aria-hidden="true"
            className={[
              "absolute -bottom-1.5 left-4 block h-2 w-2 rotate-45 border-r border-b border-foreground",
              isForest ? "bg-[#E3EED4]" : "bg-[#FFE3B3]",
            ].join(" ")}
          />
        </div>

        <button
          type="button"
          data-cursor="pointer"
          onClick={handleInteract}
          aria-label={
            isForest
              ? "8-bit forest dragon — click to jump"
              : "8-bit pixel companion — click to jump"
          }
          title="Click me!"
          className={[
            "relative block transition-transform duration-150",
            hopping ? "-translate-y-6" : "",
          ].join(" ")}
        >
          <AnimatePresence>
            {hearts.map((id) => (
              <motion.svg
                key={id}
                initial={{ opacity: 1, y: 0, scale: 0.9 }}
                animate={{ opacity: 0, y: -28, scale: 1.25 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                width="20"
                height="18"
                viewBox="0 0 7 6"
                shapeRendering="crispEdges"
                className="pointer-events-none absolute -top-5 left-6 -translate-x-1/2"
              >
                <rect x="1" y="0" width="2" height="1" fill={isForest ? "#AEC3B0" : "#FF6766"} />
                <rect x="4" y="0" width="2" height="1" fill={isForest ? "#AEC3B0" : "#FF6766"} />
                <rect x="0" y="1" width="7" height="2" fill={isForest ? "#6B9071" : "#CA2851"} />
                <rect x="1" y="3" width="5" height="1" fill={isForest ? "#6B9071" : "#CA2851"} />
                <rect x="2" y="4" width="3" height="1" fill={isForest ? "#AEC3B0" : "#FF6766"} />
                <rect x="3" y="5" width="1" height="1" fill={isForest ? "#E3EED4" : "#FFB173"} />
              </motion.svg>
            ))}
          </AnimatePresence>

          <div className="pixel-flip inline-block">
            {isForest ? (
              <svg
                width="74"
                height="62"
                viewBox="0 0 18 14"
                shapeRendering="crispEdges"
                className="pixel-bob block"
              >
                {/* Horns */}
                <rect x="10" y="1" width="1" height="2" fill="#FFE3B3" />
                <rect x="12" y="1" width="1" height="2" fill="#FFE3B3" />
                {/* Wings */}
                <rect x="4" y="2" width="3" height="2" fill="#FFB173" />
                <rect x="5" y="4" width="4" height="2" fill="#FF6766" />
                {/* Head & Snout (facing right) */}
                <rect x="10" y="3" width="5" height="4" fill="#FF6766" />
                <rect x="15" y="4" width="2" height="3" fill="#CA2851" />
                {/* Eye & Nostril */}
                <rect x="13" y="4" width="1" height="1" fill="#FFE3B3" />
                <rect x="16" y="4" width="1" height="1" fill="#FFB173" />
                {/* Body & Belly */}
                <rect x="5" y="6" width="7" height="5" fill="#CA2851" />
                <rect x="7" y="8" width="4" height="3" fill="#FFB173" />
                {/* Spiked Tail */}
                <rect x="2" y="8" width="3" height="2" fill="#FF6766" />
                <rect x="1" y="7" width="1" height="2" fill="#FFE3B3" />
                {/* Legs */}
                <rect x="6" y="11" width="2" height="3" fill="#FF6766" />
                <rect x="10" y="11" width="2" height="3" fill="#FF6766" />
              </svg>
            ) : (
              <svg
                width="48"
                height="48"
                viewBox="0 0 14 14"
                shapeRendering="crispEdges"
                className="pixel-bob block"
              >
                <rect x="3" y="1" width="2" height="2" fill="#CA2851" />
                <rect x="9" y="1" width="2" height="2" fill="#CA2851" />
                <rect x="2" y="3" width="10" height="6" fill="#FFE3B3" />
                <rect x="3" y="5" width="8" height="2" fill="#1D1B1A" />
                <rect x="4" y="5" width="2" height="2" fill="#FFB173" />
                <rect x="8" y="5" width="2" height="2" fill="#FFB173" />
                <rect x="3" y="9" width="8" height="1" fill="#FF6766" />
                <rect x="3" y="10" width="8" height="2" fill="#CA2851" />
                <rect x="4" y="12" width="2" height="2" fill="#FFE3B3" />
                <rect x="8" y="12" width="2" height="2" fill="#FFE3B3" />
              </svg>
            )}
          </div>
        </button>
      </div>
    </div>
  );
}
