import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type BeliefItem = { title: string; description: string };

type TheIdeaSectionProps = {
  label?: string;
  title: string;
  paragraphs: string[];
  beliefsTitle?: string;
  beliefs: BeliefItem[];
  audienceLabel?: string;
  audience: string[];
  sectorsLabel?: string;
  sectors: string[];
  sectorsNote?: string;
  className?: string;
};

const pad = (index: number) => String(index + 1).padStart(2, "0");

const TheIdeaSection = ({
  label = "The Idea",
  title,
  paragraphs,
  beliefsTitle = "What We Believe",
  beliefs,
  audienceLabel = "Who We Work With",
  audience,
  sectorsLabel = "Sectors We Serve",
  sectors,
  sectorsNote,
  className,
}: TheIdeaSectionProps) => {
  const reduce = useReducedMotion();
  const { slow, ease, distance } = useKitMotion();

  return (
    <section
      data-particle="none"
      aria-label={title}
      className={cn("relative border-t border-border/60 bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(3.5rem,7vw,6.5rem)]">
        <div className="grid grid-cols-1 gap-x-[clamp(2rem,5vw,6rem)] gap-y-[clamp(2rem,4vw,3.5rem)] lg:grid-cols-12">
          <div className="flex flex-col gap-[clamp(1rem,2vw,1.5rem)] lg:col-span-6">
            <div className="flex items-center gap-[0.625rem]">
              <div aria-hidden="true" className="size-[0.5rem] shrink-0 bg-accent" />
              <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-accent">
                {label}
              </p>
            </div>
            <TerminalTitleSweep
              text={title}
              className="max-w-[14em] text-balance text-[length:var(--text-h1)] leading-[1.02] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
            />
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: distance }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: slow, ease }}
            className="flex flex-col justify-end gap-[clamp(1rem,2vw,1.5rem)] lg:col-span-6 lg:pb-2"
          >
            {paragraphs.map((text) => (
              <p
                key={text}
                className="max-w-[38rem] text-pretty text-[length:var(--text-body-lg)] leading-[1.55] text-foreground/85"
              >
                {text}
              </p>
            ))}
          </motion.div>
        </div>

        <div className="flex flex-col gap-[clamp(1.5rem,3vw,2.5rem)]">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground">
              {beliefsTitle}
            </p>
            <p className="font-mono text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">
              {pad(beliefs.length - 1)} principles
            </p>
          </div>
          <ol className="grid grid-cols-1 gap-[var(--gap)] md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {beliefs.map((belief, index) => (
              <motion.li
                key={belief.title}
                initial={reduce ? false : { opacity: 0, y: distance }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: slow, ease, delay: index * 0.06 }}
                className="kit-card flex flex-col gap-4 border border-border/60 p-[clamp(1.25rem,2.4vw,1.75rem)]"
              >
                <span className="font-mono text-[length:var(--text-label)] font-semibold tracking-[var(--label-tracking)] text-accent">
                  {pad(index)}
                </span>
                <h3 className="text-balance text-[length:clamp(1.35rem,2vw,1.65rem)] leading-[1.15] tracking-[-0.02em] text-foreground [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                  {belief.title}
                </h3>
                <p className="text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
                  {belief.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: distance }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: slow, ease }}
          className="grid grid-cols-1 gap-[clamp(2rem,4vw,4rem)] border-t border-border/70 pt-[clamp(2rem,4vw,3rem)] lg:grid-cols-12"
        >
          <div className="flex flex-col gap-4 lg:col-span-6">
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {audienceLabel}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {audience.map((role) => (
                <span
                  key={role}
                  className="rounded-full border border-border bg-card px-4 py-2 text-[length:var(--text-small)] leading-none text-foreground/90"
                >
                  {role}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-4 lg:col-span-6">
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              {sectorsLabel}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {sectors.map((sector) => (
                <span
                  key={sector}
                  className="rounded-full border border-accent/35 bg-deep px-4 py-2 text-[length:var(--text-small)] leading-none text-deep-foreground"
                >
                  {sector}
                </span>
              ))}
            </div>
            {sectorsNote && (
              <p className="mt-1 max-w-[38rem] text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
                {sectorsNote}
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TheIdeaSection;
