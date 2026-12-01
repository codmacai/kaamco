import { IBM_Plex_Sans, IBM_Plex_Sans_Devanagari } from "next/font/google";

// Corporate type: IBM Plex Sans for English and its matching Devanagari cut for Hindi,
// so both languages read as one family. Self-hosted at build time by next/font.
export const plex = IBM_Plex_Sans({ subsets: ["latin"], variable: "--font-plex", display: "swap" });
export const plexHindi = IBM_Plex_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-hi",
  display: "swap",
  preload: false, // fetched when Devanagari text renders
});
export const fontVars = `${plex.variable} ${plexHindi.variable}`;
