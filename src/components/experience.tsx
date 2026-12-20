import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Asterisk, CaretDown } from "@phosphor-icons/react";
import { EXPERIENCE } from "@/data/portfolio";
import { TypingTitle } from "@/components/scroll-effects";

type ViewMode = "list" | "timeline";

export function Experience() {
  const [view, setView] = useState<ViewMode>("list");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="experience" className="scroll-mt-20 py-10 sm:py-12">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-1">
          <div className="font-mono text-micro uppercase tracking-widest text-muted-foreground">
            experience
          </div>
          <TypingTitle text="where i have worked" />
        </div>

        {/* "try this" handwritten annotation + segmented toggle */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1 text-[#FFB173] sm:inline-flex">
            <span className="font-serif text-xl italic leading-none">try this</span>
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true">
              <path
                d="M2 3C8 3 14 6 18 12M18 12L13 11M18 12L18 7"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div
            role="tablist"
            aria-label="Experience view mode"
            style={{ boxShadow: "3px 3px 0px #CA2851" }}
            className="inline-flex w-fit items-center rounded-none border-[1.5px] border-foreground bg-card p-1"
          >
            {(["list", "timeline"] as const).map((mode) => {
              const active = view === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-cursor="pointer"
                  onClick={() => setView(mode)}
                  className={[
                    "relative rounded-none px-3.5 py-1 font-mono text-micro transition-colors duration-150",
                    active ? "text-[#1D1B1A]" : "text-muted-foreground hover:text-foreground",
                  ].join(" ")}
                >
                  {active && (
                    <motion.span
                      layoutId="experience-view-pill"
                      transition={{ type: "spring", stiffness: 500, damping: 35 }}
                      className="absolute inset-0 rounded-none bg-[#FFE3B3]"
                    />
                  )}
                  <span className="relative z-10">{mode}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {view === "list" ? (
          <motion.div
            key="experience-list"
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative space-y-4"
          >
          {EXPERIENCE.map((item, idx) => {
            const isOpen = expandedId === item.id;
            return (
              <div key={item.id} className="relative">
                <button
                  type="button"
                  data-cursor="pointer"
                  onClick={() => setExpandedId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="group flex w-full items-center gap-4 rounded-xl py-2 pr-3 text-left transition-colors duration-200 hover:bg-card/60"
                >
                  <div
                    style={{
                      boxShadow: idx === 0 ? "3px 3px 0px #FFB173" : "3px 3px 0px #CA2851",
                    }}
                    className="relative z-10 h-11 w-11 shrink-0 rounded-none border-[1.5px] border-foreground bg-card transition-transform duration-200 group-hover:-translate-y-0.5"
                  >
                    <img
                      src={idx === 0 ? "/logos/southfound.png" : "/logos/unite.png"}
                      alt={item.company}
                      className="h-full w-full rounded-none object-cover"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-1 sm:flex-row sm:items-center">
                    <div className="min-w-0">
                      <h3 className="truncate text-lg font-semibold text-foreground">
                        {item.company}
                      </h3>
                      <p className="truncate text-sm text-muted-foreground">{item.role}</p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5 font-mono text-sm text-muted-foreground tabular-nums">
                      <span>{item.period.toLowerCase()}</span>
                      <CaretDown
                        size={13}
                        weight="bold"
                        className={[
                          "transition-transform duration-300 ease-out",
                          isOpen ? "rotate-180 text-[#FFB173]" : "opacity-60 group-hover:opacity-100",
                        ].join(" ")}
                      />
                    </div>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <motion.div
                        initial={{ y: -6, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -4, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="pt-2 pb-4 pl-[60px] pr-4"
                      >
                        <p
                          data-cursor="text"
                          className="text-body leading-relaxed text-muted-foreground"
                        >
                          {item.summary}
                        </p>
                        <ul className="mt-3 space-y-2 text-body leading-relaxed text-muted-foreground">
                          {item.highlights.map((h, i) => (
                            <motion.li
                              key={i}
                              initial={{ opacity: 0, x: -6 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ duration: 0.25, delay: 0.06 + i * 0.06 }}
                              className="flex items-start gap-2.5"
                            >
                              <Asterisk
                                size={12}
                                weight="bold"
                                className="mt-1.5 shrink-0 text-[#FFB173]"
                              />
                              <span>{h}</span>
                            </motion.li>
                          ))}
                        </ul>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
          </motion.div>
        ) : (
          <motion.div
            key="experience-timeline"
            initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(4px)" }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8 pt-1"
          >
          {EXPERIENCE.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 gap-2 sm:grid-cols-[135px_1fr] sm:gap-6"
            >
              {/* Left: clean date column */}
              <div className="font-mono text-sm text-muted-foreground tabular-nums sm:pt-1">
                {item.period.toLowerCase()}
              </div>

              {/* Right: logo + company + concise summary */}
              <div className="relative">

                <div className="flex items-center gap-3">
                  <img
                    src={idx === 0 ? "/logos/southfound.png" : "/logos/unite.png"}
                    alt={item.company}
                    style={{
                      boxShadow: idx === 0 ? "2px 2px 0px #FFB173" : "2px 2px 0px #CA2851",
                    }}
                    className="h-7 w-7 shrink-0 rounded-none border border-foreground object-cover"
                  />
                  <h3 className="text-lg font-semibold text-foreground">{item.company}</h3>
                </div>

                <p className="mt-1.5 font-mono text-sm text-muted-foreground">
                  {item.role} · {item.location.toLowerCase()}
                </p>

                <p
                  data-cursor="text"
                  className="mt-2.5 text-body leading-relaxed text-muted-foreground"
                >
                  {item.summary}
                </p>
              </div>
            </motion.article>
          ))}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
