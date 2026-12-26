import { useId, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { usePreloadImages } from "@/components/kit/kitMotion";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Logo = { imageSrc: string; imageAlt?: string };

type ContactDetail = { label: string; value: string; href?: string };

type FieldKey = "name" | "company" | "role" | "phone" | "email" | "city" | "need" | "quantity" | "message";

type ContactData = Record<FieldKey, string>;

type ContactDarkFormCardTerminalProps = {
  label?: string;
  title: string;
  description?: string;
  contactDetails?: ContactDetail[];
  itemsTitle?: string;
  items?: string[];
  note?: string;
  logosTitle?: string;
  logos?: Logo[];
  needOptions?: string[];
  labels?: Partial<Record<FieldKey, string>>;
  placeholders?: Partial<Record<FieldKey, string>>;
  submitText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  onSubmit?: (data: ContactData) => void;
  ariaLabel?: string;
  className?: string;
};

const defaultLabels: Record<FieldKey, string> = {
  name: "Name",
  company: "Company",
  role: "Role",
  phone: "Phone or WhatsApp",
  email: "Email",
  city: "City",
  need: "Need",
  quantity: "Quantity",
  message: "Message",
};

const defaultHints: Record<FieldKey, string> = {
  name: "Your full name",
  company: "Your company name",
  role: "e.g. HR, Purchase, Plant Manager",
  phone: "+91 ...",
  email: "you@email.com",
  city: "Your city",
  need: "Select gifting, uniforms, or both",
  quantity: "Approximate quantity",
  message: "Tell us about your requirement, occasion, or fit details",
};

const fieldMotion = (reduce: boolean | null, index: number) => ({
  initial: reduce ? false : { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "0px 0px -15% 0px" },
  transition: { duration: 0.5, ease: [0.33, 1, 0.68, 1] as [number, number, number, number], delay: 0.25 + index * 0.045 },
});

const ContactDarkFormCardTerminal = ({
  label,
  title,
  description,
  contactDetails = [],
  itemsTitle,
  items = [],
  note,
  logosTitle,
  logos = [],
  needOptions = ["Gifting", "Uniforms", "Both"],
  labels,
  placeholders,
  submitText = "Request a Quote",
  successText = "Thank you for writing to Tohfaa. We will review your requirement and reply with your written quote.",
  sendingText = "Sending inquiry...",
  errorText = "Not sent, please try again or message us on WhatsApp.",
  onSubmit,
  ariaLabel,
  className,
}: ContactDarkFormCardTerminalProps) => {
  const uid = useId();
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);
  const form = useSiteForm((fields) => {
    const read = (key: FieldKey) => fields[key] ?? "";
    onSubmit?.({
      name: read("name"),
      company: read("company"),
      role: read("role"),
      phone: read("phone"),
      email: read("email"),
      city: read("city"),
      need: read("need"),
      quantity: read("quantity"),
      message: read("message"),
    });
  });
  const text = { ...defaultLabels, ...labels };
  const hint = { ...defaultHints, ...placeholders };
  const hasSide = contactDetails.length > 0 || items.length > 0 || !!note || logos.length > 0;

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {label && (
          <p className="text-center font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-accent">
            {label}
          </p>
        )}
        <TerminalTitleSweep
          text={title}
          className={cn(
            "max-w-[16em] text-balance text-center text-[length:var(--text-h1)] leading-none tracking-[-0.05em] [overflow-wrap:anywhere]",
            label && "mt-[clamp(0.75rem,1.4vw,1.25rem)]"
          )}
        />
        {description && (
          <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[42rem] text-pretty text-center text-[length:var(--text-body)] leading-[1.45] tracking-[0.02em] text-muted-foreground [overflow-wrap:anywhere]">
            {description}
          </p>
        )}
        <div
          className={cn(
            "mt-[clamp(2.5rem,6vw,5rem)] grid w-full grid-cols-1 gap-x-[clamp(2rem,5vw,6rem)] gap-y-[clamp(2.5rem,5vw,4rem)]",
            hasSide ? "lg:grid-cols-12" : "max-w-[44rem]"
          )}
        >
          {hasSide && (
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -15% 0px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex min-w-0 flex-col gap-[clamp(1.75rem,4vw,2.75rem)] lg:col-span-5 lg:pt-[1.75rem]"
            >
              {contactDetails.length > 0 && (
                <div className="flex flex-col gap-4 border-b border-border pb-[clamp(1.5rem,3vw,2.25rem)]">
                  <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground">
                    Direct Contact
                  </p>
                  <ul className="flex flex-col gap-4">
                    {contactDetails.map((item) => (
                      <li key={`${item.label}-${item.value}`} className="flex flex-col gap-1">
                        <span className="font-mono text-[0.75rem] uppercase tracking-[0.14em] text-muted-foreground">
                          {item.label}
                        </span>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="w-fit text-[length:var(--text-body-lg)] leading-[1.3] text-foreground transition-colors duration-300 hover:text-accent [overflow-wrap:anywhere]"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-foreground [overflow-wrap:anywhere]">
                            {item.value}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {items.length > 0 && (
                <div className="flex flex-col gap-[1rem]">
                  {itemsTitle && (
                    <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground [overflow-wrap:anywhere]">
                      {itemsTitle}
                    </p>
                  )}
                  <ol className="border-b border-border">
                    {items.map((item, index) => (
                      <li
                        key={item}
                        className="flex items-baseline gap-[clamp(1rem,2.4vw,2rem)] border-t border-border py-[clamp(0.75rem,1.8vw,1.25rem)]"
                      >
                        <p
                          aria-hidden="true"
                          className="w-[2.5ch] shrink-0 font-mono text-[length:var(--text-label)] font-semibold leading-none tracking-[var(--label-tracking)] text-accent"
                        >
                          {String(index + 1).padStart(2, "0")}
                        </p>
                        <p className="min-w-0 text-[length:var(--text-body)] leading-[1.4] [overflow-wrap:anywhere]">{item}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {note && (
                <div className="flex items-center gap-[0.75rem]">
                  <div
                    aria-hidden="true"
                    className="size-[0.5rem] shrink-0 animate-pulse rounded-full bg-accent shadow-[0_0_0_0.25rem_color-mix(in_srgb,var(--accent)_25%,transparent)]"
                  />
                  <p className="font-mono text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[var(--label-tracking)] text-muted-foreground [overflow-wrap:anywhere]">
                    {note}
                  </p>
                </div>
              )}

              {logos.length > 0 && (
                <div className="flex flex-col gap-[clamp(1.25rem,2.4vw,2rem)]">
                  {logosTitle && (
                    <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-muted-foreground [overflow-wrap:anywhere]">
                      {logosTitle}
                    </p>
                  )}
                  <ul className="flex flex-wrap items-center gap-x-[clamp(1.5rem,3vw,2.5rem)] gap-y-5">
                    {logos.map((logo) => (
                      <li key={logo.imageSrc} className="flex h-[clamp(1.75rem,2.6vw,2.25rem)] items-center">
                        <Media
                          src={logo.imageSrc}
                          alt={logo.imageAlt ?? ""}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-auto max-w-[8rem] object-contain"
                        />
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          )}

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.7, ease: [0.215, 0.61, 0.355, 1] }}
            className={cn(
              "relative mt-[0.875rem] min-w-0 rounded-[calc(var(--radius-card)*0.7)] border border-border/70 bg-deep px-[clamp(1.25rem,3.4vw,3rem)] py-[clamp(1.75rem,3.4vw,3rem)] text-deep-foreground shadow-[0_2.5rem_6rem_-1.5rem_color-mix(in_srgb,var(--foreground)_30%,transparent)]",
              hasSide && "lg:col-span-7"
            )}
          >
            <div
              aria-hidden="true"
              className="absolute bottom-[calc(100%-1px)] left-[16%] right-[16%] h-[0.875rem] bg-deep [clip-path:polygon(0.875rem_0,calc(100%-0.875rem)_0,100%_100%,0_100%)]"
            />
            <form onSubmit={form.onSubmit} className="flex flex-col gap-[clamp(1.25rem,2.2vw,1.85rem)]">
              {form.honeypot}
              <div className="grid grid-cols-1 gap-[clamp(1.25rem,2.2vw,1.85rem)] sm:grid-cols-2 sm:gap-x-[clamp(1.5rem,2.6vw,2.25rem)]">
                {(["name", "company", "role", "phone", "email", "city"] as const).map((key, index) => {
                  const required = key === "name" || key === "company" || key === "phone" || key === "email" || key === "city";
                  const inputType = key === "email" ? "email" : key === "phone" ? "tel" : "text";
                  const autoComplete =
                    key === "name"
                      ? "name"
                      : key === "company"
                        ? "organization"
                        : key === "role"
                          ? "organization-title"
                          : key === "phone"
                            ? "tel"
                            : key === "email"
                              ? "email"
                              : "address-level2";

                  return (
                    <motion.div key={key} {...fieldMotion(reduce, index)} className="flex min-w-0 flex-col gap-2">
                      <label htmlFor={`${uid}-${key}`} className="text-[length:var(--text-small)] font-medium leading-[1.35] text-deep-foreground/90 [overflow-wrap:anywhere]">
                        {text[key]}
                        {required ? " *" : ""}
                      </label>
                      <input
                        id={`${uid}-${key}`}
                        name={key}
                        type={inputType}
                        required={required}
                        autoComplete={autoComplete}
                        placeholder={hint[key]}
                        disabled={form.sent}
                        className="w-full min-w-0 border-0 border-b border-deep-foreground/25 bg-transparent pb-2.5 pt-1 text-[length:var(--text-body)] text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/45 focus:border-accent disabled:opacity-60"
                      />
                    </motion.div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 gap-[clamp(1.25rem,2.2vw,1.85rem)] sm:grid-cols-2 sm:gap-x-[clamp(1.5rem,2.6vw,2.25rem)]">
                <motion.div {...fieldMotion(reduce, 6)} className="flex min-w-0 flex-col gap-2">
                  <label htmlFor={`${uid}-need`} className="text-[length:var(--text-small)] font-medium leading-[1.35] text-deep-foreground/90 [overflow-wrap:anywhere]">
                    {text.need} *
                  </label>
                  <select
                    id={`${uid}-need`}
                    name="need"
                    required
                    defaultValue=""
                    disabled={form.sent}
                    className="w-full min-w-0 cursor-pointer appearance-none border-0 border-b border-deep-foreground/25 bg-transparent bg-[linear-gradient(45deg,transparent_50%,currentColor_50%),linear-gradient(135deg,currentColor_50%,transparent_50%)] bg-[length:0.35rem_0.35rem,0.35rem_0.35rem] bg-[position:calc(100%-0.6rem)_50%,calc(100%-0.25rem)_50%] bg-no-repeat pb-2.5 pr-8 pt-1 text-[length:var(--text-body)] text-deep-foreground outline-none transition-colors duration-300 focus:border-accent disabled:opacity-60 [&>option]:bg-deep [&>option]:text-deep-foreground"
                  >
                    <option value="" disabled>
                      {hint.need}
                    </option>
                    {needOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </motion.div>

                <motion.div {...fieldMotion(reduce, 7)} className="flex min-w-0 flex-col gap-2">
                  <label htmlFor={`${uid}-quantity`} className="text-[length:var(--text-small)] font-medium leading-[1.35] text-deep-foreground/90 [overflow-wrap:anywhere]">
                    {text.quantity}
                  </label>
                  <input
                    id={`${uid}-quantity`}
                    name="quantity"
                    type="text"
                    placeholder={hint.quantity}
                    disabled={form.sent}
                    className="w-full min-w-0 border-0 border-b border-deep-foreground/25 bg-transparent pb-2.5 pt-1 text-[length:var(--text-body)] text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/45 focus:border-accent disabled:opacity-60"
                  />
                </motion.div>
              </div>

              <motion.div {...fieldMotion(reduce, 8)} className="flex min-w-0 flex-col gap-2">
                <label htmlFor={`${uid}-message`} className="text-[length:var(--text-small)] font-medium leading-[1.35] text-deep-foreground/90 [overflow-wrap:anywhere]">
                  {text.message}
                </label>
                <textarea
                  id={`${uid}-message`}
                  name="message"
                  rows={3}
                  placeholder={hint.message}
                  disabled={form.sent}
                  className="w-full min-w-0 resize-none border-0 border-b border-deep-foreground/25 bg-transparent pb-2.5 pt-1 text-[length:var(--text-body)] leading-[1.45] text-deep-foreground outline-none transition-colors duration-300 placeholder:text-deep-foreground/45 focus:border-accent disabled:opacity-60"
                />
              </motion.div>

              <motion.div {...fieldMotion(reduce, 9)} className="mt-[clamp(0.25rem,1vw,0.5rem)] flex flex-col gap-3">
                <button
                  type="submit"
                  disabled={form.sent || form.sending}
                  aria-live="polite"
                  className="btn-primary min-h-[3.6875rem] w-full tracking-[0.12375rem] before:bg-deep-foreground hover:text-deep focus-visible:text-deep disabled:cursor-default disabled:opacity-60"
                >
                  <p className="btn-label">{form.sending ? sendingText : form.failed ? errorText : submitText}</p>
                </button>
                <AnimatePresence>
                  {form.sent && (
                    <motion.div
                      role="status"
                      initial={reduce ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
                      className="rounded-[calc(var(--radius)*1.2)] border border-accent/35 bg-background/50 p-4 text-center"
                    >
                      <p className="text-[length:var(--text-body)] leading-[1.5] text-deep-foreground [overflow-wrap:anywhere]">
                        {successText}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactDarkFormCardTerminal;
