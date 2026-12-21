import { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Cpu,
  LinkedinLogo,
  Moon,
  PenNib,
  Sun,
  TerminalWindow,
} from "@phosphor-icons/react";
import { SITE_META } from "@/data/portfolio";
import { PixelCoffee } from "@/components/pixel-art";
import { MarkerHighlight, RollingNumber } from "@/components/scroll-effects";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

function formatPHT(date: Date): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Manila",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

const STATS = [
  { target: 6, suffix: "+", label: "systems shipped" },
  { target: 2, suffix: "", label: "active roles" },
  { target: 4, suffix: "", label: "honors & awards" },
  { target: 7, suffix: "", label: "certifications" },
];

const STACK_LOGOS = [
  {
    label: "React",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg",
  },
  {
    label: "TypeScript",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg",
  },
  {
    label: "Next.js",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg",
    invertDark: true,
  },
  {
    label: "Tailwind CSS",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
  },
  {
    label: "Node.js",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg",
  },
  {
    label: "PostgreSQL",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg",
  },
  {
    label: "Supabase",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/supabase/supabase-original.svg",
  },
  {
    label: "Docker",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg",
  },
  {
    label: "Arch Linux",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/archlinux/archlinux-original.svg",
  },
  {
    label: "Figma",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg",
  },
];

export function Hero() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState<string>(() => formatPHT(new Date()));

  useEffect(() => {
    const id = window.setInterval(() => setTime(formatPHT(new Date())), 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      window.dispatchEvent(new CustomEvent("cursor:copied"));
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <section id="top" className="pt-32 pb-12 sm:pt-36 sm:pb-14">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-7"
      >
        {/* Large Display Name + handwritten curved-arrow annotation */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <img
            src="/avatar-sticker.png"
            alt="Joseph Angelo Petalio"
            className="h-40 w-40 shrink-0 object-contain drop-shadow-[0_12px_28px_rgba(0,0,0,0.6)] transition-transform duration-200 hover:-rotate-3 hover:scale-105 sm:h-52 sm:w-52"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
              <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-foreground sm:text-5xl">
                joseph{" "}
                <span className="font-serif font-normal italic tracking-normal text-[#FFB173]">
                  angelo
                </span>{" "}
                petalio
              </h1>
              <div className="inline-flex items-center gap-1.5 text-[#FFB173]">
                <svg
                  width="32"
                  height="18"
                  viewBox="0 0 34 18"
                  fill="none"
                  className="hidden sm:inline-block"
                  aria-hidden="true"
                >
                  <path
                    d="M32 10C24 4 14 4 4 11M4 11L9 13M4 11L6 6"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="font-serif text-2xl italic tracking-normal sm:text-3xl">
                  or just joey
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Larger artistic bio with inline Phosphor icons */}
        <p
          data-cursor="text"
          className="max-w-2xl text-body leading-[1.6] text-muted-foreground sm:text-[21px]"
        >
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <PenNib size={18} weight="duotone" className="text-[#FF6766]" />
            product developer
          </span>
          ,{" "}
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <TerminalWindow size={18} weight="duotone" className="text-[#FFB173]" />
            full stack engineer
          </span>{" "}
          and{" "}
          <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
            <Cpu size={18} weight="duotone" className="text-[#FFE3B3]" />
            systems builder
          </span>
          . i build{" "}
          <MarkerHighlight color="rgba(255, 177, 115, 0.22)">
            calm, performant web systems
          </MarkerHighlight>{" "}
          by{" "}
          <span className="inline-flex items-center gap-1 font-medium text-foreground">
            <Sun size={18} weight="duotone" className="text-[#FFB173]" />
            day
          </span>{" "}
          at{" "}
          <MarkerHighlight color="rgba(202, 40, 81, 0.26)">
            southfound &amp; unite
          </MarkerHighlight>
          , and{" "}
          <span className="relative inline-block">
            <MarkerHighlight color="rgba(255, 103, 102, 0.22)">self-host linux</MarkerHighlight>
            <span className="pointer-events-none absolute -bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-1 whitespace-nowrap text-[#FFB173] sm:inline-flex">
              <svg width="20" height="16" viewBox="0 0 20 16" fill="none" aria-hidden="true">
                <path
                  d="M2 14C6 12 10 8 11 2M11 2L7 5M11 2L14 6"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-serif text-xl italic leading-none">i use arch btw</span>
            </span>
          </span>{" "}
          by{" "}
          <span className="inline-flex items-center gap-1 font-medium text-foreground">
            <Moon size={18} weight="duotone" className="text-[#FFE3B3]" />
            night
          </span>
          .
        </p>

        {/* Live local clock + 8-bit steaming pixel coffee */}
        <div className="flex items-center gap-2 font-mono text-micro text-muted-foreground tabular-nums">
          <PixelCoffee />
          <span>
            Pili, Philippines · <span className="text-[#FFE3B3]">{time}</span> PHT
          </span>
        </div>

        {/* Primary CTAs + curved arrow "i actually reply" */}
        <div className="flex flex-wrap items-center gap-4 pt-1">
          <a
            href={SITE_META.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            style={{ boxShadow: "3px 3px 0px #CA2851" }}
            className="inline-flex h-11 items-center gap-2 rounded-none border-[1.5px] border-foreground bg-[#FFE3B3] px-5 font-mono text-body font-medium text-[#1D1B1A] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[#FFB173]"
          >
            <span>download cv</span>
            <ArrowUpRight size={15} weight="bold" />
          </a>

          <Tooltip>
            <TooltipTrigger
              render={
                <a
                  href="https://www.linkedin.com/in/japetalio"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  data-cursor="pointer"
                  style={{ boxShadow: "3px 3px 0px var(--accent-1)" }}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-none border-[1.5px] border-foreground bg-card text-foreground transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[var(--accent-4)] hover:text-[#1D1B1A]"
                />
              }
            >
              <LinkedinLogo size={20} weight="fill" />
            </TooltipTrigger>
            <TooltipContent sideOffset={6}>LinkedIn</TooltipContent>
          </Tooltip>

          <button
            type="button"
            data-cursor="copy"
            data-cursor-copied={copied ? "true" : "false"}
            onClick={handleCopyEmail}
            className="link-underline gap-2 py-1 font-mono text-body text-foreground/90 transition-colors hover:text-[#FFE3B3]"
          >
            {copied ? (
              <>
                <Check size={15} weight="bold" className="text-[#10B981]" />
                <span>copied email</span>
              </>
            ) : (
              <>
                <Copy size={15} weight="duotone" className="text-muted-foreground" />
                <span>{SITE_META.email}</span>
              </>
            )}
          </button>

          <div className="hidden items-center gap-1 text-[#FFB173] sm:inline-flex">
            <span className="font-serif text-xl italic leading-none">i actually reply</span>
            <svg width="24" height="18" viewBox="0 0 24 18" fill="none" aria-hidden="true">
              <path
                d="M2 4C9 4 15 8 18 15M18 15L13 13M18 15L20 10"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Condensed "my stack" actual brand logos (no enclosing cards) */}
        <div id="stack" className="scroll-mt-20 space-y-2.5 pt-24 sm:pt-28">
          <div className="font-serif text-xl italic text-muted-foreground">my stack</div>
          <div className="flex flex-wrap items-center gap-4">
            {STACK_LOGOS.map(({ label, src, invertDark }) => (
              <Tooltip key={label}>
                <TooltipTrigger
                  data-cursor="pointer"
                  className="inline-flex items-center justify-center transition-transform duration-200 hover:-translate-y-0.5 hover:scale-115"
                >
                  <img
                    src={src}
                    alt={label}
                    className={[
                      "h-6 w-6 object-contain opacity-90 transition-all duration-200 hover:opacity-100",
                      invertDark ? "dark:invert" : "",
                    ].join(" ")}
                  />
                </TooltipTrigger>
                <TooltipContent
                  sideOffset={6}
                  className="border border-border bg-[#FFE3B3] font-mono text-[11px] font-medium text-[#1D1B1A]"
                >
                  {label}
                </TooltipContent>
              </Tooltip>
            ))}

            <span className="ml-1 font-serif text-xl italic text-muted-foreground select-none">
              + more
            </span>
          </div>
        </div>

        {/* Large 4-column builder stats strip spanning flush left to right */}
        <div className="grid grid-cols-2 gap-6 border-y border-border py-8 sm:flex sm:items-center sm:justify-between">
          {STATS.map((stat, idx) => (
            <div key={stat.label} className="space-y-1.5">
              <div className="text-5xl font-semibold tracking-tight text-foreground tabular-nums sm:text-6xl">
                <RollingNumber target={stat.target} suffix={stat.suffix} delay={idx * 0.08} />
              </div>
              <div className="font-mono text-micro text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
