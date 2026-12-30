import { Resend } from "resend";
import { site } from "@/content/site";

export type Field = [label: string, value: string];

export function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.replace(/\u0000/g, "").trim().slice(0, max) : "";
}

export function isEmail(value: string): boolean {
  return /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(value);
}

/** Everything a visitor typed is escaped before it goes into an email. */
function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (ch) => `&#${ch.charCodeAt(0)};`);
}

const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ");

function layout(title: string, body: string): string {
  return `<!DOCTYPE html><html lang="en"><body style="margin:0;background:#f1f5ec;font-family:system-ui,sans-serif;color:#10261c">
<table width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px"><tr><td align="center">
<table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:#ffffff">
<tr><td style="background:#10261c;color:#bff747;padding:22px 28px;font-size:20px;font-weight:700">${title}</td></tr>
<tr><td style="padding:28px;font-size:15px;line-height:1.6">${body}</td></tr>
</table></td></tr></table></body></html>`;
}

function mailer() {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) return null;
  return {
    resend: new Resend(key),
    to,
    from: process.env.CONTACT_FROM_EMAIL || `${site.name} <onboarding@resend.dev>`,
  };
}

/** Emails an enquiry to the owner. Returns false if it could not be sent. */
export async function sendEnquiry(opts: {
  source: "contact form" | "website assistant";
  name: string;
  fields: Field[];
  message: string;
  replyTo?: string;
}): Promise<boolean> {
  const mail = mailer();
  if (!mail) {
    console.error("Enquiry not sent: RESEND_API_KEY or CONTACT_TO_EMAIL is missing.");
    return false;
  }
  const rows = opts.fields
    .filter(([, value]) => value)
    .map(([label, value]) => `<tr><td style="padding:6px 16px 6px 0;color:#4c6156;vertical-align:top">${label}</td><td style="padding:6px 0">${escapeHtml(value)}</td></tr>`)
    .join("");
  try {
    const { error } = await mail.resend.emails.send({
      from: mail.from,
      to: mail.to,
      ...(opts.replyTo ? { replyTo: opts.replyTo } : {}),
      subject: oneLine(`New enquiry from ${opts.name} (${opts.source})`),
      html: layout("New enquiry", `<table cellpadding="0" cellspacing="0">${rows}</table><p style="white-space:pre-line;border-top:1px solid #d7e0d2;padding-top:16px">${escapeHtml(opts.message)}</p>`),
    });
    if (error) console.error("Enquiry email rejected:", error.name);
    return !error;
  } catch (err) {
    console.error("Enquiry email failed:", err instanceof Error ? err.name : "unknown");
    return false;
  }
}

export async function sendReceipt(name: string, to: string): Promise<void> {
  const mail = mailer();
  if (!mail) return;
  try {
    const { error } = await mail.resend.emails.send({
      from: mail.from,
      to,
      subject: `We have your message, from ${site.name}`,
      html: layout("We have your message", `<p>Hi ${escapeHtml(name)},</p><p>Thanks for getting in touch. We read every message ourselves and will reply within ${site.replyTime}.</p><p>If you want to add anything, reply to this email.</p><p>${site.name}</p>`),
      replyTo: mail.to,
    });
    if (error) console.warn("Receipt email rejected:", error.name);
  } catch {
    console.warn("Receipt email failed.");
  }
}
