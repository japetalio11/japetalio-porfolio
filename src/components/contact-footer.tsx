import { useState } from "react";
import { ArrowUpRight, Check } from "@phosphor-icons/react";
import { SITE_META } from "@/data/portfolio";
import { PixelTrack } from "@/components/pixel-art";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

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
    <footer id="contact" className="scroll-mt-20 pt-10 pb-24">
      {/* Centered closing CTA above 8-bit animation */}
      <div className="mb-10 flex flex-col items-center text-center">
        <h2 className="max-w-lg text-heading font-semibold tracking-[-0.03em] text-foreground">
          have a product or something in mind?{" "}
          <span className="font-serif font-normal italic text-[var(--accent-3)]">
            let’s connect
          </span>
        </h2>

        <button
          type="button"
          data-cursor="copy"
          data-cursor-copied={copied ? "true" : "false"}
          onClick={handleCopyEmail}
          style={{ boxShadow: "3px 3px 0px var(--accent-1)" }}
          className="mt-5 inline-flex h-11 items-center gap-2 rounded-none border-[1.5px] border-foreground bg-[var(--accent-4)] px-6 font-mono text-body font-medium text-[#0B0A0A] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-[var(--accent-3)]"
        >
          {copied ? (
            <>
              <Check size={15} weight="bold" className="text-[#10B981]" />
              <span>copied email</span>
            </>
          ) : (
            <>
              <span>get in touch</span>
              <ArrowUpRight size={15} weight="bold" />
            </>
          )}
        </button>
      </div>

      {/* Large 8-bit animation banner in footer */}
      <PixelTrack />

      {/* Simplified minimal footer row */}
      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="font-mono text-micro text-muted-foreground">
          © 2026 Joseph Angelo Petalio
        </div>

        <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <button
            type="button"
            data-cursor="copy"
            data-cursor-copied={copied ? "true" : "false"}
            onClick={handleCopyEmail}
            className="link-underline gap-1.5 font-mono text-micro text-foreground transition-colors hover:text-[#FFE3B3]"
          >
            {copied && <Check size={12} weight="bold" className="text-[#10B981]" />}
            <span>{copied ? "copied email" : SITE_META.email}</span>
          </button>

          <a
            href="https://www.linkedin.com/in/japetalio"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            className="link-underline gap-1 font-mono text-micro text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>linkedin</span>
            <ArrowUpRight size={12} weight="bold" />
          </a>

          <a
            href={SITE_META.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="pointer"
            className="link-underline gap-1 font-mono text-micro text-muted-foreground transition-colors hover:text-foreground"
          >
            <span>cv</span>
            <ArrowUpRight size={12} weight="bold" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
