import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function IntroPreloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(false);
      return;
    }

    const timer = window.setTimeout(() => setVisible(false), 1450);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-[#0B0A0A]"
        >
          {/* Big geometric logo with animated line strikes */}
          <motion.svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 100 100"
            fill="none"
            className="h-40 w-40 sm:h-48 sm:w-48"
            initial={{ scale: 0.94, opacity: 1 }}
            exit={{ scale: 1.06, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* 1. Outer square frame strike */}
            <motion.rect
              x="7"
              y="7"
              width="86"
              height="86"
              stroke="#F5EFE8"
              strokeWidth="14"
              strokeLinecap="square"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.65, ease: [0.65, 0, 0.35, 1] }}
            />

            {/* 2. Center vertical bar strike */}
            <motion.line
              x1="50"
              y1="14"
              x2="50"
              y2="72"
              stroke="#F5EFE8"
              strokeWidth="14"
              strokeLinecap="butt"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.35, delay: 0.45, ease: [0.65, 0, 0.35, 1] }}
            />

            {/* 3. Diagonal slash strike */}
            <motion.line
              x1="14"
              y1="86"
              x2="86"
              y2="14"
              stroke="#F5EFE8"
              strokeWidth="14"
              strokeLinecap="butt"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.38, delay: 0.72, ease: [0.65, 0, 0.35, 1] }}
            />
          </motion.svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
