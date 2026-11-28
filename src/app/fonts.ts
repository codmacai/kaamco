import { Inter, Mukta, Plus_Jakarta_Sans } from "next/font/google";

// Self-hosted at build time by next/font: no external requests, no layout shift.
export const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
export const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
export const mukta = Mukta({
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mukta",
  display: "swap",
  preload: false, // fetched when Devanagari text renders
});
export const fontVars = `${jakarta.variable} ${inter.variable} ${mukta.variable}`;
