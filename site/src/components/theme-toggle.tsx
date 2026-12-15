// Colour switch — two swatches you can see before you pick:
//   Black  = logo #0D0D0D on #F9F9F9      Orange = logo #FF4A1A on #0D0D0D
// A segmented control (shadcn/ui tokens) with a sliding highlight (Motion).
import { motion } from "motion/react";
import { useId } from "react";
import { setTheme, useTheme, type Theme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

const OPTIONS: { value: Theme; label: string; bg: string; logo: string }[] = [
  { value: "base", label: "Black", bg: "#F9F9F9", logo: "#0D0D0D" },
  { value: "inverse", label: "Orange", bg: "#0D0D0D", logo: "#FF4A1A" },
];

export function Swatch({ bg, logo, className }: { bg: string; logo: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("grid size-5 shrink-0 place-items-center rounded-full ring-1 ring-black/15", className)}
      style={{ background: bg }}
    >
      <span className="size-2 rounded-full" style={{ background: logo }} />
    </span>
  );
}

export function ColorSwitch({ className, compact = false }: { className?: string; compact?: boolean }) {
  const { theme } = useTheme();
  const id = useId();
  return (
    <div
      role="radiogroup"
      aria-label="로고 컬러"
      className={cn("inline-flex items-center rounded-full border bg-card/70 p-1 backdrop-blur", className)}
    >
      {OPTIONS.map((o) => {
        const on = theme === o.value;
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={`${o.label} — 로고 ${o.logo}, 배경 ${o.bg}`}
            title={`${o.label}: 로고 ${o.logo} / 배경 ${o.bg}`}
            onClick={() => setTheme(o.value)}
            className={cn(
              "relative flex h-8 items-center gap-1.5 rounded-full text-xs font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring",
              compact ? "px-1.5" : "pl-1.5 pr-3",
              on ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {on && (
              <motion.span
                layoutId={`color-switch-${id}`}
                className="absolute inset-0 rounded-full bg-background shadow-sm ring-1 ring-border"
                transition={{ type: "spring", stiffness: 500, damping: 38 }}
              />
            )}
            <Swatch bg={o.bg} logo={o.logo} className="relative" />
            {!compact && <span className="relative">{o.label}</span>}
          </button>
        );
      })}
    </div>
  );
}
