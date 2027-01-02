# Lotus Digital

The studio's website, with an AI assistant that answers questions about services and prices.

## Run it

1. `npm install`
2. Copy `.env.example` to `.env.local` and fill in the values you have.
3. `npm run dev`, then open http://localhost:3000

Without `ANTHROPIC_API_KEY` the site still works, and the assistant points people to the contact form.
The contact form and the assistant open WhatsApp with the message already written. The number is in `src/content/site.ts`. To use email through Resend instead, set `enquiriesBy` to `"email"` there and fill in the Resend values.

## Where things are

- `src/content/site.ts`: services, prices, process and FAQ. The page and the assistant both read this file, so change a price here once.
- `src/content/projects.ts`: projects and their case studies. Pictures are in `public/projects`. Give a project `sample` when it is our own proposal: its pages then say it isn't official and stay out of search engines.
- `src/content/brand-kits.ts`: the brand kit page of each project. Logos and photos are in `public/brand`.
- `src/lib/assistant.ts`: the assistant's instructions and limits.
- `src/app/api/chat/route.ts`: the assistant's replies and rate limits.
- `src/app/api/contact/route.ts`: the contact form, used only when enquiries go by email.
- `art/`: the flat tile drawings. `node scripts/render-art.mjs` adds light and shadow and saves them to `public/scenes/`.
- `src/fonts/`: the heading font, stored here so builds never wait for a download.

On Vercel, set the same values from `.env.example` under Project Settings, Environment Variables.
