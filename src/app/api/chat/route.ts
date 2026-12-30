import Anthropic from "@anthropic-ai/sdk";
import { site } from "@/content/site";
import { SYSTEM_PROMPT } from "@/lib/assistant";
import { clean, isEmail, sendEnquiry } from "@/lib/enquiry";
import { allow, clientIp, sameOrigin } from "@/lib/rate-limit";
import { whatsappLink } from "@/lib/whatsapp";

export const maxDuration = 60;

const MODEL = process.env.CLAUDE_MODEL || "claude-haiku-5-5";
/** Haiku is cheap enough to think a little longer, which mostly helps its Sinhala and Tamil. */
const EFFORT = MODEL.startsWith("claude-haiku") ? "medium" : "low";
const MAX_TURNS = 24;
const MAX_CHARS = 800;

type Beta = Anthropic.Beta.Messages.BetaMessageParam;

const enquiryTool: Anthropic.Beta.Messages.BetaTool = {
  name: "send_enquiry",
  description:
    "Emails the visitor's details to the studio. Use only after the visitor has confirmed the details and clearly agreed to send them.",
  eager_input_streaming: true,
  input_schema: {
    type: "object",
    properties: {
      name: { type: "string", description: "The visitor's name" },
      contact: { type: "string", description: "Their email address or phone number, exactly as given" },
      business: { type: "string", description: "Their business and what kind it is" },
      need: { type: "string", description: "What they want, in one or two sentences" },
      budget: { type: "string", description: "Rough budget, if they gave one" },
      call_time: { type: "string", description: "A good time to call, if they gave one" },
    },
    required: ["name", "contact", "business", "need"],
    additionalProperties: false,
  },
};

const whatsappTool: Anthropic.Beta.Messages.BetaTool = {
  name: "prepare_whatsapp",
  description:
    "Shows the visitor a button that opens WhatsApp with their details already written. It sends nothing by itself: the visitor presses send in WhatsApp.",
  eager_input_streaming: true,
  input_schema: {
    type: "object",
    properties: {
      name: { type: "string", description: "The visitor's name" },
      business: { type: "string", description: "Their business and what kind it is" },
      need: { type: "string", description: "What they want, in one or two sentences, in their language and in the first person, as if they wrote it ('I want...'). Only what they told you." },
      budget: { type: "string", description: "Rough budget, if they gave one" },
    },
    required: ["name", "business", "need"],
    additionalProperties: false,
  },
};

const TOOL = site.enquiriesBy === "whatsapp" ? whatsappTool : enquiryTool;

type Handover = { ok: false; text: string } | { ok: true; text: string; link: string; details: Record<string, string> };

function prepareWhatsapp(input: unknown): Handover {
  const data = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const name = clean(data.name, 100);
  const business = clean(data.business, 300);
  const need = clean(data.need, 1000);
  const budget = clean(data.budget, 200);
  if (!name || !business || !need) return { ok: false, text: "Not ready: name, business and need are required." };
  return {
    ok: true,
    text: "The visitor now sees a button that opens WhatsApp with these details. Nothing has been sent yet.",
    link: whatsappLink([
      ["", `Hi ${site.name}, I’m ${name}.`],
      ["", need],
      ["Business", business],
      ["Budget", budget],
    ]),
    details: { name, business, need, ...(budget ? { budget } : {}) },
  };
}

/** Accepts plain text turns only: they must alternate and start and end with the visitor. */
function readMessages(body: unknown): Beta[] | null {
  const raw = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_TURNS) return null;
  const out: Beta[] = [];
  for (const [i, item] of raw.entries()) {
    const role = i % 2 === 0 ? "user" : "assistant";
    const m = item as { role?: unknown; content?: unknown; handover?: unknown } | null;
    if (m?.role !== role || typeof m.content !== "string") return null;
    const content = m.content.trim();
    if (!content || content.length > (role === "user" ? MAX_CHARS : 4000)) return null;
    // Replays the WhatsApp button from an earlier reply, so the assistant knows it is on screen.
    if (role === "assistant" && TOOL === whatsappTool && m.handover) {
      const shown = prepareWhatsapp(m.handover);
      if (shown.ok) {
        out.push(
          { role: "assistant", content: [{ type: "tool_use", id: `toolu_shown_${i}`, name: TOOL.name, input: shown.details }] },
          { role: "user", content: [{ type: "tool_result", tool_use_id: `toolu_shown_${i}`, content: shown.text }] },
        );
      }
    }
    out.push({ role, content });
  }
  return raw.length % 2 === 1 ? out : null;
}

async function runEnquiry(input: unknown, ip: string): Promise<{ ok: boolean; text: string }> {
  const data = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const name = clean(data.name, 100);
  const contact = clean(data.contact, 200);
  const business = clean(data.business, 300);
  const need = clean(data.need, 1500);
  const digits = contact.replace(/\D/g, "");
  if (!name || !business || !need) return { ok: false, text: "Not sent: name, business and need are required." };
  if (!isEmail(contact) && (digits.length < 9 || digits.length > 15)) {
    return { ok: false, text: "Not sent: that is not a valid email address or phone number. Ask for it again." };
  }
  if (!allow(`lead:${ip}`, 3, 60 * 60 * 1000)) {
    return { ok: false, text: "Not sent: too many enquiries from this visitor. Point them to the contact form." };
  }
  const ok = await sendEnquiry({
    source: "website assistant",
    name,
    replyTo: isEmail(contact) ? contact : undefined,
    message: need,
    fields: [
      ["Name", name],
      ["Contact", contact],
      ["Business", business],
      ["Budget", clean(data.budget, 200)],
      ["Good time to call", clean(data.call_time, 200)],
    ],
  });
  return ok
    ? { ok, text: "Sent. The studio will reply within one business day." }
    : { ok, text: "Not sent: the email service is unavailable. Ask the visitor to use the contact form on this page." };
}

export async function POST(request: Request): Promise<Response> {
  if (!sameOrigin(request)) return Response.json({ error: "forbidden" }, { status: 403 });
  if (!process.env.ANTHROPIC_API_KEY) return Response.json({ error: "offline" }, { status: 503 });

  const ip = clientIp(request);
  if (!allow(`chat:${ip}`, 20, 10 * 60 * 1000) || !allow(`chat-day:${ip}`, 80, 24 * 60 * 60 * 1000)) {
    return Response.json({ error: "busy" }, { status: 429 });
  }

  let messages: Beta[] | null = null;
  try {
    const text = await request.text();
    if (text.length < 60_000) messages = readMessages(JSON.parse(text));
  } catch {
    // Falls through to the 400 below.
  }
  if (!messages) return Response.json({ error: "invalid" }, { status: 400 });
  const history = messages;

  const client = new Anthropic({ timeout: 45_000, maxRetries: 1 });
  const encoder = new TextEncoder();
  // Haiku has no server-side fallback, so only ask for one where it exists.
  const fallback = MODEL.startsWith("claude-haiku")
    ? {}
    : { betas: ["server-side-fallback-2026-07-01" as const], fallbacks: "default" as const };

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const send = (event: Record<string, unknown>) => {
        try {
          controller.enqueue(encoder.encode(JSON.stringify(event) + "\n"));
        } catch {
          // The visitor closed the page.
        }
      };
      let enquirySent = false;
      try {
        for (let step = 0; step < 4; step++) {
          const run = client.beta.messages.stream(
            {
              model: MODEL,
              max_tokens: 4000,
              system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
              tools: [TOOL],
              output_config: { effort: EFFORT },
              messages: history,
              ...fallback,
            },
            { signal: request.signal },
          );
          run.on("text", (delta) => send({ type: "text", value: delta }));
          const message = await run.finalMessage();

          if (message.stop_reason === "refusal") {
            send({ type: "text", value: "I can’t help with that one. Ask me about websites, prices or what we could build for you." });
            break;
          }
          if (message.stop_reason !== "tool_use") break;

          const calls = message.content.filter((b) => b.type === "tool_use");
          const results: Anthropic.Beta.Messages.BetaToolResultBlockParam[] = [];
          for (const call of calls) {
            if (TOOL === whatsappTool) {
              const result: Handover = call.name === TOOL.name ? prepareWhatsapp(call.input) : { ok: false, text: "Unknown tool." };
              if (result.ok) send({ type: "whatsapp", value: result.link, details: result.details });
              results.push({ type: "tool_result", tool_use_id: call.id, content: result.text, is_error: !result.ok });
              continue;
            }
            send({ type: "status", value: "sending" });
            const result = enquirySent
              ? { ok: false, text: "Already sent. Do not send it again." }
              : call.name === enquiryTool.name
                ? await runEnquiry(call.input, ip)
                : { ok: false, text: "Unknown tool." };
            if (result.ok) {
              enquirySent = true;
              send({ type: "sent" });
            }
            results.push({ type: "tool_result", tool_use_id: call.id, content: result.text, is_error: !result.ok });
          }
          history.push({ role: "assistant", content: message.content }, { role: "user", content: results });
          send({ type: "break" });
        }
        send({ type: "done" });
      } catch (err) {
        if (!request.signal.aborted) {
          const kind =
            err instanceof Anthropic.AuthenticationError ? "bad key"
            : err instanceof Anthropic.RateLimitError ? "rate limit"
            : err instanceof Anthropic.APIConnectionError ? "connection"
            : err instanceof Anthropic.APIError ? `status ${err.status}`
            : "unexpected";
          console.error("Assistant failed:", kind);
          send({ type: "error" });
        }
      } finally {
        try {
          controller.close();
        } catch {
          // Already closed.
        }
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-store" },
  });
}
