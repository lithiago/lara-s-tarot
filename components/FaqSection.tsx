export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionProps {
  eyebrow?: string;
  heading: string;
  subtitle?: string;
  items: readonly FaqItem[];
}

export function FaqSection({
  eyebrow = "✦ Dúvidas Frequentes ✦",
  heading,
  subtitle,
  items,
}: FaqSectionProps) {
  return (
    <section
      aria-labelledby="faq-heading"
      className="mx-auto max-w-4xl border-t border-brand-muted/30 px-6 py-16 sm:px-8 sm:py-20"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-medium tracking-[0.24em] text-brand-muted uppercase">
          {eyebrow}
        </p>
        <h2
          id="faq-heading"
          className="mt-3 font-display text-4xl font-medium tracking-tight text-brand-primary sm:text-5xl"
        >
          {heading}
        </h2>
        {subtitle ? (
          <p className="mt-3 text-sm leading-7 text-ink-secondary sm:text-base">
            {subtitle}
          </p>
        ) : null}
      </div>

      <div className="mt-10 divide-y divide-brand-muted/25 rounded-2xl border border-brand-muted/30 bg-surface-card/75">
        {items.map((item) => (
          <details key={item.question} className="group px-6 py-5 sm:px-7">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-2xl font-medium text-brand-primary transition-colors hover:text-ink-primary [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="shrink-0 text-sm text-brand-muted transition-transform duration-200 group-open:rotate-45"
              >
                ✦
              </span>
            </summary>
            <p className="mt-3 pr-6 text-sm leading-7 text-ink-secondary sm:text-base">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
