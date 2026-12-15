import { Badge } from "@/components/ui/badge";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { DesignCards, type Design } from "@/components/design-cards";

// paths are relative to the built page (repository root)
const DESIGNS: Design[] = [
  { no: "01", href: "concept-01/index.html", hint: "탭해서 터트려 보세요" },
  { no: "02", href: "concept-02/index.html", hint: "좌우로 끌어 흔들어 보세요" },
  { no: "03", href: "concept-03/index.html", hint: "끌어서 시선을 옮겨 보세요" },
];

// Aceternity UI — Dot Background (https://ui.aceternity.com/components/grid-and-dot-backgrounds),
// in ink on paper, fading out towards the bottom
function DotBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[70vh]">
      <div className="absolute inset-0 [background-image:radial-gradient(rgb(17_17_17/0.16)_1px,transparent_1px)] [background-size:18px_18px]" />
      <div className="absolute inset-0 bg-background [mask-image:radial-gradient(ellipse_at_top_left,transparent_15%,black_75%)]" />
    </div>
  );
}

export default function App() {
  return (
    <div className="relative min-h-dvh overflow-x-clip">
      <DotBackground />

      <header className="relative z-10 flex items-center justify-between px-5 pb-4 pt-[max(1.25rem,env(safe-area-inset-top))] md:px-10 md:pt-8">
        <span className="text-sm font-semibold tracking-tight">Honestly, Studio</span>
        <Badge variant="outline" className="tabular-nums">2026</Badge>
      </header>

      <main className="relative z-10 px-5 md:px-10">
        <section className="pb-10 pt-12 md:pb-16 md:pt-24">
          <h1 className="sr-only">Honestly, Studio 로고 디자인 시안</h1>
          <TextGenerateEffect
            words={"Honestly, Studio\n로고 디자인 시안"}
            className="whitespace-nowrap text-[clamp(2.25rem,10.2vw,8rem)] leading-[1.02] tracking-[-0.045em]"
            duration={0.6}
          />
        </section>

        <DesignCards designs={DESIGNS} />
      </main>

      <footer className="relative z-10 flex justify-between px-5 pb-[max(2rem,env(safe-area-inset-bottom))] pt-14 text-xs text-muted-foreground md:px-10">
        <span>© 2026 Honestly, Studio</span>
        <span className="tabular-nums">01 — 03</span>
      </footer>
    </div>
  );
}
