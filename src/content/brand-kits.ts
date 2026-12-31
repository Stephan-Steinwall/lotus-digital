/** Brand kits redrawn from the finished projects. Every colour, font and logo here is taken from the project's own files. */
export type Swatch = { name: string; hex: string; use: string; /** How much of the site it covers, as a rough weight. */ share: number };

export type BrandKit = {
  short: string;
  idea: string;
  logo: string;
  colourNote: string;
  colours: Swatch[];
  typeNote: string;
  headline: { font: string; use: string; sample: string };
  text: { font: string; use: string; sample: string };
  letters: { font: string; use: string };
  buttons: string;
  /** Which of the project's screenshots closes the page. The first one unless set. */
  shot?: number;
  extra: { title: string; text: string };
};

export const brandKits: Record<string, BrandKit> = {
  "tropical-treasures": {
    short: "Tropical Treasures Tours",
    idea: "A handwritten name, quiet slate colours and big photographs. The brand stays calm so the places can stand out.",
    logo: "The name looks handwritten, like a note on a postcard. There is no symbol beside it, so it has to work on its own: on navy with the tagline, in white over a photo, and dark on a plain page.",
    colourNote: "Almost everything is slate or off-white. The strong colours come from the photographs.",
    colours: [
      { name: "Cloud", hex: "#F8FAFC", use: "Page background", share: 5 },
      { name: "Slate night", hex: "#0F172A", use: "Headings and dark sections", share: 4 },
      { name: "Warm paper", hex: "#FDFBF7", use: "Travel journal pages", share: 2 },
      { name: "Slate", hex: "#475569", use: "Longer text", share: 2 },
      { name: "Navy", hex: "#012D6A", use: "Browser icon", share: 1.5 },
    ],
    typeNote: "Three typefaces, one job each. The handwriting is kept for the name and never used for anything people need to read quickly.",
    headline: { font: "Playfair Display", use: "Headlines, place names and prices", sample: "Escape to the Extraordinary" },
    text: { font: "Lato", use: "Descriptions and menus", sample: "Discover the architectural marvels and untouched beaches of the tropical coast." },
    letters: { font: "Brittany Signature", use: "The name, and nothing else" },
    buttons: "Thin outlines that fill in when you point at them, so they sit quietly on a photo.",
    extra: {
      title: "Darken the photo, then add the words",
      text: "Photos that carry large words get a dark layer first. On the home page it is 40% black. Drag the handle to see the headline with and without it.",
    },
  },
  "the-listener": {
    short: "The Listener",
    idea: "Warm browns, soft corners and one small heart. Nothing is bright or loud, because people open this app when something is weighing on them.",
    logo: "A filled heart inside a soft circle. In the app the circle gently grows and fades every three seconds, like breathing.",
    colourNote: "Even the darkest colour has some brown in it, so neither version looks cold.",
    colours: [
      { name: "Charcoal", hex: "#1A1817", use: "Dark background", share: 5 },
      { name: "Cream", hex: "#FCFAF8", use: "Light background", share: 4 },
      { name: "Blush", hex: "#F5E6E0", use: "Header, light version", share: 2 },
      { name: "Clay", hex: "#E8CFC7", use: "Your messages, light version", share: 2 },
      { name: "Cocoa", hex: "#4A3530", use: "Your messages, dark version", share: 2 },
      { name: "Heart", hex: "#9C6E65", use: "Only the heart", share: 1.3 },
    ],
    typeNote: "One plain, open typeface at a few sizes. In a private conversation, the words matter more than the lettering.",
    headline: { font: "Inter, semi-bold", use: "The opening line", sample: "Take a deep breath." },
    text: { font: "Inter, regular", use: "Messages and notes", sample: "A private, warm chat companion that’s always here to listen. Speak freely." },
    letters: { font: "Inter", use: "Round and easy to read when small" },
    buttons: "Fully rounded or softly rounded. There are no sharp corners anywhere in the app.",
    extra: {
      title: "The same room, with the lights on or off",
      text: "The light and dark versions share one family of warm colours, so the mood doesn’t change with the theme. Drag the handle to compare them.",
    },
  },
  krypton: {
    short: "KRYPTON",
    idea: "Black, hot orange and a wide slanted typeface. The page should feel like match day before anyone presses play.",
    logo: "The name is the logo. It leans forward, and the N ends in two sharp points. It sits in white in the header, and repeats in orange down the slanted panels on both sides of the opening screen.",
    colourNote: "Black covers most of the page, so a little orange goes a long way. Orange fades into red, and red into pink further down.",
    colours: [
      { name: "Black", hex: "#000000", use: "Background", share: 6 },
      { name: "Steel", hex: "#18181B", use: "Cards and panels", share: 2.5 },
      { name: "Orange", hex: "#F97316", use: "Buttons, links and frames", share: 2.5 },
      { name: "Red", hex: "#EF4444", use: "The second half of each fade", share: 1.5 },
      { name: "Pink", hex: "#EC4899", use: "Later sections", share: 1.3 },
    ],
    typeNote: "The loud typeface is saved for titles. Everything else uses the font already on your phone or computer, so there is nothing extra to load.",
    headline: { font: "Venite Adoremus", use: "Titles, in capitals", sample: "Where branches collide. Legends rise." },
    text: { font: "Your device’s own font", use: "News, game details and menus", sample: "Select your battlefield and start your journey to the top ranks" },
    letters: { font: "Venite Adoremus", use: "Capitals and numbers" },
    buttons: "Bold capitals on an orange to red fade.",
    extra: {
      title: "The trailer frame",
      text: "A glowing edge with four corner brackets, like a camera lining up a shot. It holds the trailer on the opening screen, and the register button sits across its bottom edge.",
    },
  },
  "crimson-script-refactor": {
    short: "Crimson Script",
    idea: "The red stayed and nearly everything else changed: a new mark, sharper type and a lot more empty space.",
    logo: "A C and an S written in flowing strokes, held inside curly brackets, the marks used in code. Script on the inside, software on the outside.",
    colourNote: "One red does all the pointing. It marks the main buttons, the small labels and half of the name.",
    colours: [
      { name: "Snow", hex: "#FCFCFC", use: "Light background", share: 5 },
      { name: "Ink", hex: "#0F1729", use: "Headings", share: 3 },
      { name: "Crimson", hex: "#D51A2A", use: "Buttons and small labels", share: 2.5 },
      { name: "Logo red", hex: "#C81137", use: "The mark", share: 1.5 },
      { name: "Stone", hex: "#65758B", use: "Longer text", share: 1.5 },
      { name: "Night", hex: "#0A0A0A", use: "Dark background", share: 2 },
    ],
    typeNote: "Space Grotesk has a slightly technical look, which suits a web studio. Inter keeps the longer text plain.",
    headline: { font: "Space Grotesk", use: "Headlines and card titles", sample: "Modern websites built to look sharper and perform better." },
    text: { font: "Inter", use: "Text, menus and buttons", sample: "CrimsonScript designs and develops modern websites and digital experiences for businesses." },
    letters: { font: "Space Grotesk", use: "The letters up close" },
    shot: 2,
    buttons: "One solid red button for the main step. The second choice only gets an outline.",
    extra: {
      title: "What stayed and what changed",
      text: "The old site is on the left and the new one is on the right. Drag the handle: the red carries across, while the logo, type and layout are all new.",
    },
  },
};
