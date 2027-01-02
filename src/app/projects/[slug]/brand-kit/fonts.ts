import {
  Albert_Sans, Alegreya_Sans, Archivo, Federo, Figtree, Gabarito, Hanken_Grotesk, Lato, Libre_Caslon_Display,
  Montserrat, Pacifico, Playfair_Display, Source_Serif_4, Yellowtail, Zilla_Slab,
} from "next/font/google";

/* The projects' own fonts. Not preloaded: each kit page uses one to three, and the browser fetches only those. */
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--f-playfair", preload: false });
const lato = Lato({ subsets: ["latin"], weight: ["400", "700"], variable: "--f-lato", preload: false });
const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--f-archivo", preload: false });
const caslon = Libre_Caslon_Display({ subsets: ["latin"], weight: "400", variable: "--f-caslon", preload: false });
const hanken = Hanken_Grotesk({ subsets: ["latin"], variable: "--f-hanken", preload: false });
const icing = Pacifico({ subsets: ["latin"], weight: "400", variable: "--f-icing", preload: false });
const zilla = Zilla_Slab({ subsets: ["latin"], weight: "600", variable: "--f-zilla", preload: false });
const figtree = Figtree({ subsets: ["latin"], variable: "--f-figtree", preload: false });
const yellowtail = Yellowtail({ subsets: ["latin"], weight: "400", variable: "--f-yellowtail", preload: false });
const gabarito = Gabarito({ subsets: ["latin"], variable: "--f-gabarito", preload: false });
const federo = Federo({ subsets: ["latin"], weight: "400", variable: "--f-federo", preload: false });
const albert = Albert_Sans({ subsets: ["latin"], variable: "--f-albert", preload: false });
const alegreya = Alegreya_Sans({ subsets: ["latin"], weight: ["400", "700", "900"], variable: "--f-alegreya", preload: false });
const sourceSerif = Source_Serif_4({ subsets: ["latin"], axes: ["opsz"], variable: "--f-source", preload: false });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--f-montserrat", preload: false });

export const kitFonts = [
  playfair, lato, archivo, caslon, hanken, icing, zilla, figtree, yellowtail, gabarito, federo, albert, alegreya, sourceSerif, montserrat,
].map((f) => f.variable).join(" ");
