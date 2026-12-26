import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Droplets, HeartHandshake, PawPrint, Trees } from "lucide-react";
import Media from "@/components/kit/Media";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type CausePillar = {
  icon: "trees" | "water" | "community" | "animals";
  title: string;
  description: string;
};

export type CampaignExample = {
  tag: string;
  title: string;
  description: string;
  note: string;
  imageSrc: string;
  imageAlt: string;
};

type ForTomorrowCausesProps = {
  causes: CausePillar[];
  campaigns: CampaignExample[];
  footerNote?: string;
  className?: string;
};

const ICON_MAP = {
  trees: Trees,
  water: Droplets,
  community: HeartHandshake,
  animals: PawPrint,
};

const ForTomorrowCauses = ({ causes, campaigns, footerNote, className }: ForTomorrowCausesProps) => {
  const reduce = useReducedMotion();
  const { slow, ease, distance } = useKitMotion();

  return (
    <section
      data-particle="none"
      aria-label="For Tomorrow campaigns and cause areas"
      className={cn("relative border-b border-border/60 bg-background py-[clamp(3.5rem,7vw,6.5rem)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(3rem,6vw,5rem)]">
        <div className="grid grid-cols-1 gap-[var(--gap)] sm:grid-cols-2 lg:grid-cols-4">
          {causes.map((cause, index) => {
            const Icon = ICON_MAP[cause.icon];
            return (
              <motion.div
                key={cause.title}
                initial={reduce ? false : { opacity: 0, y: distance }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: slow, ease, delay: index * 0.06 }}
                className="flex flex-col gap-3 border-t border-border pt-5"
              >
                <Icon aria-hidden="true" className="size-5 text-accent" strokeWidth={1.6} />
                <h3 className="text-[length:clamp(1.3rem,1.9vw,1.6rem)] leading-[1.15] text-foreground [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                  {cause.title}
                </h3>
                <p className="text-[length:var(--text-small)] leading-[1.5] text-muted-foreground">
                  {cause.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-[var(--gap)] lg:grid-cols-2">
          {campaigns.map((campaign, index) => (
            <motion.article
              key={campaign.title}
              initial={reduce ? false : { opacity: 0, y: distance }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: slow, ease, delay: index * 0.1 }}
              className="kit-card group grid grid-cols-1 overflow-hidden border border-border/70 sm:grid-cols-12"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-deep sm:col-span-5 sm:aspect-auto sm:min-h-[18rem]">
                <Media
                  src={campaign.imageSrc}
                  alt={campaign.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-col justify-between gap-5 p-[clamp(1.5rem,3vw,2.25rem)] sm:col-span-7">
                <div className="flex flex-col gap-3">
                  <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-accent">
                    {campaign.tag}
                  </p>
                  <h3 className="text-balance text-[length:var(--text-h3)] leading-[1.12] tracking-[-0.02em] text-foreground [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]">
                    {campaign.title}
                  </h3>
                  <p className="text-[length:var(--text-body)] leading-[1.5] text-foreground/80">
                    {campaign.description}
                  </p>
                </div>
                <p className="border-t border-border/80 pt-4 font-mono text-[0.75rem] uppercase leading-[1.45] tracking-[0.1em] text-muted-foreground">
                  {campaign.note}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {footerNote && (
          <p className="mx-auto max-w-[44rem] text-center text-[length:var(--text-small)] leading-[1.55] text-muted-foreground">
            {footerNote}
          </p>
        )}
      </div>
    </section>
  );
};

export default ForTomorrowCauses;
