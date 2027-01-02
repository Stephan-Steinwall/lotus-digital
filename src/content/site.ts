/**
 * Every fact the site and the assistant use lives here.
 * Change a price or a rule once and both stay in step.
 */
export const site = {
  name: "Lotus Digital",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://lotus-digital.vercel.app",
  tagline: "Websites, online stores and web applications for any business",
  country: "Sri Lanka",
  replyTime: "one business day",
  /**
   * Where the contact form and the assistant send people.
   * "whatsapp" opens a chat with the message already written.
   * "email" sends it through Resend, and needs the Resend values from .env.example.
   */
  enquiriesBy: "whatsapp" as "whatsapp" | "email",
  /** Country code first, digits only. */
  whatsapp: "94753515818",
  whatsappLabel: "+94 75 351 5818",
  /** Shown only when set, so the site never lists a dead address. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  /** A made-up Miami tour company with a working AI agent. Visitors can try it. */
  agentDemo: "https://saltpalm-tours.vercel.app",
  /** The owner's side of that demo: made-up guests, plus the visitor's own request. */
  ownerDemo: "https://saltpalm-tours.vercel.app/owner-demo",
} as const;

export type SceneId = "lotus" | "hotel" | "tours" | "food" | "shop" | "clinic" | "company";

export const industries: {
  id: Exclude<SceneId, "lotus">;
  name: string;
  line: string;
  does: string[];
  ask: string;
}[] = [
  {
    id: "hotel",
    name: "Hotels and villas",
    line: "Let guests book with you directly, not only through a booking site.",
    does: ["Room pages with dates and rates", "Direct bookings with a deposit", "Pages in your guests’ languages"],
    ask: "What would you build for a small hotel?",
  },
  {
    id: "tours",
    name: "Tours and travel",
    line: "Turn “how much for two?” into a trip with dates and a deposit.",
    does: ["Itineraries with clear prices", "Enquiries that include dates and group size", "Photo pages that load on hotel Wi-Fi"],
    ask: "What would a tour company’s website need?",
  },
  {
    id: "food",
    name: "Restaurants and cafes",
    line: "A menu people can read on a phone, without downloading a PDF.",
    does: ["A menu you can update yourself", "Table bookings and pickup orders", "Opening hours and directions up front"],
    ask: "Can you build a restaurant site with online orders?",
  },
  {
    id: "shop",
    name: "Shops and brands",
    line: "Keep selling after the shutters come down.",
    does: ["Products, stock and delivery fees", "Card payments and cash on delivery", "Order updates for customers"],
    ask: "How much is an online store?",
  },
  {
    id: "clinic",
    name: "Clinics and practices",
    line: "Easy to book, and careful with private details.",
    does: ["Appointment requests that reach the right desk", "Secure forms with a privacy notice", "Answers to what people ask before they call"],
    ask: "How do you keep patient details safe on a clinic website?",
  },
  {
    id: "company",
    name: "Companies and web apps",
    line: "Replace the spreadsheet everyone is afraid to touch.",
    does: ["Staff portals and dashboards", "Logins with the right access for each role", "Large sites built and released in stages"],
    ask: "Can you build an internal system for our company?",
  },
];

export const services = [
  { id: "sites", name: "Business websites", text: "A clear site that explains what you do and makes it easy to contact you.",
    features: ["Up to 5 pages, made for phones", "Edit text and photos yourself", "Set up so Google can find you", "Domain and hosting, first year"], scene: "hotel" },
  { id: "stores", name: "Online stores", text: "Products, checkout, local payments and order tracking.",
    features: ["Products, stock and orders", "Cards and cash on delivery", "Delivery fees at checkout", "Order tracking"], scene: "shop" },
  { id: "apps", name: "Web applications", text: "Booking tools, portals and products your customers log in to.",
    features: ["Customer logins", "Bookings and payments", "Staff dashboards", "Use on phone or computer"], scene: "tours" },
  { id: "enterprise", name: "Company systems", text: "Large sites and internal tools, planned with your team and released in stages.",
    features: ["Staff roles and permissions", "Approvals and reports", "Links to tools you already use"], scene: "company" },
  { id: "assistants", name: "AI assistants", text: "Answers customers and collects their details, day and night.",
    features: ["English, Sinhala and Tamil", "Only uses facts you approve", "Collects names and needs", "Hands over to you on WhatsApp"], scene: "lotus" },
  { id: "care", name: "Security and care", text: "A one-time fix pack for the site you already have, or a care plan that looks after it every month.",
    features: ["Fix pack: top three problems", "Care plan: weekly backups", "Care plan: updates, monitoring", "Care plan: small changes"], scene: "clinic" },
] as const;

export const process_ = [
  { title: "Talk", text: "Tell us what you run and what isn’t working. The first call is free." },
  { title: "Agree a price", text: "You get a fixed quote in writing. Work starts after half is paid." },
  { title: "Build", text: "You see the real site as it grows, with two rounds of changes included." },
  { title: "Launch", text: "You pay the other half, we go live, and we can look after it from there." },
];

export const prices: { name: string; price: string; from: boolean; per?: string; gets: string[] }[] = [
  {
    name: "Business or portfolio website",
    price: "30,000",
    from: true,
    gets: [
      "Domain and hosting for the first year",
      "Up to 5 pages that work well on phones",
      "Admin panel (CMS) to edit text and photos yourself",
      "SEO setup, so Google can find and read your pages",
      "Maintenance for the first 3 months",
      "Safe forms and a privacy notice",
    ],
  },
  {
    name: "Online store",
    price: "75,000",
    from: true,
    gets: [
      "Everything in the business website",
      "Admin panel for products, stock and orders",
      "Card payments and cash on delivery",
      "Delivery fees worked out at checkout",
      "Order tracking for your customers",
    ],
  },
  {
    name: "Fix pack",
    price: "10,000",
    from: true,
    gets: ["The three most important problems on your current site, fixed", "A short list of what we changed"],
  },
  {
    name: "Care plan",
    price: "6,500",
    from: false,
    per: "a month",
    gets: ["Updates, weekly backups and monitoring", "30 minutes of small changes each month"],
  },
];

export const fasterDelivery = {
  title: "Need it sooner?",
  text: "You can pay extra for faster delivery. We agree the date and the extra cost in writing before work starts.",
};

export const priceNote =
  "After the first year, you pay the domain and hosting renewals. Payment companies charge their own fees. Web applications, company systems and AI assistants are quoted after a first call, because no two are alike.";

export const faqs = [
  { q: "Do you only work with certain businesses?", a: "No. The examples on this page are common ones. If you have customers, staff or bookings to deal with, we can build for you." },
  { q: "How long does it take?", a: "Most websites take 3 to 6 weeks. Stores and systems take longer, and we agree the dates before work starts. You can pay extra for faster delivery." },
  { q: "I already have a website. Can you fix it?", a: "Yes. The fix pack fixes the three most important problems on your current site, and you get a short list of what we changed." },
  { q: "Who owns the site?", a: "You do. The domain, hosting and payment accounts are in your name from the first day. We cover the first year of domain and hosting, and you pay the renewals after that." },
  { q: "Can you help with the new data protection law?", a: "We handle the website side, such as privacy notices, secure forms and backups. For legal advice, please speak to a lawyer." },
  { q: "What if I need changes later?", a: "You can edit text and photos yourself in the admin panel. The care plan includes 30 minutes of small changes each month. We quote bigger changes first, and you can stop with 30 days’ notice." },
];
