import type { ReactNode } from "react";

interface SectionHeaderProps {
  title: string;
  shortcut: string;
  rightSlot?: ReactNode;
}

export function SectionHeader({ title, shortcut, rightSlot }: SectionHeaderProps) {
  return (
    <div className="mb-10 flex items-center justify-between gap-4">
      <div className="flex items-baseline gap-2.5">
        <h2 className="text-sm font-medium tracking-tight text-foreground">{title}</h2>
        <kbd className="font-mono text-xs text-muted-foreground tabular-nums">[{shortcut}]</kbd>
      </div>
      {rightSlot && <div>{rightSlot}</div>}
    </div>
  );
}
