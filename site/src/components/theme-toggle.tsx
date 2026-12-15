// Colour swap button (shadcn/ui Button) — base ⇄ inverse
import { Contrast } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggle } = useTheme();
  const inverse = theme === "inverse";
  return (
    <Button
      variant="outline"
      size="icon-lg"
      onClick={toggle}
      aria-pressed={inverse}
      aria-label="컬러 전환"
      title="컬러 전환"
      className={cn("size-10 rounded-full bg-transparent", className)}
    >
      <Contrast className={cn("size-4 transition-transform duration-300", inverse && "rotate-180")} />
    </Button>
  );
}
