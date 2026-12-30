import { site } from "@/content/site";
import { clean, isEmail, sendEnquiry, sendReceipt } from "@/lib/enquiry";
import { allow, clientIp, sameOrigin } from "@/lib/rate-limit";

export async function POST(request: Request): Promise<Response> {
  if (site.enquiriesBy !== "email") return Response.json({ error: "Please contact us on WhatsApp." }, { status: 404 });
  if (!sameOrigin(request)) return Response.json({ error: "Request not allowed." }, { status: 403 });
  if (!allow(`contact:${clientIp(request)}`, 5, 60 * 60 * 1000)) {
    return Response.json({ error: "Too many messages. Please try again in an hour." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ error: "We couldn’t read that message." }, { status: 400 });
  }

  // Hidden field that only bots fill in.
  if (clean(body.company_website_check, 200)) return Response.json({ success: true });

  const name = clean(body.name, 100);
  const email = clean(body.email, 254);
  const message = clean(body.message, 3000);
  if (!name || !isEmail(email) || !message) {
    return Response.json({ error: "Please add your name, a valid email address and a message." }, { status: 422 });
  }

  const sent = await sendEnquiry({
    source: "contact form",
    name,
    replyTo: email,
    message,
    fields: [
      ["Name", name],
      ["Email", email],
      ["Business", clean(body.businessName, 150)],
      ["Type", clean(body.businessType, 80)],
      ["Website", clean(body.website, 300)],
      ["Has a website", clean(body.websiteStatus, 80)],
      ["Needs", clean(body.projectType, 80)],
    ],
  });
  if (!sent) return Response.json({ error: "Your message didn’t send." }, { status: 502 });

  await sendReceipt(name, email);
  return Response.json({ success: true });
}
