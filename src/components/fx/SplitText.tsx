"use client";

import { Fragment, useRef, useSyncExternalStore } from "react";
import { motion, useInView } from "motion/react";
import { cn } from "@/lib/cn";
import { intro } from "@/lib/intro";

type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div";

type Props = {
  /** Plain text. Wrap words in *asterisks* to set them in the italic serif accent. */
  text: string;
  as?: Tag;
  className?: string;
  /** Extra classes for *accented* words. */
  accentClassName?: string;
  delay?: number;
  stagger?: number;
  /** "view": when scrolled into view. "intro": after the first-load preloader. */
  trigger?: "view" | "intro";
  id?: string;
};

type Word = { w: string; accent: boolean };

function parse(text: string): (Word | "\n")[] {
  const out: (Word | "\n")[] = [];
  let accent = false;
  for (const line of text.split("\n").flatMap((l, i) => (i ? ["\n", l] : [l]))) {
    if (line === "\n") {
      out.push("\n");
      continue;
    }
    for (const raw of line.split(/\s+/).filter(Boolean)) {
      let w = raw;
      const open = w.startsWith("*");
      if (open) {
        accent = true;
        w = w.slice(1);
      }
      const close = w.includes("*");
      w = w.replace(/\*/g, "");
      out.push({ w, accent });
      if (close) accent = false;
    }
  }
  return out;
}

/**
 * Masked word-by-word rise. Screen readers get the plain sentence once; the
 * animated spans are aria-hidden.
 */
export function SplitText({
  text,
  as = "h2",
  className,
  accentClassName = "serif-i text-hot",
  delay = 0,
  stagger = 0.06,
  trigger = "view",
  id,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const introDone = useSyncExternalStore(intro.subscribe, intro.get, intro.server);
  const go = trigger === "intro" ? introDone : inView;
  const Tag = as;
  const words = parse(text);
  const plain = text.replace(/\*/g, "").replace(/\n/g, " ");
  let k = 0;

  return (
    <Tag ref={ref as never} id={id} className={className}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden className="block">
        {words.map((it, i) => {
          if (it === "\n") return <br key={`br${i}`} />;
          const n = k++;
          return (
            <Fragment key={i}>
            <span className="inline-block overflow-hidden pb-[0.1em] align-bottom [margin-bottom:-0.1em]">
              <motion.span
                className={cn("inline-block", it.accent && accentClassName)}
                initial={{ y: "110%", rotate: 6 }}
                animate={go ? { y: "0%", rotate: 0 } : undefined}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: delay + n * stagger }}
              >
                {it.w}
              </motion.span>
            </span>{" "}
            </Fragment>
          );
        })}
      </span>
    </Tag>
  );
}
