import { Fragment, type CSSProperties, type ElementType, type ReactNode } from "react";

type Props = {
  /** a string, or [plain, accent] — the accent part is set in serif italic */
  text: string | readonly string[];
  as?: ElementType;
  id?: string;
  className?: string;
  /** split: words slide up in view · load: slide up on page load · scrub: fill in while scrolling */
  mode?: "split" | "load" | "scrub";
  /** put the accent part on its own line */
  breakLines?: boolean;
  /** set the last word in the accent style (for plain strings) */
  accentLast?: boolean;
  delay?: number;
  lang?: string;
};

/** Splits text into word spans for the heading and scroll-fill animations. Readable without JS. */
export default function Words({ text, as: Tag = "span", id, className, mode = "split", breakLines, accentLast, delay, lang }: Props) {
  const parts = Array.isArray(text) ? (text as string[]) : [text as string];
  const words: { w: string; accent: boolean; part: number }[] = [];
  parts.forEach((p, pi) =>
    p
      .split(/\s+/)
      .filter(Boolean)
      .forEach((w) => words.push({ w, accent: pi === 1, part: pi })),
  );
  if (accentLast && parts.length === 1 && words.length) words[words.length - 1].accent = true;
  const n = words.length;

  const attrs: Record<string, string> = {};
  attrs[mode === "load" ? "data-split-load" : mode === "scrub" ? "data-scrub" : "data-split"] = "";

  const out: ReactNode[] = [];
  words.forEach((x, i) => {
    const prev = words[i - 1];
    if (i > 0) out.push(breakLines && prev.part !== x.part ? <br key={`b${i}`} /> : " ");
    out.push(
      <Fragment key={i}>
        <span className="w">
          <span className={x.accent ? "accent" : undefined} style={{ "--i": i, "--p": (i / n).toFixed(3) } as CSSProperties}>
            {x.w}
          </span>
        </span>
      </Fragment>,
    );
  });

  return (
    <Tag id={id} lang={lang} className={className} style={delay ? ({ "--d": `${delay}s` } as CSSProperties) : undefined} {...attrs}>
      {out}
    </Tag>
  );
}
