// Design cards — built on Aceternity UI's Expandable Card
// (https://ui.aceternity.com/components/expandable-card): tap a card and it grows
// into a full-screen sheet (a centred panel on desktop) where the live logo can be played with.
// Mobile first: the sheet takes the whole screen, the phone's back button closes it,
// and each design can be opened by link (#design-02).
import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { ColorSwitch } from "@/components/theme-toggle";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { cn } from "@/lib/utils";

export type Design = { no: string; href: string; hint: string; desc: string };

const hashOf = (d: Design) => `#design-${d.no}`;

function Title({ no }: { no: string }) {
  return (
    <span className="text-lg font-semibold tracking-tight md:text-xl">
      Design <span className="tabular-nums text-signal">{no}</span>
    </span>
  );
}

export function DesignCards({ designs }: { designs: Design[] }) {
  const [active, setActive] = useState<Design | null>(null);
  const pushed = useRef(false); // opened by a tap (history entry to pop) vs. by link
  const sheet = useRef<HTMLDivElement>(null);
  const id = useId();

  const fromHash = useCallback(
    () => designs.find((d) => hashOf(d) === window.location.hash) ?? null,
    [designs]
  );

  const open = (d: Design) => {
    history.pushState(null, "", hashOf(d));
    pushed.current = true;
    setActive(d);
  };
  const close = useCallback(() => {
    if (pushed.current) {
      history.back(); // → popstate closes it, and the phone's back button does the same
    } else {
      history.replaceState(null, "", window.location.pathname + window.location.search);
      setActive(null);
    }
  }, []);

  // back / forward, and opening straight from a #design-0x link
  useEffect(() => {
    setActive(fromHash());
    const onPop = () => {
      pushed.current = false;
      setActive(fromHash());
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [fromHash]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && close();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [active, close]);

  useOutsideClick(sheet, () => active && close());

  const onCardKey = (e: KeyboardEvent, d: Design) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      open(d);
    }
  };

  // the open sheet lives on <body>, above every layer of the page
  const layer = createPortal(
    <>
      <AnimatePresence>
        {active && (
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {active && (
          <div className="pointer-events-none fixed inset-0 z-50 grid place-items-center md:p-8">
            <motion.div
              layoutId={`card-${active.no}-${id}`}
              ref={sheet}
              role="dialog"
              aria-modal="true"
              aria-label={`Design ${active.no}`}
              className="pointer-events-auto flex h-dvh w-full flex-col overflow-hidden bg-background md:h-[min(86vh,780px)] md:max-w-5xl md:rounded-3xl md:border md:shadow-2xl"
            >
              <div className="flex h-14 shrink-0 items-center justify-between border-b pl-5 pr-2 pt-[env(safe-area-inset-top)] md:h-16 md:pl-6 md:pr-3">
                <motion.div layoutId={`title-${active.no}-${id}`}>
                  <Title no={active.no} />
                </motion.div>
                <div className="flex items-center gap-1">
                  <ColorSwitch compact className="sm:hidden" />
                  <ColorSwitch className="hidden sm:inline-flex" />
                  <Button variant="ghost" size="icon-lg" className="size-11 rounded-full" onClick={close} aria-label="닫기">
                    <X className="size-5" />
                  </Button>
                </div>
              </div>

              <motion.div layoutId={`preview-${active.no}-${id}`} className="relative min-h-0 flex-1 bg-background">
                <iframe
                  src={active.href}
                  title={`Design ${active.no}`}
                  className="absolute inset-0 size-full border-0"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.15 } }}
                exit={{ opacity: 0, transition: { duration: 0.05 } }}
                className="shrink-0 border-t px-5 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-4 md:px-6"
              >
                <p className="mb-3 text-sm leading-relaxed md:text-[15px]">{active.desc}</p>
                <div className="flex items-center justify-between gap-3">
                <span className="flex min-w-0 items-center gap-2 text-sm text-muted-foreground">
                  <span className="size-2 shrink-0 animate-pulse rounded-full bg-signal" />
                  <span className="truncate">{active.hint}</span>
                </span>
                <Button asChild size="lg" className="h-11 shrink-0 rounded-full px-5">
                  <a href={active.href}>
                    전체 화면 <ArrowUpRight data-icon="inline-end" />
                  </a>
                </Button>
                </div>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>,
    document.body
  );

  return (
    <>
      {layer}
      <ul className="grid gap-4 md:grid-cols-3 md:gap-5">
        {designs.map((d) => (
          <li key={d.no}>
            <motion.div
              layoutId={`card-${d.no}-${id}`}
              role="button"
              tabIndex={0}
              aria-label={`Design ${d.no} 열기`}
              onClick={() => open(d)}
              onKeyDown={(e) => onCardKey(e, d)}
              className="group cursor-pointer overflow-hidden rounded-2xl border bg-card p-2 outline-none transition-colors hover:border-foreground/25 focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.99]"
            >
              <motion.div
                layoutId={`preview-${d.no}-${id}`}
                className="relative aspect-[4/3] overflow-hidden rounded-xl bg-background"
              >
                {/* live, but not touchable here: the whole card opens the design */}
                <iframe
                  src={d.href}
                  title={`Design ${d.no} 미리보기`}
                  loading="lazy"
                  tabIndex={-1}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 size-full border-0"
                />
              </motion.div>
              <div className="flex items-center justify-between px-2 pb-1 pt-3">
                <motion.div layoutId={`title-${d.no}-${id}`}>
                  <Title no={d.no} />
                </motion.div>
                <span
                  aria-hidden="true"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "icon-lg" }),
                    "size-10 rounded-full bg-transparent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  )}
                >
                  <ArrowUpRight className="size-4" />
                </span>
              </div>
              <p className="px-2 pb-2 pt-1 text-sm leading-relaxed text-muted-foreground">{d.desc}</p>
            </motion.div>
          </li>
        ))}
      </ul>
    </>
  );
}
