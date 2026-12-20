import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring } from "motion/react";

type CursorState = "default" | "pointer" | "view" | "copy" | "copied" | "text";

interface TrailCell {
  id: number;
  x: number;
  y: number;
  color: string;
}

const GRID_SIZE = 24;
const TRAIL_COLORS = ["#CA2851", "#FF6766", "#FFB173", "#FFE3B3"];

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [state, setState] = useState<CursorState>("default");
  const [trail, setTrail] = useState<TrailCell[]>([]);

  const lastCellRef = useRef<string>("");
  const idRef = useRef(0);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springConfig = { stiffness: 520, damping: 36, mass: 0.45 };
  const x = useSpring(mouseX, springConfig);
  const y = useSpring(mouseY, springConfig);

  useEffect(() => {
    const coarseQuery = window.matchMedia("(pointer: coarse)");
    const reducedQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateEnabled = () => {
      const shouldEnable = !coarseQuery.matches && !reducedQuery.matches;
      setEnabled(shouldEnable);
      document.documentElement.classList.toggle("custom-cursor-active", shouldEnable);
    };

    updateEnabled();
    coarseQuery.addEventListener("change", updateEnabled);
    reducedQuery.addEventListener("change", updateEnabled);

    return () => {
      coarseQuery.removeEventListener("change", updateEnabled);
      reducedQuery.removeEventListener("change", updateEnabled);
      document.documentElement.classList.remove("custom-cursor-active");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let copiedTimeout: number | undefined;
    const timers: number[] = [];

    const resolveCursorTarget = (
      target: EventTarget | null
    ): { mode: CursorState; el: HTMLElement | null } => {
      if (!(target instanceof HTMLElement)) return { mode: "default", el: null };
      const cursorEl = target.closest<HTMLElement>("[data-cursor]");
      if (cursorEl) {
        const attr = cursorEl.getAttribute("data-cursor");
        if (attr === "copy" && cursorEl.getAttribute("data-cursor-copied") === "true") {
          return { mode: "copied", el: cursorEl };
        }
        if (attr === "pointer" || attr === "view" || attr === "copy" || attr === "text") {
          return { mode: attr, el: cursorEl };
        }
      }
      const interactive = target.closest<HTMLElement>("a, button, [role='button']");
      if (interactive) return { mode: "pointer", el: interactive };
      return { mode: "default", el: null };
    };

    const handleMove = (e: MouseEvent) => {
      setVisible(true);
      const { mode, el } = resolveCursorTarget(e.target);

      if (mode === "pointer" && el) {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        mouseX.set(e.clientX + (centerX - e.clientX) * 0.12);
        mouseY.set(e.clientY + (centerY - e.clientY) * 0.12);
      } else {
        mouseX.set(e.clientX);
        mouseY.set(e.clientY);
      }

      setState((prev) => (prev === "copied" && mode === "copy" ? "copied" : mode));

      // Grid-snapped square trail
      const gx = Math.floor(e.clientX / GRID_SIZE) * GRID_SIZE;
      const gy = Math.floor(e.clientY / GRID_SIZE) * GRID_SIZE;
      const key = `${gx},${gy}`;
      if (key !== lastCellRef.current) {
        lastCellRef.current = key;
        const id = ++idRef.current;
        const color = TRAIL_COLORS[id % TRAIL_COLORS.length];
        setTrail((prev) => [...prev.slice(-14), { id, x: gx, y: gy, color }]);
        const t = window.setTimeout(() => {
          setTrail((prev) => prev.filter((cell) => cell.id !== id));
        }, 520);
        timers.push(t);
      }
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    const handleCopiedEvent = () => {
      setState("copied");
      window.clearTimeout(copiedTimeout);
      copiedTimeout = window.setTimeout(() => {
        setState("copy");
      }, 1600);
    };

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);
    window.addEventListener("cursor:copied", handleCopiedEvent);

    return () => {
      window.clearTimeout(copiedTimeout);
      timers.forEach((t) => window.clearTimeout(t));
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
      window.removeEventListener("cursor:copied", handleCopiedEvent);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const isBadge = state === "view" || state === "copy" || state === "copied";
  const isPointer = state === "pointer";
  const isText = state === "text";

  const width =
    state === "view"
      ? 64
      : state === "copied"
        ? 76
        : state === "copy"
          ? 56
          : isPointer
            ? 28
            : isText
              ? 2
              : 10;

  const height =
    state === "view"
      ? 26
      : state === "copied" || state === "copy"
        ? 26
        : isPointer
          ? 28
          : isText
            ? 22
            : 10;

  return (
    <>
      {/* Grid-snapped pixel square trail */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <AnimatePresence>
          {trail.map((cell) => (
            <motion.div
              key={cell.id}
              initial={{ opacity: 0.42, scale: 0.96 }}
              animate={{ opacity: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.52, ease: "easeOut" }}
              style={{
                left: cell.x,
                top: cell.y,
                width: GRID_SIZE - 2,
                height: GRID_SIZE - 2,
                backgroundColor: cell.color,
              }}
              className="absolute rounded-none"
            />
          ))}
        </AnimatePresence>
      </div>

      {/* White square primary cursor */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[100] flex items-center justify-center rounded-none"
        style={{
          x,
          y,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width,
          height,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          type: "spring",
          stiffness: 520,
          damping: 36,
          mass: 0.4,
        }}
      >
        <div
          className={[
            "flex h-full w-full items-center justify-center rounded-none transition-colors duration-150",
            isBadge
              ? "bg-white text-[#09090B]"
              : isPointer
                ? "border border-white bg-transparent mix-blend-difference"
                : "bg-white mix-blend-difference",
          ].join(" ")}
        >
          {state === "view" && (
            <span className="font-mono text-[10px] font-semibold tracking-wider select-none">
              VIEW ↗
            </span>
          )}
          {state === "copy" && (
            <span className="font-mono text-[10px] font-semibold tracking-wider select-none">
              COPY
            </span>
          )}
          {state === "copied" && (
            <span className="font-mono text-[10px] font-semibold tracking-wider select-none">
              COPIED ✓
            </span>
          )}
        </div>
      </motion.div>
    </>
  );
}
