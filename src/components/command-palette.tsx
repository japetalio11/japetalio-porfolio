import { Command } from "cmdk";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  EnvelopeSimple,
  FileArrowDown,
  FolderSimple,
  Moon,
  Stack,
  Sun,
  Trophy,
} from "@phosphor-icons/react";
import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { SITE_META } from "@/data/portfolio";
import { useTheme } from "@/components/theme-provider";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (sectionId: string) => void;
}

export function CommandPalette({ open, onOpenChange, onNavigate }: CommandPaletteProps) {
  const { theme, toggleTheme } = useTheme();
  const [copied, setCopied] = useState(false);

  const runAndClose = (fn: () => void) => {
    fn();
    onOpenChange(false);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_META.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden border border-border bg-card p-0 shadow-none sm:max-w-lg">
        <DialogTitle className="sr-only">Command Palette</DialogTitle>
        <Command className="flex flex-col bg-card text-foreground">
          <div className="flex items-center border-b border-border px-4">
            <span className="mr-2 font-mono text-micro text-[#FFB173]">&gt;</span>
            <Command.Input
              placeholder="Jump to section, toggle theme, copy email..."
              className="h-12 w-full bg-transparent text-body text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <kbd className="hidden rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-block">
              ESC
            </kbd>
          </div>
          <Command.List className="max-h-80 overflow-y-auto p-2">
            <Command.Empty className="py-8 text-center font-mono text-micro text-muted-foreground">
              No matching commands.
            </Command.Empty>

            <Command.Group
              heading="Navigation"
              className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-muted-foreground"
            >
              <Command.Item
                onSelect={() => runAndClose(() => onNavigate("experience"))}
                className="flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 text-body aria-selected:bg-secondary"
              >
                <span className="flex items-center gap-2.5">
                  <Briefcase size={15} weight="duotone" className="text-[#FFB173]" />
                  Experience
                </span>
                <kbd className="font-mono text-[11px] text-muted-foreground">[E]</kbd>
              </Command.Item>
              <Command.Item
                onSelect={() => runAndClose(() => onNavigate("work"))}
                className="flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 text-body aria-selected:bg-secondary"
              >
                <span className="flex items-center gap-2.5">
                  <FolderSimple size={15} weight="duotone" className="text-[#FF6766]" />
                  Selected Work
                </span>
                <kbd className="font-mono text-[11px] text-muted-foreground">[W]</kbd>
              </Command.Item>
              <Command.Item
                onSelect={() => runAndClose(() => onNavigate("stack"))}
                className="flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 text-body aria-selected:bg-secondary"
              >
                <span className="flex items-center gap-2.5">
                  <Stack size={15} weight="duotone" className="text-[#FFE3B3]" />
                  My Stack
                </span>
                <kbd className="font-mono text-[11px] text-muted-foreground">[S]</kbd>
              </Command.Item>
              <Command.Item
                onSelect={() => runAndClose(() => onNavigate("awards"))}
                className="flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 text-body aria-selected:bg-secondary"
              >
                <span className="flex items-center gap-2.5">
                  <Trophy size={15} weight="duotone" className="text-[#FFB173]" />
                  Education &amp; Awards
                </span>
                <kbd className="font-mono text-[11px] text-muted-foreground">[A]</kbd>
              </Command.Item>
              <Command.Item
                onSelect={() => runAndClose(() => onNavigate("contact"))}
                className="flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 text-body aria-selected:bg-secondary"
              >
                <span className="flex items-center gap-2.5">
                  <EnvelopeSimple size={15} weight="duotone" className="text-[#FF6766]" />
                  Contact
                </span>
                <kbd className="font-mono text-[11px] text-muted-foreground">[C]</kbd>
              </Command.Item>
            </Command.Group>

            <Command.Separator className="my-1.5 h-px bg-border" />

            <Command.Group
              heading="Actions"
              className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:font-mono [&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-muted-foreground"
            >
              <Command.Item
                onSelect={() => handleCopyEmail()}
                className="flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 text-body aria-selected:bg-secondary"
              >
                <span className="flex items-center gap-2.5">
                  {copied ? (
                    <Check size={15} weight="bold" className="text-[#10B981]" />
                  ) : (
                    <Copy size={15} weight="duotone" className="text-muted-foreground" />
                  )}
                  {copied ? "Email copied to clipboard" : `Copy ${SITE_META.email}`}
                </span>
                <span className="font-mono text-[11px] text-muted-foreground">EMAIL</span>
              </Command.Item>
              <Command.Item
                onSelect={() => runAndClose(toggleTheme)}
                className="flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 text-body aria-selected:bg-secondary"
              >
                <span className="flex items-center gap-2.5">
                  {theme === "marple" ? (
                    <Sun size={15} weight="duotone" className="text-[var(--accent-3)]" />
                  ) : (
                    <Moon size={15} weight="duotone" className="text-[var(--accent-3)]" />
                  )}
                  Switch to {theme === "marple" ? "Forest" : "Marple"} Theme
                </span>
                <kbd className="font-mono text-[11px] text-muted-foreground">[T]</kbd>
              </Command.Item>
              <Command.Item
                onSelect={() =>
                  runAndClose(() => {
                    window.open(SITE_META.cvPath, "_blank", "noopener,noreferrer");
                  })
                }
                className="flex cursor-pointer items-center justify-between rounded-md px-2.5 py-2 text-body aria-selected:bg-secondary"
              >
                <span className="flex items-center gap-2.5">
                  <FileArrowDown size={15} weight="duotone" className="text-[#FFE3B3]" />
                  Download CV (PDF)
                </span>
                <ArrowUpRight size={14} weight="bold" className="text-muted-foreground" />
              </Command.Item>
            </Command.Group>
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
