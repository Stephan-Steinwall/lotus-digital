"use client";

import { ArrowUpIcon, CheckCircleIcon, WhatsappLogoIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { GREETING } from "@/lib/greeting";
import { onAsk } from "@/lib/ask";
import styles from "./Chat.module.css";

type Handover = Record<string, string>;
/** `handover` is what the WhatsApp button held, sent back so the assistant remembers showing it. */
type Message = { role: "user" | "assistant"; content: string; handover?: Handover };
type Problem = "offline" | "busy" | "failed" | null;

const STARTERS = ["How much is a website?", "What could you build for my hotel?", "මගේ කඩේට online store එකක් පුළුවන්ද?"];
const MAX_MESSAGES = 23;

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [streaming, setStreaming] = useState<string | null>(null);
  const [sendingLead, setSendingLead] = useState(false);
  const [leadSent, setLeadSent] = useState(false);
  const [whatsapp, setWhatsapp] = useState<string | null>(null);
  const [problem, setProblem] = useState<Problem>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const abort = useRef<AbortController | null>(null);

  const busy = streaming !== null;
  const full = messages.length >= MAX_MESSAGES;

  useEffect(() => onAsk((question) => {
    setDraft(question);
    // After the link has moved the page, so the jump doesn't take focus away again.
    setTimeout(() => {
      const el = input.current;
      el?.focus({ preventScroll: true });
      el?.setSelectionRange(el.value.length, el.value.length);
    }, 60);
  }), []);
  useEffect(() => () => abort.current?.abort(), []);
  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, streaming, problem, leadSent, whatsapp]);

  const run = useCallback(async (history: Message[]) => {
    setMessages(history);
    setProblem(null);
    setStreaming("");
    const controller = new AbortController();
    abort.current = controller;
    let text = "";
    let failure: Problem = null;
    let handover: Handover | undefined;
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        failure = res.status === 503 ? "offline" : res.status === 429 ? "busy" : "failed";
      } else {
        const reader = res.body.pipeThrough(new TextDecoderStream()).getReader();
        let buffer = "";
        let finished = false;
        for (;;) {
          const { done, value } = await reader.read();
          if (done) break;
          buffer += value;
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";
          for (const line of lines) {
            if (!line) continue;
            const event = JSON.parse(line) as { type: string; value?: string; details?: Handover };
            if (event.type === "text") {
              // Replies are shown as plain text, so bold marks would appear as stars.
              text = (text + (event.value ?? "")).replaceAll("**", "");
              setStreaming(text);
            } else if (event.type === "status") setSendingLead(true);
            else if (event.type === "sent") setLeadSent(true);
            else if (event.type === "whatsapp") {
              setWhatsapp(event.value ?? null);
              handover = event.details;
            }
            else if (event.type === "break") {
              setSendingLead(false);
              if (text) text += "\n\n";
            } else if (event.type === "error") failure = "failed";
            else if (event.type === "done") finished = true;
          }
        }
        if (!finished || !text.trim()) failure = "failed";
      }
    } catch {
      if (controller.signal.aborted) return;
      failure = "failed";
    }
    setSendingLead(false);
    setStreaming(null);
    if (failure) setProblem(failure);
    else setMessages([...history, { role: "assistant", content: text.trim(), ...(handover ? { handover } : {}) }]);
  }, []);

  const send = (value: string) => {
    const content = value.trim();
    // After a failed reply the last question is still waiting, so replace it.
    const settled = messages.at(-1)?.role === "user" ? messages.slice(0, -1) : messages;
    if (!content || busy || full) return;
    setDraft("");
    void run([...settled, { role: "user", content }]);
  };

  const last = messages.at(-1);

  return (
    <div className={`glass-dense ${styles.chat}`}>
      <div className={styles.log} ref={log} tabIndex={0} role="region" aria-label="Conversation with the assistant">
        <p className={styles.them}>{GREETING}</p>
        {messages.map((m, i) => (
          <p key={i} className={m.role === "user" ? styles.me : styles.them}>
            <span className="sr-only">{m.role === "user" ? "You: " : "Assistant: "}</span>
            {m.content}
          </p>
        ))}
        {busy && (
          <p className={styles.them}>
            {streaming || <span className={styles.waiting}>{sendingLead ? "Sending your details" : "Writing a reply"}</span>}
          </p>
        )}
        {leadSent && (
          <p className={styles.sent}><CheckCircleIcon size={22} weight="fill" aria-hidden />Your details were sent to us.</p>
        )}
        {whatsapp && !busy && (
          <a className={`btn ${styles.whatsapp}`} href={whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsappLogoIcon size={22} aria-hidden />Send on WhatsApp
          </a>
        )}
        {problem && (
          <div className={styles.problem} role="alert">
            {problem === "offline" ? (
              <p>The assistant is switched off at the moment. Please use the <a href="#contact">contact form</a>.</p>
            ) : problem === "busy" ? (
              <p>You’ve sent a lot of messages. Please wait a few minutes, or use the <a href="#contact">contact form</a>.</p>
            ) : (
              <p>
                That reply didn’t come through.{" "}
                <button type="button" onClick={() => void run(messages)}>Try again</button>
              </p>
            )}
          </div>
        )}
        {full && !busy && (
          <div className={styles.problem}>
            <p>This conversation has reached its limit. Continue in the <a href="#contact">contact form</a>, or{" "}
              <button type="button" onClick={() => { setMessages([]); setLeadSent(false); setWhatsapp(null); }}>start again</button>.
            </p>
          </div>
        )}
      </div>
      <p className="sr-only" aria-live="polite">{!busy && last?.role === "assistant" ? last.content : ""}</p>

      {messages.length === 0 && (
        <ul className={styles.starters} aria-label="Example questions">
          {STARTERS.map((s) => (
            <li key={s}><button type="button" onClick={() => send(s)}>{s}</button></li>
          ))}
        </ul>
      )}

      <form className={styles.form} onSubmit={(e) => { e.preventDefault(); send(draft); }}>
        <label htmlFor="chat-input">Your question</label>
        <div className={styles.row}>
          <textarea
            id="chat-input"
            ref={input}
            rows={1}
            maxLength={800}
            value={draft}
            disabled={full}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send(draft);
              }
            }}
          />
          <button type="submit" className={styles.send} disabled={busy || full || !draft.trim()} aria-label="Send question">
            <ArrowUpIcon size={22} weight="bold" aria-hidden />
          </button>
        </div>
        <p className={styles.note}>AI can make mistakes, and we confirm every price ourselves. See <Link href="/privacy">how we use messages</Link>.</p>
      </form>
    </div>
  );
}
