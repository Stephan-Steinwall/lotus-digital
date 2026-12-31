import { Geist, Inter, Lato, Playfair_Display, Space_Grotesk } from "next/font/google";

/* The projects' own fonts. Not preloaded: each kit page uses one or two, and the browser fetches only those. */
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--f-playfair", preload: false });
const lato = Lato({ subsets: ["latin"], weight: ["400", "700"], variable: "--f-lato", preload: false });
const inter = Inter({ subsets: ["latin"], variable: "--f-inter", preload: false });
const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--f-grotesk", preload: false });
const geist = Geist({ subsets: ["latin"], variable: "--f-geist", preload: false });

export const kitFonts = [playfair, lato, inter, grotesk, geist].map((f) => f.variable).join(" ");
