import { motion } from "motion/react";
import { STACK } from "@/data/portfolio";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function Stack() {
  return (
    <section id="stack" className="scroll-mt-20 py-14 sm:py-16">
      <div className="mb-8 space-y-1">
        <div className="flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
          <span>my stack</span>
          <kbd className="opacity-60">[S]</kbd>
        </div>
        <h2 className="text-xl font-medium tracking-[-0.03em] text-foreground sm:text-2xl">
          tools i build with
        </h2>
      </div>

      <div className="divide-y divide-border border-y border-border">
        {STACK.map((row, idx) => (
          <motion.div
            key={row.category}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.3, delay: idx * 0.04 }}
            className="grid grid-cols-1 gap-3 py-4 sm:grid-cols-[160px_1fr] sm:items-baseline sm:gap-5"
          >
            <h3 className="font-mono text-xs text-muted-foreground">
              {row.category.toLowerCase()}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {row.items.map((item) => (
                <Tooltip key={item.name}>
                  <TooltipTrigger
                    data-cursor="pointer"
                    className="rounded border border-border bg-card px-2 py-0.5 font-mono text-[11px] text-foreground transition-colors hover:border-foreground/40 hover:bg-secondary"
                  >
                    {item.name}
                  </TooltipTrigger>
                  <TooltipContent
                    sideOffset={6}
                    className="border border-border bg-foreground font-mono text-[11px] text-background"
                  >
                    {item.note}
                  </TooltipContent>
                </Tooltip>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
