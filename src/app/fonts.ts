import { Inter, Poppins } from "next/font/google";

// Corporate type: Poppins for headings (it also covers Devanagari, so Hindi matches),
// Inter for body text. Self-hosted at build time by next/font.
export const poppins = Poppins({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});
export const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
export const fontVars = `${poppins.variable} ${inter.variable}`;
