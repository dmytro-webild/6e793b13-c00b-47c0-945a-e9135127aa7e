"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useFitWidth } from "@/components/kit/useFitWidth";
import FloatingModelScene from "@/components/kit/FloatingModelScene";
import GiftBox from "@/components/models/GiftBox";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Colorway = { name: string };

type HeroWordmarkDialProps = {
  title?: string;
  colorLabel?: string;
  items?: Colorway[];
  modelLabel?: string;
  model?: string;
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const EXPO = [0.19, 1, 0.22, 1] as const;
const CUBIC = [0.215, 0.61, 0.355, 1] as const;
const C = 350;
const R = 345;
const WEDGES = [315, 0, 135, 180];
const ARC_OPACITY = [0.35, 1, 0.2, 0.45];
const AXES = [0, 45, 315];

const point = (deg: number, r = R) => {
  const a = (deg * Math.PI) / 180;
  return `${(C + r * Math.sin(a)).toFixed(2)} ${(C - r * Math.cos(a)).toFixed(2)}`;
};
const arc = (from: number) => `M${point(from)} A${R} ${R} 0 0 1 ${point(from + 45)}`;
const wedge = (from: number) => `M${C} ${C} L${point(from)} A${R} ${R} 0 0 1 ${point(from + 45)} Z`;

const HeroWordmarkDial = ({
  title = "Tohfaa",
  colorLabel,
  items = [],
  modelLabel,
  model,
  introDelay = 0,
  ariaLabel,
  className,
}: HeroWordmarkDialProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(false);
  const [go, setGo] = useState(introDelay <= 0);
  const [left, ...rest] = title.trim().split(/\s+/);
  const right = rest.join(" ");
  const words = right ? [left, right] : [left];
  const show = <T,>(value: T) => (go ? value : undefined);
  const wordmark = useRef<HTMLHeadingElement>(null);
  const wordmarkRow = useRef<HTMLDivElement>(null);
  useFitWidth(wordmark, wordmarkRow, title);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const spin = useTransform(scrollYProgress, [0, 1], [-0.45, 1.35]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "200px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (go) return;
    const start = () => setGo(true);
    const fallback = window.setTimeout(start, (introDelay + 15) * 1000);
    window.addEventListener("kit:intro", start);
    return () => {
      window.clearTimeout(fallback);
      window.removeEventListener("kit:intro", start);
    };
  }, [go, introDelay]);

  const dialItems = items.length > 0 ? items : [{ name: "Corporate Gifting" }, { name: "Industrial Uniforms" }, { name: "Welcome Kits" }, { name: "Custom Hampers" }];
  const hasMeta = Boolean((colorLabel && items[0]?.name) || (modelLabel && model));

  return (
    <section
      ref={sectionRef}
      data-particle="none"
      aria-label={ariaLabel ?? title}
      className={cn(
        "relative h-svh min-h-[38rem] overflow-hidden bg-background text-foreground [--dial:min(92vw,90svh)] lg:[--dial:max(31.25rem,min(78vw,78svh))]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_50%_50%,color-mix(in_srgb,var(--deep)_65%,transparent),transparent_72%)]"
      />

      <motion.div
        initial={reduce ? false : { opacity: 0, scale: 1.4 }}
        whileInView={show({ opacity: 1, scale: 1 })}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1, ease: CUBIC }}
        className="absolute left-1/2 top-1/2 z-0 -ml-[calc(var(--dial)/2)] -mt-[calc(var(--dial)/2)] size-[var(--dial)]"
      >
        <svg viewBox="0 0 700 700" fill="none" className="size-full overflow-visible">
          <circle cx={C} cy={C} r={R} stroke="currentColor" strokeOpacity="0.14" />
          {AXES.map((deg) => (
            <motion.path
              key={deg}
              d={`M${point(deg)} L${point(deg + 180)}`}
              stroke="currentColor"
              strokeOpacity="0.12"
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={show({ pathLength: 1 })}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 2.2, ease: CUBIC, delay: 0.15 }}
            />
          ))}
          {dialItems.map((item, i) => {
            const from = WEDGES[i % WEDGES.length];
            return (
              <g key={`${i}-${item.name}`}>
                {i === 0 && <path d={wedge(from)} fill="var(--accent)" fillOpacity="0.06" />}
                <motion.path
                  d={arc(from)}
                  stroke={i === 1 ? "var(--accent)" : "currentColor"}
                  strokeOpacity={i === 1 ? 0.9 : ARC_OPACITY[i % ARC_OPACITY.length]}
                  strokeWidth="3"
                  initial={reduce ? false : { pathLength: 0 }}
                  whileInView={show({ pathLength: 1 })}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.6, ease: "easeInOut", delay: 0.4 + i * 0.1 }}
                />
              </g>
            );
          })}
        </svg>
      </motion.div>

      <h2
        ref={wordmark}
        className="absolute left-0 top-1/2 z-10 flex w-full -translate-y-1/2 items-center justify-center whitespace-nowrap px-[var(--gutter)] text-[length:max(6rem,23vw)] leading-[0.82] tracking-[-0.04em] text-foreground [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] lg:px-[1.5vw]"
      >
        <span className="sr-only">{title}</span>
        <div ref={wordmarkRow} aria-hidden="true" className="inline-flex gap-x-[0.25em]">
          {words.map((word, w) => (
            <div key={w} className="flex">
              {Array.from(word).map((char, i) => (
                <div key={i} className="-my-[0.15em] overflow-hidden py-[0.15em]">
                  <motion.div
                    initial={reduce ? false : { y: "150%" }}
                    whileInView={show({ y: "0%" })}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 1.1, ease: EXPO, delay: 0.1 + (w * 2 + i) * 0.055 }}
                    className={cn(
                      "whitespace-pre",
                      w > 0 && "bg-[linear-gradient(100deg,color-mix(in_srgb,var(--foreground)_72%,var(--background)),var(--foreground)_70%)] bg-clip-text text-transparent"
                    )}
                  >
                    {char}
                  </motion.div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </h2>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-20 size-[calc(var(--dial)*0.68)] -translate-x-1/2 -translate-y-1/2 lg:size-[calc(var(--dial)*0.78)]"
      >
        <FloatingModelScene
          model={<GiftBox />}
          progress={scrollYProgress}
          spin={spin}
          started={go}
          active={active}
          reduce={Boolean(reduce)}
          scale={0.92}
          shadow={false}
          reflect={false}
          env="studio"
        />
      </div>

      {hasMeta && (
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          whileInView={show({ opacity: 1 })}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: "linear", delay: 0.55 }}
          className="absolute bottom-[1.5rem] left-[var(--gutter)] z-30 flex flex-col lg:bottom-[2.5rem] lg:flex-row lg:items-end lg:gap-[8.5vw]"
        >
          {colorLabel && items[0]?.name && (
            <div className="font-mono text-[length:var(--text-label)] uppercase leading-[1.35] tracking-[var(--label-tracking)]">
              <p className="text-muted-foreground">{colorLabel}</p>
              <p className="whitespace-nowrap text-foreground">{items[0].name}</p>
            </div>
          )}
          {modelLabel && model && (
            <div className="mt-[0.875rem] whitespace-nowrap lg:mt-0">
              <p className="font-mono text-[length:var(--text-label)] uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground">
                {modelLabel}
              </p>
              <p className="mt-1 text-[length:clamp(2.25rem,4vw,3.75rem)] leading-[0.88] tracking-[-0.03em] text-foreground [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                {model}
              </p>
            </div>
          )}
        </motion.div>
      )}
    </section>
  );
};

export default HeroWordmarkDial;
