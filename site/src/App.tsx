import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { ColorSwitch } from "@/components/theme-toggle";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { DesignCards, type Design } from "@/components/design-cards";

// paths are relative to the built page (repository root)
const DESIGNS: Design[] = [
  {
    no: "01",
    href: "concept-01/index.html",
    hint: "탭해서 터트려 보세요",
    desc: "'솔직히' 라는 말이 가진 힘과, 그 말이 사용되는 상황을 폭발하는 에너지를 통해 표현했습니다.",
  },
  {
    no: "02",
    href: "concept-02/index.html",
    hint: "좌우로 끌어 흔들어 보세요",
    desc: "불에 타는 듯, 아니면 번개가 치는 듯한 강렬한 조형과 원근을 통해 정적으로 표현된 타이포그래피와 대비되는 인상을 살렸습니다.",
  },
  {
    no: "03",
    href: "concept-03/index.html",
    hint: "끌어서 시선을 옮겨 보세요",
    desc: "Honestly의 ㅇ가 마치 눈(카메라)처럼, 세상을 비추고 그것들을 위트있게 담아낸다는 의미로 디자인하였습니다.",
  },
];

// Aceternity UI — Dot Background (https://ui.aceternity.com/components/grid-and-dot-backgrounds),
// in the page ink, fading out towards the bottom
function DotBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[70vh]">
      <div className="absolute inset-0 [background-image:radial-gradient(color-mix(in_srgb,var(--foreground)_18%,transparent)_1px,transparent_1px)] [background-size:18px_18px]" />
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
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="hidden tabular-nums sm:inline-flex">2026</Badge>
          <ColorSwitch />
        </div>
      </header>

      <main className="relative z-10 px-5 md:px-10">
        <section className="pb-10 pt-12 md:pb-16 md:pt-24">
          <h1 className="sr-only">Honestly, Studio 로고 디자인 시안</h1>
          <TextGenerateEffect
            words={"Honestly, Studio\n로고 디자인 시안"}
            className="whitespace-nowrap text-[clamp(2.25rem,10.2vw,8rem)] leading-[1.02] tracking-[-0.045em]"
            duration={0.6}
          />
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted-foreground md:mt-8 md:text-lg"
          >
            다이나믹 아이덴티티 방식으로 디자인을 진행하여, 다양한 방면으로 로고를 활용할 수 있습니다.
          </motion.p>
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
