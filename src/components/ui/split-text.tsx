import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

function useStaticSplitText() {
  const [isStatic, setIsStatic] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setIsStatic(query.matches);

    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return isStatic;
}

interface TextSplitProps {
  children: string;
  className?: string;
  // must include both h-[*em] and leading-[*] matching h1 line-height
  charClassName?: string;
  topClassName?: string;
  bottomClassName?: string;
  maxMove?: number;
  falloff?: number;
}

export const TextSplit = ({
  children,
  className,
  charClassName = "h-[1em] leading-none",
  topClassName,
  bottomClassName,
  maxMove = 50,
  falloff = 0.3,
}: TextSplitProps) => {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const isStatic = useStaticSplitText();

  const getOffset = (index: number) => {
    if (hoverIndex === null) return 0;
    const distance = Math.abs(index - hoverIndex);
    return Math.max(0, maxMove * (1 - distance * falloff));
  };

  if (isStatic) {
    return <span className={className}>{children}</span>;
  }

  // The animated glyphs render each character twice (top/bottom halves), so
  // they are hidden from the accessibility tree and a plain-text copy is
  // provided for screen readers and crawlers.
  return (
    <span className={cn("inline-flex items-center", className)}>
      <span className="sr-only">{children}</span>
      {children.split("").map((char, index) => {
        const offset = getOffset(index);
        const displayChar = char === " " ? " " : char;

        return (
          <span
            key={`${char}-${index}`}
            aria-hidden="true"
            className={cn("inline-flex flex-col overflow-hidden w-auto", charClassName)}
            onMouseEnter={() => setHoverIndex(index)}
            onMouseLeave={() => setHoverIndex(null)}
          >
            <motion.span
              initial={false}
              animate={{ y: `-${offset}%` }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className={cn("flex-1 overflow-hidden", topClassName)}
            >
              {displayChar}
            </motion.span>

            <motion.span
              initial={false}
              animate={{ y: `${offset}%` }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className={cn("flex-1 overflow-hidden", bottomClassName)}
            >
              <span className="block -translate-y-1/2">{displayChar}</span>
            </motion.span>
          </span>
        );
      })}
    </span>
  );
};
