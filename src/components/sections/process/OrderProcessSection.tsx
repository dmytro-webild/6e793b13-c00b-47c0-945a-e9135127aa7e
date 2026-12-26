import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ProcessStep = {
  title: string;
  description: string;
};

type OrderProcessSectionProps = {
  label?: string;
  title: string;
  description?: string;
  steps: ProcessStep[];
  closingNote?: string;
  primaryCta?: { text: string; href: string };
  className?: string;
};

const pad = (index: number) => String(index + 1).padStart(2, "0");

const OrderProcessSection = ({
  label = "How An Order Works",
  title,
  description,
  steps,
  closingNote,
  primaryCta,
  className,
}: OrderProcessSectionProps) => {
  const reduce = useReducedMotion();
  const { slow, ease, distance } = useKitMotion();

  return (
    <section
      data-particle="ambient"
      aria-label={title}
      className={cn("relative py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(3rem,6vw,5rem)]">
        <div className="mx-auto flex max-w-[54rem] flex-col items-center gap-[clamp(1rem,2vw,1.5rem)] text-center">
          <div className="flex items-center gap-[0.625rem]">
            <div aria-hidden="true" className="size-[0.5rem] shrink-0 bg-accent" />
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-accent">
              {label}
            </p>
          </div>
          <TerminalTitleSweep
            text={title}
            className="max-w-[16em] text-balance text-[length:var(--text-h1)] leading-[1.02] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          />
          {description && (
            <p className="max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        <ol className="grid grid-cols-1 gap-[var(--gap)] md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <motion.li
              key={step.title}
              initial={reduce ? false : { opacity: 0, y: distance }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: slow, ease, delay: index * 0.08 }}
              className="kit-card flex flex-col justify-between gap-8 border border-border/70 bg-deep/75 p-[clamp(1.5rem,2.6vw,2.25rem)] backdrop-blur-md"
            >
              <div className="flex items-center justify-between border-b border-border/70 pb-4">
                <span className="font-mono text-[length:var(--text-label)] font-semibold tracking-[var(--label-tracking)] text-accent">
                  Step {pad(index)}
                </span>
                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent/70" />
              </div>
              <div className="flex flex-col gap-3">
                <h3 className="text-balance text-[length:var(--text-h3)] leading-[1.15] tracking-[-0.02em] text-deep-foreground [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                  {step.title}
                </h3>
                <p className="text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
                  {step.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>

        {(closingNote || primaryCta) && (
          <div className="flex flex-col items-center justify-between gap-5 border-t border-border/70 pt-8 sm:flex-row">
            {closingNote && (
              <p className="max-w-[38rem] text-center text-[length:var(--text-body)] leading-[1.45] text-foreground/85 sm:text-left">
                {closingNote}
              </p>
            )}
            {primaryCta && (
              <a href={primaryCta.href} className="btn-primary min-h-[3.25rem] shrink-0 px-8 tracking-[0.12375rem]">
                <p className="btn-label">{primaryCta.text}</p>
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default OrderProcessSection;
