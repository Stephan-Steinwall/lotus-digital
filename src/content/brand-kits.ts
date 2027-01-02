/** Brand kits. Every colour, font and logo here is taken from the project's own files. For a sample, the logo is the business's and the rest is our proposal. */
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
  "isuru-furniture": {
    short: "Isuru Furniture",
    idea: "Plain pale grey, like a clean showroom floor, so the wood is the warmest thing on the page.",
    logo: "The shop’s own logo: a lion’s head over the letters i and f, fading from red to yellow. The sample sets the full name beside it in one line.",
    colourNote: "The red comes from the logo and is kept for buttons and small marks. Everything else is a cool grey.",
    colours: [
      { name: "Showroom", hex: "#F1F3F4", use: "Page background", share: 5 },
      { name: "Panel", hex: "#E4E8EA", use: "Quiet areas and switches", share: 2.5 },
      { name: "Ink", hex: "#15181A", use: "Headings and text", share: 2.5 },
      { name: "Logo red", hex: "#C92A1A", use: "Buttons and underlines", share: 1.6 },
      { name: "Steel", hex: "#4C5357", use: "Longer text", share: 1.5 },
    ],
    typeNote: "One typeface does everything. Headings are stretched wide, which gives them the weight of a shop sign.",
    headline: { font: "Archivo, wide", use: "Headings", sample: "Nearly 45 years of handcrafted furniture" },
    text: { font: "Archivo", use: "Text, menus and forms", sample: "Add what you like to your list, then ask for all the prices in one message." },
    letters: { font: "Archivo", use: "Wide and steady" },
    buttons: "A solid red button for the main step, with the same small curve on every corner.",
    extra: {
      title: "Doors that open",
      text: "The shop’s photos show its cabinets closed and open, so the sample lets people open them. Drag the handle to try this one.",
    },
  },
  "macro-cake-shop": {
    short: "MACRO",
    idea: "Cool studio grey and a single red, so the colours of the cakes do the work.",
    logo: "The shop’s own logo: the name in a red frame, with a gap at the bottom for “The cake shop”. It stays at the top left of every page.",
    colourNote: "The greys match the backdrop in the shop’s cake photos, so each photo blends into the page.",
    colours: [
      { name: "Studio", hex: "#ECEEF2", use: "Page background", share: 5 },
      { name: "Backdrop", hex: "#CDD2DB", use: "Behind the main cake", share: 2.5 },
      { name: "Ink", hex: "#18161B", use: "Headings and text", share: 2.5 },
      { name: "Frame red", hex: "#BF141B", use: "Buttons and the current page", share: 1.7 },
      { name: "Icing", hex: "#B0182A", use: "Words on the cake", share: 1.3 },
    ],
    typeNote: "A tall, fine serif for headings, a plain one for reading, and a round script used only for icing.",
    headline: { font: "Libre Caslon Display", use: "Headings", sample: "Put a name on a MACRO cake" },
    text: { font: "Hanken Grotesk", use: "Text, prices and forms", sample: "Find one you like and ask for something similar. Colours, words and size can all change." },
    letters: { font: "Libre Caslon Display", use: "Thin lines and sharp ends" },
    buttons: "Fully rounded. Red for the main step, and ink for the choice you have made.",
    extra: {
      title: "Words in icing",
      text: "The letters lie flat on top of the cake and shrink to fit between the flowers. Type a name to see it.",
    },
  },
  "alexis-guest-house": {
    short: "The Alexis’s",
    idea: "Sea air by day and a lamp at the gate by night. The yellow is the light guests look for when they arrive.",
    logo: "We didn’t find a logo, so the name is set in type for the sample. The lettering follows the name painted on the gate and on the boat’s sail.",
    colourNote: "Pale blues from the sea, one dark blue green close to the gate, and a lamp yellow for the button that matters.",
    colours: [
      { name: "Sea air", hex: "#F4F9FA", use: "Page background", share: 5 },
      { name: "Morning", hex: "#DCEBEF", use: "Quiet sections", share: 2.5 },
      { name: "Gate", hex: "#0D2B33", use: "Headings and dark areas", share: 2.8 },
      { name: "Lamp", hex: "#FFC53D", use: "Buttons and the time slider", share: 1.8 },
      { name: "Mist", hex: "#A9C5CC", use: "Lines", share: 1.3 },
    ],
    typeNote: "A slab serif with square feet, like painted sign letters, and a friendly plain typeface for the details.",
    headline: { font: "Zilla Slab", use: "Headings and times", sample: "7 km from the airport, two minutes from the beach" },
    text: { font: "Figtree", use: "Text and forms", sample: "Set your landing time and see when you will reach our gate." },
    letters: { font: "Zilla Slab", use: "Square feet, like a painted sign" },
    buttons: "Lamp yellow with dark letters, and a small curve on the corners.",
    extra: {
      title: "The sky follows your flight",
      text: "On the sample, the sky changes with the landing time you choose. Drag the handle to go from night to afternoon.",
    },
  },
  "cafe-meltora": {
    short: "Café Meltora",
    idea: "Yellow like the neon sign over the door, with one dark maroon to read by.",
    logo: "The round badge is the café’s own. For the large name, the sample uses a brush script close to the neon sign.",
    colourNote: "Two yellows and one maroon. The other colours on the page come from the gelato.",
    colours: [
      { name: "Neon yellow", hex: "#FFD84D", use: "Page background", share: 5 },
      { name: "Vanilla", hex: "#FFF3C4", use: "Second background", share: 2.8 },
      { name: "Maroon", hex: "#4A1A1E", use: "Text and buttons", share: 2.5 },
      { name: "Cocoa", hex: "#6D383C", use: "Longer text", share: 1.4 },
      { name: "Mango", hex: "#FFCB1F", use: "Highlights", share: 1.3 },
    ],
    typeNote: "The script is for the café’s name only. A round, bold typeface does the rest.",
    headline: { font: "Gabarito", use: "Headings and menu", sample: "Build your cone" },
    text: { font: "Gabarito", use: "Text and prices", sample: "Homemade gelato, coffee and toasted sandwiches on Cross Road, Mount Lavinia." },
    letters: { font: "Gabarito", use: "Round and friendly" },
    buttons: "Maroon and fully rounded, like a scoop.",
    extra: {
      title: "The melting edge",
      text: "Where the yellow meets a photo, it drips. It appears in a few places and is the only decoration on the site.",
    },
  },
  "the-octa": {
    short: "The Octa",
    idea: "Octa means eight, and an 8 is two circles. So the plates, arches, buttons and panels are all round.",
    logo: "The café’s own logo: a ribbon 8 above the name, with the O and the C linked. The 8 works alone in small spaces.",
    colourNote: "Mint from the ribbed counter in the café, and amber from the wood on top of it.",
    colours: [
      { name: "Pale mint", hex: "#E6F3EC", use: "Page background", share: 5 },
      { name: "Mint", hex: "#D6EADF", use: "Sections", share: 3 },
      { name: "Counter", hex: "#B4D3C5", use: "Ribs and lines", share: 1.8 },
      { name: "Night green", hex: "#12261F", use: "Text and buttons", share: 2.5 },
      { name: "Amber", hex: "#EB9938", use: "The counter top and underlines", share: 1.5 },
    ],
    typeNote: "Federo has soft, slightly flared strokes that sit well beside the logo. Albert Sans keeps the menu easy to read.",
    headline: { font: "Federo", use: "Headings and dish groups", sample: "Dinner, high tea and bring your own bottle" },
    text: { font: "Albert Sans", use: "Text and prices", sample: "Tap the plus to build your order, then send it on WhatsApp." },
    letters: { font: "Federo", use: "Flared and a little old-fashioned" },
    buttons: "Fully rounded and dark green. Small links get an amber line.",
    extra: {
      title: "From the counter to the page",
      text: "The café’s counter has mint ribs under a wooden top. The sample repeats it behind the name and around the booking form.",
    },
  },
  "shan-furniture": {
    short: "SHAN Furniture",
    idea: "Cool blue behind warm wood. The background is never brown, so every carved line stays clear.",
    logo: "We didn’t find a logo, so the name is set in type for the sample: SHAN large and heavy, with Furniture under it.",
    colourNote: "Blue sits opposite orange brown, which makes teak look richer. Wood brown itself is used only for the current page and thin lines.",
    colours: [
      { name: "Workshop", hex: "#E9F1F4", use: "Page background", share: 4.5 },
      { name: "Wall", hex: "#C3D9E2", use: "Behind the furniture", share: 3 },
      { name: "Floor", hex: "#AECAD5", use: "Under the furniture", share: 2 },
      { name: "Ink blue", hex: "#112A35", use: "Text and buttons", share: 2.5 },
      { name: "Teak", hex: "#97480F", use: "Current page and lines", share: 1.3 },
    ],
    typeNote: "A humanist sans with strokes that swell and narrow, a little like cuts made with a chisel.",
    headline: { font: "Alegreya Sans, black", use: "Headings", sample: "Carved all the way down the back" },
    text: { font: "Alegreya Sans", use: "Text and forms", sample: "Choose what you know and leave the rest. We will ask on WhatsApp." },
    letters: { font: "Alegreya Sans, black", use: "Heavy, with cut ends" },
    buttons: "Square corners, like a joint in wood. Dark for the main step and white for the second.",
    extra: {
      title: "One chair, five seats",
      text: "The seat cloth is a separate layer, so one photo can show every colour. In the sample, people choose the colour and turn the chair around.",
    },
  },
  "templers-cafe": {
    short: "The Templers Cafe",
    idea: "The orange sign is what people see from the road, so it became the whole look.",
    logo: "The sample sets the name in heavy capitals on orange slats, like the sign over the door. The café’s own round sign stays in the photos.",
    colourNote: "Orange and near black, both from the front of the café. The food brings the rest.",
    colours: [
      { name: "Shutter black", hex: "#17130F", use: "Page background", share: 5 },
      { name: "Sign orange", hex: "#F0693C", use: "Signs, buttons and the week", share: 2.8 },
      { name: "Panel", hex: "#25201A", use: "Menus and forms", share: 2.3 },
      { name: "Steel", hex: "#3A342C", use: "Borders", share: 1.3 },
      { name: "Chalk", hex: "#F1F0EC", use: "Text", share: 1.7 },
    ],
    typeNote: "A heavy serif like the letters on the sign, and a clean sans for the long menu.",
    headline: { font: "Source Serif 4, black", use: "Headings and days", sample: "A different plate each day" },
    text: { font: "Montserrat", use: "Text and prices", sample: "English breakfast, pancakes, waffles or a fruit bowl, from 7:30 in the morning until we close." },
    letters: { font: "Source Serif 4, black", use: "The weight of the sign" },
    buttons: "Square and orange with dark letters. Nothing is round except a plate of food.",
    extra: {
      title: "From the street to the screen",
      text: "The slats, the heavy letters and the dark line below them all come from the front of the café.",
    },
  },
};
