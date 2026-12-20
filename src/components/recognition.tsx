import { useState } from "react";
import { motion } from "motion/react";
import { ArrowCounterClockwise } from "@phosphor-icons/react";
import { AWARDS, CERTIFICATIONS } from "@/data/portfolio";
import { TypingTitle } from "@/components/scroll-effects";

/**
 * Map award titles to photos in `public/awards/`.
 */
const AWARD_IMAGES: Record<string, string> = {
  "3rd Runner Up — Regional Philippine Startup Challenge XI": "/awards/psc-xi.jpg",
  "1st Place — Sparklab Hackathon": "/awards/sparklab.jpg",
};

export function Recognition() {
  const [fallen, setFallen] = useState<Record<string, { dir: number; rot: number }>>({});
  const fallenCount = Object.keys(fallen).length;

  const dropBlock = (title: string, idx: number, dirHint = 0) => {
    setFallen((prev) => {
      if (prev[title]) return prev;
      const dir = dirHint !== 0 ? Math.sign(dirHint) : idx % 2 === 0 ? -1 : 1;
      return {
        ...prev,
        [title]: { dir, rot: dir * (18 + (idx % 4) * 9) },
      };
    });
  };

  return (
    <>
      {/* Separate Section 1: Honors & Awards */}
      <section id="awards" className="scroll-mt-20 py-12 sm:py-14">
        <div className="mb-8 space-y-1.5">
          <div className="font-mono text-micro uppercase tracking-widest text-muted-foreground">
            honors &amp; awards
          </div>
          <TypingTitle text="recognition & milestones" />
        </div>

        <div className="divide-y divide-border border-y border-border">
          {(() => {
            let imgOrder = 0;
            return AWARDS.map((item, idx) => {
              const imgSrc = AWARD_IMAGES[item.title];
              const side: "left" | "right" = imgSrc ? (imgOrder++ % 2 === 0 ? "left" : "right") : "right";
              const isLeft = side === "left";

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, margin: "-60px" }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="relative grid grid-cols-1 gap-1.5 py-5 sm:grid-cols-[120px_1fr_auto] sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono text-micro text-[#FFB173] tabular-nums">
                    {item.date}
                  </span>
                  <span className="text-body font-medium text-foreground">{item.title}</span>
                  <span className="font-mono text-micro text-muted-foreground sm:text-right">
                    {item.organization}
                  </span>

                  {/* Always-visible scroll-animated arrow + floating photo alternating left / right */}
                  {imgSrc && (
                    <motion.div
                      initial={{ opacity: 0, x: isLeft ? 16 : -16, scale: 0.92 }}
                      whileInView={{ opacity: 1, x: 0, scale: 1 }}
                      viewport={{ once: false, margin: "-60px" }}
                      transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className={[
                        "pointer-events-none absolute top-1/2 z-20 hidden -translate-y-1/2 items-center gap-2 hover:z-50 xl:flex",
                        isLeft ? "right-full mr-3 flex-row-reverse" : "left-full ml-3 flex-row",
                      ].join(" ")}
                    >
                      <svg
                        width="38"
                        height="22"
                        viewBox="0 0 38 22"
                        fill="none"
                        className={[
                          "shrink-0 text-[#FFB173]",
                          isLeft ? "-scale-x-100" : "",
                        ].join(" ")}
                        aria-hidden="true"
                      >
                        <motion.path
                          d="M2 14C12 14 22 6 35 10M35 10L29 6M35 10L30 15"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          whileInView={{ pathLength: 1 }}
                          viewport={{ once: false, margin: "-60px" }}
                          transition={{ duration: 0.5, delay: 0.15, ease: "easeOut" }}
                        />
                      </svg>

                      <div
                        data-cursor="pointer"
                        className={[
                          "pointer-events-auto relative w-60 shrink-0 rounded-none bg-[#F5EFE8] p-2 pb-7 shadow-[0_18px_40px_rgba(0,0,0,0.65)] transition-all duration-300 ease-out hover:z-50 hover:scale-[1.75] hover:rotate-0 hover:shadow-[0_28px_64px_rgba(0,0,0,0.85)]",
                          isLeft
                            ? "-rotate-2 origin-right hover:translate-x-28"
                            : "rotate-2 origin-left hover:-translate-x-28",
                        ].join(" ")}
                      >
                        <img
                          src={imgSrc}
                          alt={item.title}
                          className="aspect-video w-full rounded-none object-cover"
                        />
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            });
          })()}
        </div>
      </section>

      {/* Separate Section 2: Certifications — interactive Jenga pull-and-fall */}
      <section id="certifications" className="scroll-mt-20 py-10 sm:py-12">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 font-mono text-micro uppercase tracking-widest text-muted-foreground">
              <span>certifications</span>
              <span className="opacity-50">· pull a block</span>
            </div>
            <TypingTitle text="programs & credentials" />
          </div>

          {fallenCount > 0 && (
            <button
              type="button"
              data-cursor="pointer"
              onClick={() => setFallen({})}
              className="link-underline inline-flex items-center gap-1.5 font-mono text-micro text-[var(--accent-3)] transition-colors hover:text-[var(--accent-4)]"
            >
              <ArrowCounterClockwise size={13} weight="bold" />
              <span>reset stack</span>
            </button>
          )}
        </div>

        <div className="flex min-h-[120px] flex-wrap gap-3.5 pt-1">
          {CERTIFICATIONS.map((cert, idx) => {
            const tilts = [-1.5, 1.8, -2, 1.2, -1.2, 2, -0.8];
            const shadows = ["#CA2851", "#FF6766", "#FFB173"];
            const tilt = tilts[idx % tilts.length];
            const shadowColor = shadows[idx % shadows.length];
            const dropState = fallen[cert.title];
            const wobble = !dropState && fallenCount >= 2 ? (idx % 2 === 0 ? 1.2 : -1.2) : 0;

            return (
              <motion.div
                key={cert.title}
                drag={!dropState}
                dragElastic={0.4}
                dragSnapToOrigin
                onDragEnd={(_, info) => {
                  const dist = Math.hypot(info.offset.x, info.offset.y);
                  if (dist > 32) {
                    dropBlock(cert.title, idx, info.offset.x);
                  }
                }}
                onClick={() => {
                  if (!dropState) dropBlock(cert.title, idx);
                }}
                initial={{ opacity: 0, y: 8, rotate: tilt }}
                animate={
                  dropState
                    ? {
                        y: 340,
                        x: dropState.dir * 48,
                        rotate: dropState.rot,
                        opacity: 0,
                      }
                    : {
                        opacity: 1,
                        y: 0,
                        x: 0,
                        rotate: tilt + wobble,
                      }
                }
                whileHover={!dropState ? { rotate: 0, y: -3, scale: 1.03 } : undefined}
                whileDrag={{ scale: 1.06, zIndex: 40, cursor: "grabbing" }}
                transition={
                  dropState
                    ? { duration: 0.65, ease: [0.55, 0.055, 0.675, 0.19] }
                    : { type: "spring", stiffness: 320, damping: 24 }
                }
                style={{ boxShadow: `3px 3px 0px ${shadowColor}` }}
                className={[
                  "inline-flex cursor-grab items-center gap-1.5 rounded-none border-[1.5px] border-foreground bg-card px-3.5 py-2 font-mono text-micro text-foreground select-none active:cursor-grabbing",
                  dropState ? "pointer-events-none" : "",
                ].join(" ")}
              >
                <span>{cert.title}</span>
                <span className="text-muted-foreground">· {cert.issuer}</span>
              </motion.div>
            );
          })}
        </div>
      </section>
    </>
  );
}
