import { useEffect } from "react";

interface ShortcutHandlers {
  onNavigate: (sectionId: string) => void;
  onToggleTheme: () => void;
  onOpenCommand: () => void;
}

export function useKeyboardShortcuts({
  onNavigate,
  onToggleTheme,
  onOpenCommand,
}: ShortcutHandlers) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd+K / Ctrl+K opens command palette anywhere
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenCommand();
        return;
      }

      // Ignore single-key shortcuts if modifiers are held or user is typing / inside a dialog
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable ||
          target.closest("[role='dialog']"))
      ) {
        return;
      }

      if (e.key.toLowerCase() === "t") {
        e.preventDefault();
        onToggleTheme();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onNavigate, onToggleTheme, onOpenCommand]);
}
