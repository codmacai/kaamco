import type { ReactNode } from "react";

type Props = {
  id: string;
  label: string;
  title: ReactNode | string[];
  intro?: ReactNode;
  children: ReactNode;
  /** white (default) or the soft grey band, alternated down the page */
  tone?: "white" | "soft";
  className?: string;
};

/** Shared section skeleton: teal label, navy heading, optional intro on the right. */
export default function Section({ id, label, title, intro, children, tone = "white", className = "" }: Props) {
  const headingId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={headingId} className={`${tone === "soft" ? "bg-ink-2" : "bg-ink"} ${className}`}>
      <div className="frame px-5 py-16 sm:px-8 lg:px-12 lg:py-24">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow flex items-center gap-3 text-accent">
              <span aria-hidden className="h-0.5 w-8 rounded-full bg-teal" />
              {label}
            </p>
            <h2 id={headingId} className="display mt-4 text-[clamp(2rem,3.6vw,3rem)] text-fg">
              {Array.isArray(title) ? title.join(" ") : title}
            </h2>
          </div>
          {intro && <div className="max-w-md text-base leading-relaxed text-fg-2">{intro}</div>}
        </div>
        <div className="mt-10 lg:mt-14">{children}</div>
      </div>
    </section>
  );
}
