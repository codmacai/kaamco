import type { ReactNode } from "react";
import { fontVars } from "@/app/fonts";
import Attribution from "./Attribution";
import "@/app/globals.css";

// Turns on reveal-hiding before first paint. If the motion script hasn't started
// within 2.5s (blocked or failed JS), the class is removed so nothing stays hidden.
const motionBoot =
  "document.documentElement.classList.add('kc-js');setTimeout(function(){if(!window.__kcMotion)document.documentElement.classList.remove('kc-js')},2500)";

/** Shared <html>/<body> for the English and Hindi root layouts; only `lang` differs. */
export default function RootShell({ lang, skip, children }: { lang: "en-IN" | "hi-IN"; skip: string; children: ReactNode }) {
  return (
    <html lang={lang} data-theme="light" className={`${fontVars} antialiased`} suppressHydrationWarning>
      {/* App Router root layout: a plain <head> is the supported way to add this boot script. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBoot }} />
      </head>
      <body className="min-h-dvh bg-canvas">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-navy focus:px-4 focus:py-2 focus:text-snow"
        >
          {skip}
        </a>
        <Attribution />
        {children}
      </body>
    </html>
  );
}
