import type { ReactNode } from "react";

type Props = {
  id: string;
  label: string;
  title: ReactNode | string[];
  intro?: ReactNode;
  children: ReactNode;
  /**
   * stack: heading row on top, content full width below.
   * split: heading in a left column (sticky on desktop), content on the right.
   */
  layout?: "stack" | "split";
  /** extra content under the heading in the split layout (e.g. contact details) */
  side?: ReactNode;
  className?: string;
};

/** Shared section skeleton: hairline rule, quiet label, navy heading. */
export default function Section({ id, label, title, intro, children, layout = "stack", side, className = "" }: Props) {
  const headingId = `${id}-title`;
  const heading = (
    <>
      <p className="eyebrow">{label}</p>
      <h2 id={headingId} className="display mt-3 text-[clamp(1.875rem,3.4vw,2.75rem)] text-fg">
        {Array.isArray(title) ? title.join(" ") : title}
      </h2>
    </>
  );

  return (
    <section id={id} aria-labelledby={headingId} className={`bg-ink ${className}`}>
      <div className="frame px-5 sm:px-8 lg:px-12">
        <div className="border-t border-line py-16 lg:py-28">
          {layout === "split" ? (
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-4">
                <div data-reveal className="lg:sticky lg:top-28">
                  {heading}
                  {intro && <p className="mt-5 max-w-sm text-base leading-relaxed text-fg-2">{intro}</p>}
                  {side}
                </div>
              </div>
              <div className="lg:col-span-7 lg:col-start-6">{children}</div>
            </div>
          ) : (
            <>
              <div data-reveal className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-8">
                <div className="lg:col-span-7">{heading}</div>
                {intro && <p className="max-w-md text-base leading-relaxed text-fg-2 lg:col-span-4 lg:col-start-9">{intro}</p>}
              </div>
              <div className="mt-12 lg:mt-16">{children}</div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
