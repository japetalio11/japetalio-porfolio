import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useScroll, useSpring, useTransform } from "motion/react";

/**
 * Top Marple gradient scroll progress bar.
 */
export function ScrollEffects() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-[60] h-[2px] bg-transparent"
    >
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
        className="h-full w-full bg-gradient-to-r from-[#CA2851] via-[#FF6766] via-60% to-[#FFE3B3]"
      />
    </div>
  );
}

/**
 * Continuous scroll-driven section transition:
 * smoothly interpolates opacity, vertical lift, scale, and subtle focus as each section enters.
 */
export function ScrollReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 92%", "start 55%"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 28, mass: 0.4 });
  const opacity = useTransform(smooth, [0, 1], [0.15, 1]);
  const y = useTransform(smooth, [0, 1], [36, 0]);
  const scale = useTransform(smooth, [0, 1], [0.97, 1]);

  return (
    <motion.div ref={ref} style={{ opacity, y, scale }}>
      {children}
    </motion.div>
  );
}

/**
 * Animated horizontal hairline divider that draws itself from left to right on scroll.
 */
export function ScrollDivider() {
  return (
    <motion.hr
      initial={{ scaleX: 0, opacity: 0 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "0% 50%" }}
      className="border-border/70"
    />
  );
}

/**
 * Scroll-triggered typewriter title with a blinking Marple cursor.
 */
export function TypingTitle({
  text,
  className = "text-heading font-semibold tracking-[-0.03em] text-foreground",
  speedMs = 36,
}: {
  text: string;
  className?: string;
  speedMs?: number;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: false, margin: "-60px" });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) {
      setCount(0);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length);
      return;
    }

    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setCount(i);
      if (i >= text.length) {
        window.clearInterval(id);
      }
    }, speedMs);

    return () => window.clearInterval(id);
  }, [inView, text, speedMs]);

  const done = count >= text.length;

  return (
    <h2 ref={ref} className={className} aria-label={text}>
      <span>{text.slice(0, count)}</span>
      {!done && (
        <span
          aria-hidden="true"
          className="ml-0.5 inline-block h-[0.85em] w-[2px] translate-y-[0.08em] animate-pulse bg-[#FFB173]"
        />
      )}
    </h2>
  );
}

/**
 * Animated highlighter-pen marker swipe behind emphasized description phrases.
 */
export function MarkerHighlight({
  children,
  color = "rgba(255, 177, 115, 0.22)",
}: {
  children: ReactNode;
  color?: string;
}) {
  return (
    <span className="relative inline-block px-1 font-medium text-foreground">
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: false, margin: "-40px" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ backgroundColor: color, transformOrigin: "0% 50%" }}
        className="pointer-events-none absolute inset-x-0 bottom-0.5 top-0.5 -z-10 -rotate-[0.6deg] rounded-[2px]"
      />
      {children}
    </span>
  );
}

/**
 * Odometer-style vertical rolling number counter that re-rolls when scrolled into view.
 */
export function RollingNumber({
  target,
  suffix = "",
  delay = 0,
}: {
  target: number;
  suffix?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: false, margin: "-40px" });
  const digits = Array.from({ length: target + 1 }, (_, i) => i);

  return (
    <span ref={ref} className="inline-flex items-baseline overflow-hidden leading-none">
      <span className="relative inline-block h-[1em] overflow-hidden">
        <motion.span
          initial={{ y: "0%" }}
          animate={{ y: inView ? `-${(target / digits.length) * 100}%` : "0%" }}
          transition={{
            duration: 0.85,
            delay,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="flex flex-col"
        >
          {digits.map((n) => (
            <span key={n} className="block h-[1em] leading-none">
              {n}
            </span>
          ))}
        </motion.span>
      </span>
      {suffix && <span className="text-[#FFB173]">{suffix}</span>}
    </span>
  );
}
