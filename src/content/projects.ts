/** Samples we designed for local businesses, then projects by the studio's founder. Add one here and the home page, case studies and assistant all pick it up. */
/** `caption` shows under the picture, for when the difference matters. */
export type Shot = { src: string; alt: string; caption?: string };

export type Project = {
  slug: string;
  name: string;
  kind: string;
  summary: string;
  /** Leave out when there is nothing public to open. */
  live?: string;
  /** Shown on the home page as well as on /projects. */
  home?: boolean;
  /** Our own proposal. The business hasn't ordered or approved it, so every page about it says so and stays out of search engines. */
  sample?: { about: string; /** Where the photos came from. */ photos: string };
  /** Wide pictures, 1920 x 1080. The first is the main one. */
  shots: [Shot, ...Shot[]];
  /** 780 x 1688 */
  phone: Shot;
  year: string;
  role: string;
  madeWith: string;
  /** For a sample: what we think the business needs. */
  problem: string;
  built: string[];
  forYou: string;
};

const pic = (name: string, alt: string, caption?: string): Shot => ({ src: `/projects/${name}.webp`, alt, caption });

export const projects: Project[] = [
  {
    slug: "isuru-furniture",
    name: "Isuru Furniture",
    kind: "Furniture shop",
    summary: "Carved cabinets that open when you tap them, and a list that asks for every price in one WhatsApp message.",
    live: "https://isuru-sample-lotusdigital.vercel.app",
    home: true,
    sample: {
      about: "A family furniture business in Moratumulla, Moratuwa. For nearly 45 years it has made sofas, dining sets, beds, wardrobes and carved cabinets, and it also makes pieces to order.",
      photos: "the shop’s public Facebook and Instagram pages",
    },
    shots: [
      pic("isuru-1", "Home page: a carved wooden cabinet unfolded into a home bar, with buttons to close it again"),
      pic("isuru-2", "Furniture page with pieces sorted by room"),
      pic("isuru-3", "Payments page that splits a price into three parts"),
    ],
    phone: pic("isuru-p", "The home page on a phone"),
    year: "2026",
    role: "Design and development",
    madeWith: "HTML, CSS, JavaScript",
    problem: "The pieces are spread over years of social media posts. The shop needs one place to show its range, take custom orders and explain the ways to pay.",
    built: [
      "Cabinets and wardrobes that open when you tap them",
      "A list that asks for all the prices in one WhatsApp message",
      "A custom order form for size, wood colour and fabric",
      "A calculator that shows a price as three payments",
    ],
    forYou: "If people ask you for prices all day, a list like this turns ten messages into one.",
  },
  {
    slug: "macro-cake-shop",
    name: "MACRO The Cake Shop",
    kind: "Cake shop",
    summary: "Type a name and see it iced on the cake, then order the cake or fill a basket from the counter.",
    live: "https://macro-sample-lotusdigital.vercel.app",
    home: true,
    sample: {
      about: "A cake shop on Zoo Road, Dehiwala, open every day from 6 am to 10 pm. It makes cakes for birthdays, weddings and other occasions, and sells buns, slices and savouries at the counter.",
      photos: "the shop’s public Facebook page",
    },
    shots: [
      pic("macro-1", "Home page: the name Amma iced in red on a white cake with flowers"),
      pic("macro-2", "Design a cake page with a form beside the cake"),
      pic("macro-3", "Cakes sorted by occasion"),
    ],
    phone: pic("macro-p", "The home page on a phone"),
    year: "2026",
    role: "Design and development",
    madeWith: "HTML, CSS, JavaScript",
    problem: "A custom cake needs the words, flavour, size and date. Someone buying buns only needs a price list. The website has to make both quick.",
    built: [
      "A cake on the home page that shows the name you type, in icing",
      "An order form for the words, flavour, date and number of people",
      "Cakes sorted by occasion, from birthdays to a Nikkah",
      "Counter items with prices, and a basket that goes to WhatsApp",
    ],
    forYou: "If you make things to order, let people see their own version before they ask. It gives them a reason to send the message.",
  },
  {
    slug: "alexis-guest-house",
    name: "The Alexis’s Guest House",
    kind: "Guest house",
    summary: "Guests set their landing time and see when they will reach the gate, then book with the family directly.",
    live: "https://alexis-sample-lotusdigital.vercel.app",
    home: true,
    sample: {
      about: "A family guest house in Wellaweediya, Negombo, about 7 km from the airport and two minutes’ walk from the beach. The same family runs boat trips on the lagoon.",
      photos: "the guest house’s public Booking.com page",
    },
    shots: [
      pic("alexis-1", "Home page: a fishing boat on the beach, with a slider for the time your flight lands"),
      pic("alexis-2", "Lagoon page with painted boats tied up beside the trees"),
      pic("alexis-3", "Directions page with the guest house gate at night"),
    ],
    phone: pic("alexis-p", "The home page on a phone"),
    year: "2026",
    role: "Design and development",
    madeWith: "HTML, CSS, JavaScript",
    problem: "Many guests arrive by plane, some of them late. They need to know how to get there and whether check-in will still be open, and the family needs a way to take bookings directly.",
    built: [
      "A landing time slider that works out when you reach the gate",
      "A sky that changes from morning to night as you move it",
      "A booking form that sends the flight number and pickup on WhatsApp",
      "The address in large letters, to show a driver",
    ],
    forYou: "If you run a small hotel or villa, answer the arrival questions first. Guests who know how they will get there find it easier to book.",
  },
  {
    slug: "cafe-meltora",
    name: "Café Meltora",
    kind: "Gelato café",
    summary: "A bright yellow site where people stack their own cone and see what it costs.",
    live: "https://meltora-sample-lotusdigital.vercel.app",
    sample: {
      about: "A gelato café on Cross Road, Mount Lavinia, that opened in September 2026. It serves homemade gelato, coffee and toasted sandwiches in a room full of paintings.",
      photos: "the café’s public Facebook and Google pages",
    },
    shots: [
      pic("meltora-1", "Home page: the café’s name over melting yellow and tubs of gelato"),
      pic("meltora-2", "Cone builder with passion fruit and pistachio scoops"),
      pic("meltora-3", "Visit page with the yellow neon sign above the door"),
    ],
    phone: pic("meltora-p", "The home page on a phone"),
    year: "2026",
    role: "Design and development",
    madeWith: "HTML, CSS, JavaScript",
    problem: "A new café has to be found first. People nearby should be able to see the flavours, the prices and the opening hours before they set out.",
    built: [
      "A cone builder for up to three flavours, with the price",
      "The full menu, with a list to read out when you call",
      "Opening hours that show whether the café is open now",
      "A page about the art on the walls",
    ],
    forYou: "If you have just opened, one playful page can show people what you sell and how to reach you.",
  },
  {
    slug: "the-octa",
    name: "The Octa",
    kind: "Café and restaurant",
    summary: "One site for dinner, high tea, parties and bring your own bottle evenings, each with its own booking.",
    live: "https://octa-sample-lotusdigital.vercel.app",
    sample: {
      about: "A café in Pietersz Place, Nugegoda, serving Sri Lankan and Asian food. It also holds bring your own bottle evenings, high tea twice a month and private parties.",
      photos: "the café’s public Facebook page",
    },
    shots: [
      pic("octa-1", "Home page: eight round plates above a mint counter with the name on it"),
      pic("octa-2", "Menu page with prices and a button to add each dish"),
      pic("octa-3", "Booking page with a choice of four occasions"),
    ],
    phone: pic("octa-p", "The home page on a phone"),
    year: "2026",
    role: "Design and development",
    madeWith: "HTML, CSS, JavaScript",
    problem: "There are four different reasons to visit, and each booking needs different details. One phone number for everything means a lot of questions back and forth.",
    built: [
      "A booking form that changes with the occasion",
      "The menu with prices, and orders sent on WhatsApp",
      "A calendar that marks the high tea days",
      "A calculator for how much kottu a party needs",
    ],
    forYou: "If you offer more than one thing, give each its own page and its own short form.",
  },
  {
    slug: "shan-furniture",
    name: "SHAN Furniture",
    kind: "Furniture workshop",
    summary: "A carved chair you can turn around, and an order form for pieces made for one home at a time.",
    live: "https://shan-sample-lotusdigital.vercel.app",
    sample: {
      about: "A workshop in Katukurunda, Moratuwa, that makes and carves teak and mahogany furniture to order, from dining tables to kitchens and doors. It has sent pieces as far as the United States.",
      photos: "the workshop’s public Facebook page",
    },
    shots: [
      pic("shan-1", "Home page: the carved back of a teak chair beside the name SHAN Furniture"),
      pic("shan-2", "Carving page with a table top cut through in a flower pattern"),
      pic("shan-3", "Order page with a chair and a choice of seat colours"),
    ],
    phone: pic("shan-p", "The home page on a phone"),
    year: "2026",
    role: "Design and development",
    madeWith: "HTML, CSS, JavaScript",
    problem: "Every piece is made for one home, so there is no price list to show. People need to see the carving up close, then describe what they want without being in the workshop.",
    built: [
      "A chair that turns around and changes its seat colour",
      "A light you can move across the carving",
      "A picture of the dining set with as many chairs as you need",
      "An order form that also works for customers abroad",
    ],
    forYou: "If your work is in the details, let people look closely before you ask them to order.",
  },
  {
    slug: "templers-cafe",
    name: "The Templers Cafe",
    kind: "Café",
    summary: "A dark site built around the café’s orange sign, with the dish of the day first.",
    live: "https://templers-sample-lotusdigital.vercel.app",
    sample: {
      about: "A café on Templers Road, Mount Lavinia, open every day from 7:30 am to 10 pm. It serves all-day breakfast, coffee and a special that changes through the week, and it caters for events.",
      photos: "the café’s public Facebook page",
    },
    shots: [
      pic("templers-1", "Home page: the orange sign above the café’s front door and plants"),
      pic("templers-2", "This week page with a different dish for each day"),
      pic("templers-3", "Menu page with breakfast prices"),
    ],
    phone: pic("templers-p", "The home page on a phone"),
    year: "2026",
    role: "Design and development",
    madeWith: "HTML, CSS, JavaScript",
    problem: "The special changes from day to day and the menu is long. Regular customers should see today’s dish first, and everyone else should be able to order without scrolling through posts.",
    built: [
      "A page for the week, with today’s dish marked",
      "The full menu with prices, and orders sent on WhatsApp",
      "A catering form for lunch boxes and parties",
      "Opening hours, directions and parking",
    ],
    forYou: "If your menu changes often, put today first and let the rest wait one tap away.",
  },
  {
    slug: "tropical-treasures",
    name: "Tropical Treasures Tours",
    kind: "Tours and travel",
    summary: "A travel site that brings places to stay, activities and travel stories together, with enquiries on WhatsApp.",
    live: "https://tropical-treasures.vercel.app/",
    home: true,
    shots: [
      pic("tropical-1", "Home page: the words Escape to the Extraordinary over a photo of the coast from above"),
      pic("tropical-2", "Galle Fort Heritage page with a large photo, a description and a starting price"),
      pic("tropical-3", "Journal story about Nuwara Eliya with a photo of a train in the hills"),
    ],
    phone: pic("tropical-p", "The home page on a phone"),
    year: "2025",
    role: "Design and development",
    madeWith: "Next.js, React, Tailwind CSS",
    problem: "Travel sites tend to offer either beautiful pictures or a booking form. Someone who is still deciding on a trip needs both, close together.",
    built: [
      "Six destinations, each with its own page and starting price",
      "Activities such as a tea tasting and a safari, with prices",
      "A travel journal that gives people a reason to keep reading",
      "A booking button that opens WhatsApp with the message already started",
    ],
    forYou: "If you run a hotel, villa or tour company, a site like this can take a guest from a photo to a message.",
  },
];

export const samples = projects.filter((p) => p.sample);
export const finished = projects.filter((p) => !p.sample);
