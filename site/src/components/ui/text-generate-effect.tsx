// Aceternity UI — Text Generate Effect (https://ui.aceternity.com/components/text-generate-effect)
// Adapted: "\n" in `words` starts a new line, sizing/colour come from `className`,
// and it respects prefers-reduced-motion.
import { useEffect } from "react";
import { motion, stagger, useAnimate, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

export const TextGenerateEffect = ({
  words,
  className,
  filter = true,
  duration = 0.5,
  delay = 0,
}: {
  words: string;
  className?: string;
  filter?: boolean;
  duration?: number;
  delay?: number;
}) => {
  const [scope, animate] = useAnimate();
  const reduce = useReducedMotion();
  const lines = words.split("\n").map((line) => line.split(" "));

  useEffect(() => {
    animate(
      "span",
      { opacity: 1, filter: filter ? "blur(0px)" : "none" },
      { duration: reduce ? 0 : duration, delay: reduce ? 0 : stagger(0.12, { startDelay: delay }) }
    );
  }, [scope.current]);

  return (
    <motion.div ref={scope} className={cn("font-bold", className)}>
      {lines.map((line, li) => (
        <div key={li}>
          {line.map((word, wi) => (
            <motion.span
              key={word + wi}
              className="inline-block opacity-0"
              style={{ filter: filter ? "blur(10px)" : "none" }}
            >
              {word}
              {wi < line.length - 1 ? " " : ""}
            </motion.span>
          ))}
        </div>
      ))}
    </motion.div>
  );
};
