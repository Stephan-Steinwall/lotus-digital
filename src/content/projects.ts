/** Projects by the studio's founder. Add one here and the home page, case studies and assistant all pick it up. */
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
  /** Wide pictures, 1920 x 1080. The first is the main one. */
  shots: Shot[];
  /** 780 x 1688 */
  phone?: Shot;
  year: string;
  role: string;
  madeWith: string;
  inProgress?: boolean;
  problem: string;
  built: string[];
  forYou: string;
};

const pic = (name: string, alt: string, caption?: string): Shot => ({ src: `/projects/${name}.webp`, alt, caption });

export const projects: Project[] = [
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
  {
    slug: "the-listener",
    name: "The Listener",
    kind: "AI chat app",
    summary: "An AI chat for people who need to let something out and don’t want it kept.",
    live: "https://the-listener-two.vercel.app/",
    home: true,
    shots: [
      pic("listener-1", "Chats with the friend, parent and partner voices, and the box for letting a thought go"),
      pic("listener-2", "The opening screen, with the words Take a deep breath, I’m here to listen"),
    ],
    phone: pic("listener-p", "The opening screen on a phone"),
    year: "2026",
    role: "Idea, design and development",
    madeWith: "Next.js, React, OpenAI",
    problem: "Many AI tools remember what you tell them and bring it up later. That can feel wrong when the subject is personal.",
    built: [
      "Three voices to talk to: a friend, a parent or a partner",
      "A box to write a thought down and let it go, with no reply",
      "No accounts and no chat history kept by the app",
      "A safety check that points people to a helpline when they may need one",
    ],
    forYou: "A business assistant needs the same care: one clear job, a voice that suits you, and firm limits.",
  },
  {
    slug: "krypton",
    name: "KRYPTON: The Siege of Champions",
    kind: "Esports event",
    summary: "A bold one-page site for a gaming tournament, with the games, news and community in one place.",
    live: "https://krypton-tournament.vercel.app/",
    home: true,
    shots: [pic("krypton-1", "Home page with the tournament title above a trailer in an orange frame")],
    phone: pic("krypton-p", "The home page on a phone"),
    year: "2025",
    role: "Design and development",
    madeWith: "Next.js, React",
    problem: "Gaming sites often feel like separate parts, with the games, the news and the community all somewhere different.",
    built: [
      "An opening screen with the trailer and a register button",
      "A card for each game in the tournament",
      "A news section people can filter by topic",
      "A WhatsApp community link, with a QR code to scan",
    ],
    forYou: "If you run events, one page with its own look can hold everything people need before the day.",
  },
  {
    slug: "crimson-script-refactor",
    name: "Crimson Script redesign",
    kind: "Website redesign",
    summary: "An older agency website, rebuilt with a clearer message and a stronger look.",
    live: "https://crimson-script-v2.vercel.app/",
    home: true,
    shots: [
      pic("crimson-1", "New home page: a clear headline and two buttons on a dark red background"),
      pic("crimson-0", "The old home page, with a white background and grey boxes", "Before the redesign"),
      pic("crimson-2", "New services section with four short cards", "After: the new services section"),
    ],
    phone: pic("crimson-p", "The new home page on a phone"),
    year: "2026",
    role: "Design and development",
    madeWith: "Next.js, React, Tailwind CSS",
    problem: "The old site had no clear order, and its text didn’t say what the business does.",
    built: [
      "One clear message and two buttons at the top of the page",
      "Services, process and contact sections in an order that makes sense",
      "A light and a dark version",
      "A layout planned for phones as well as large screens",
    ],
    forYou: "If your website feels dated, you can keep your name and colours and still get a site that feels new.",
  },
  {
    slug: "social-lanka",
    name: "Social Lanka",
    kind: "Online ordering",
    summary: "An ordering site for social media services, where customers pick a package, pay and follow their order.",
    shots: [pic("social-1", "Home page in soft blue and purple, with buttons to start an order or ask for advice")],
    phone: pic("social-p", "The home page on a phone"),
    year: "2025",
    role: "Design and full development",
    madeWith: "Next.js, Supabase, Stripe",
    problem: "People hesitate to order from a service they don’t know. They want to see the packages, how to pay and what happens next.",
    built: [
      "Packages the owner can add and edit in an admin panel",
      "Card payment, or a bank transfer with the receipt uploaded",
      "Customer accounts that show past and current orders",
      "An admin area for orders, services and customers",
    ],
    forYou: "Any business that sells set packages can take orders this way, from cleaning to tuition.",
  },
  {
    slug: "anya",
    name: "Anya",
    kind: "AI system",
    summary: "An AI system made of several helpers that share the work, instead of one assistant doing everything.",
    shots: [],
    year: "2026",
    role: "System design",
    madeWith: "A group of AI agents",
    inProgress: true,
    problem: "Most AI assistants work alone. Bigger jobs need different skills, and something to coordinate them.",
    built: [
      "Several helpers, each with its own job",
      "One layer that decides which helper does what",
      "Longer pieces of work, not only single questions",
    ],
    forYou: "It is still being built, so there is nothing to visit yet. Ask us if you have a longer process you’d like AI to help with.",
  },
];
