import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Plus } from "lucide-react";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type FaqItem = {
  question: string;
  answer: string;
};

type FaqSectionProps = {
  label?: string;
  title: string;
  description?: string;
  items: FaqItem[];
  className?: string;
};

const pad = (index: number) => String(index + 1).padStart(2, "0");

const FaqSection = ({ label = "Common Questions", title, description, items, className }: FaqSectionProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const { slow, ease, distance } = useKitMotion();

  return (
    <section
      data-particle="none"
      aria-label={title}
      className={cn("relative border-t border-border/60 bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-x-[clamp(2rem,5vw,6rem)] gap-y-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-12">
        <div className="flex flex-col gap-[clamp(1rem,2vw,1.5rem)] lg:col-span-5 lg:sticky lg:top-[8rem] lg:self-start">
          <div className="flex items-center gap-[0.625rem]">
            <div aria-hidden="true" className="size-[0.5rem] shrink-0 bg-accent" />
            <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-accent">
              {label}
            </p>
          </div>
          <TerminalTitleSweep
            text={title}
            className="max-w-[12em] text-balance text-[length:var(--text-h1)] leading-[1.02] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]"
          />
          {description && (
            <p className="max-w-[28rem] text-pretty text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: distance }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: slow, ease }}
          className="border-b border-border lg:col-span-7"
        >
          {items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            return (
              <div key={item.question} className="border-t border-border">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-start justify-between gap-6 py-[clamp(1.25rem,2.4vw,1.75rem)] text-left transition-colors duration-300 hover:text-accent"
                >
                  <span className="flex items-baseline gap-4 sm:gap-6">
                    <span className="w-[2.2ch] shrink-0 font-mono text-[length:var(--text-label)] font-semibold tracking-[var(--label-tracking)] text-accent">
                      {pad(index)}
                    </span>
                    <span className="text-pretty text-[length:clamp(1.2rem,1.8vw,1.55rem)] leading-[1.25] tracking-[-0.015em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                      {item.question}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "mt-1 flex size-8 shrink-0 items-center justify-center rounded-full border border-border transition-transform duration-300",
                      isOpen && "rotate-45 border-accent text-accent"
                    )}
                  >
                    <Plus className="size-4" strokeWidth={1.75} />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={reduce ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[44rem] pb-[clamp(1.25rem,2.4vw,1.75rem)] pl-[calc(2.2ch+1rem)] pr-8 text-[length:var(--text-body)] leading-[1.55] text-muted-foreground sm:pl-[calc(2.2ch+1.5rem)]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default FaqSection;
