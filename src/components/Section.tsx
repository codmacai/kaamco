import type { ReactNode } from "react";
import Words from "./Words";

type Props = {
  id: string;
  /** section number shown in the tag pill, e.g. "03" */
  n: string;
  label: string;
  /** [plain, accent] or a plain string */
  title: string | readonly string[];
  intro?: ReactNode;
  children: ReactNode;
  /** center: heading centred above content · split: heading left, intro right · side: heading in a left column */
  layout?: "center" | "split" | "side";
  side?: ReactNode;
  className?: string;
};

export function SectionTag({ n, label, dark = false, className = "" }: { n: string; label: string; dark?: boolean; className?: string }) {
  return (
    <p data-fade className={`tag ${dark ? "tag-dark" : ""} ${className}`}>
      #{n} {label}
    </p>
  );
}

/** Shared section skeleton: numbered tag pill, large light heading with a serif accent. */
export default function Section({ id, n, label, title, intro, children, layout = "split", side, className = "" }: Props) {
  const headingId = `${id}-title`;
  const h2 = (cls: string) => (
    <Words
      as="h2"
      id={headingId}
      text={title}
      accentLast={!Array.isArray(title)}
      className={`display mt-5 text-[clamp(2.25rem,4.4vw,3.5rem)] text-fg ${cls}`}
    />
  );

  return (
    <section id={id} aria-labelledby={headingId} className={className}>
      <div className="frame px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
        {layout === "center" && (
          <>
            <div className="mx-auto max-w-3xl text-center">
              <SectionTag n={n} label={label} />
              {h2("mx-auto")}
              {intro && (
                <p data-fade className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-fg-2">
                  {intro}
                </p>
              )}
            </div>
            <div className="mt-12 lg:mt-16">{children}</div>
          </>
        )}
        {layout === "split" && (
          <>
            <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
              <div className="lg:col-span-7">
                <SectionTag n={n} label={label} />
                {h2("")}
              </div>
              {intro && (
                <p data-fade className="max-w-md text-lg leading-relaxed text-fg-2 lg:col-span-4 lg:col-start-9">
                  {intro}
                </p>
              )}
            </div>
            <div className="mt-12 lg:mt-16">{children}</div>
          </>
        )}
        {layout === "side" && (
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <SectionTag n={n} label={label} />
                {h2("")}
                {intro && (
                  <p data-fade className="mt-5 max-w-sm text-lg leading-relaxed text-fg-2">
                    {intro}
                  </p>
                )}
                {side}
              </div>
            </div>
            <div className="lg:col-span-7">{children}</div>
          </div>
        )}
      </div>
    </section>
  );
}
