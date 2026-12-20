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
    <footer id="contact" className="scroll-mt-20 pt-8 pb-24">
      {/* Large 8-bit animation banner in footer */}
      <PixelTrack />

      {/* Simplified minimal footer row */}
      <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="font-mono text-micro text-muted-foreground">
          © 2026 joseph angelo petalio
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

          {SITE_META.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="pointer"
              className="link-underline gap-1 font-mono text-micro text-muted-foreground transition-colors hover:text-foreground"
            >
              <span>{social.label.toLowerCase()}</span>
              <ArrowUpRight size={12} weight="bold" />
            </a>
          ))}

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
