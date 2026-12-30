"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { industries, services, site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import styles from "./Contact.module.css";

type Status = { kind: "idle" | "sending" | "sent" } | { kind: "failed"; message: string } | { kind: "opened"; link: string };
type Errors = Partial<Record<"name" | "email" | "message", string>>;

const byWhatsapp = site.enquiriesBy === "whatsapp";

export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const [errors, setErrors] = useState<Errors>({});

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const found: Errors = {};
    if (!data.name.trim()) found.name = "Enter your name.";
    if (!byWhatsapp && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) found.email = "Enter an email address, like name@example.com.";
    if (!data.message.trim()) found.message = "Tell us what you need.";
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    if (byWhatsapp) {
      if (data.company_website_check) return;
      const link = whatsappLink([
        ["", `Hi ${site.name}, I’m ${data.name.trim()}.`],
        ["", data.message],
        ["Business", data.businessName],
        ["Kind of business", data.businessType],
        ["Has a website", data.websiteStatus],
        ["Website", data.website],
        ["Looking for", data.projectType],
      ]);
      window.open(link, "_blank", "noopener,noreferrer");
      setStatus({ kind: "opened", link });
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (res.ok) {
        setStatus({ kind: "sent" });
        return;
      }
      const body = (await res.json().catch(() => ({}))) as { error?: string };
      setStatus({ kind: "failed", message: body.error ?? "Your message didn’t send." });
    } catch {
      setStatus({ kind: "failed", message: "Your message didn’t send. Check your connection." });
    }
  };

  if (status.kind === "sent") {
    return (
      <div className={`glass ${styles.done}`} role="status">
        <h3>We have your message</h3>
        <p>We’ll reply by email within {site.replyTime}.</p>
      </div>
    );
  }

  const required = (name: keyof Errors) => ({
    id: `f-${name}`,
    name,
    "aria-required": true,
    "aria-invalid": Boolean(errors[name]),
    "aria-describedby": errors[name] ? `e-${name}` : undefined,
    onChange: () => errors[name] && setErrors({ ...errors, [name]: undefined }),
  });
  const error = (name: keyof Errors) => errors[name] && <p id={`e-${name}`} className={styles.error}>{errors[name]}</p>;

  return (
    <form ref={form} className={`glass ${styles.form}`} onSubmit={submit} noValidate>
      <div className={byWhatsapp ? undefined : styles.pair}>
        <div>
          <label htmlFor="f-name">Name</label>
          <input {...required("name")} type="text" autoComplete="name" maxLength={100} />
          {error("name")}
        </div>
        {!byWhatsapp && (
          <div>
            <label htmlFor="f-email">Email</label>
            <input {...required("email")} type="email" autoComplete="email" maxLength={254} />
            {error("email")}
          </div>
        )}
      </div>
      <div>
        <label htmlFor="f-message">What do you need?</label>
        <textarea {...required("message")} rows={5} maxLength={byWhatsapp ? 1000 : 3000} />
        {error("message")}
      </div>

      <details className={styles.more}>
        <summary>Add details about your business (optional)</summary>
        <div className={styles.pair}>
          <div>
            <label htmlFor="f-businessName">Business name</label>
            <input id="f-businessName" name="businessName" type="text" autoComplete="organization" maxLength={150} />
          </div>
          <div>
            <label htmlFor="f-businessType">Kind of business</label>
            <select id="f-businessType" name="businessType" defaultValue="">
              <option value="">Choose one</option>
              {industries.map((i) => <option key={i.id}>{i.name}</option>)}
              <option>Something else</option>
            </select>
          </div>
          <div>
            <label htmlFor="f-websiteStatus">Do you have a website?</label>
            <select id="f-websiteStatus" name="websiteStatus" defaultValue="">
              <option value="">Choose one</option>
              <option>Yes</option>
              <option>No</option>
              <option>Not sure</option>
            </select>
          </div>
          <div>
            <label htmlFor="f-website">Website address</label>
            <input id="f-website" name="website" type="text" inputMode="url" autoComplete="url" maxLength={300} />
          </div>
          <div>
            <label htmlFor="f-projectType">What you want</label>
            <select id="f-projectType" name="projectType" defaultValue="">
              <option value="">Choose one</option>
              {services.map((s) => <option key={s.id}>{s.name}</option>)}
              <option>Fix pack</option>
              <option>Not sure yet</option>
            </select>
          </div>
        </div>
      </details>

      {/* Hidden from people. Bots fill it in and are ignored. */}
      <div className={styles.trap} aria-hidden="true">
        <label htmlFor="f-check">Leave this empty</label>
        <input id="f-check" name="company_website_check" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {status.kind === "failed" && (
        <p className={styles.failed} role="alert">{status.message} Nothing was lost, so you can try again.</p>
      )}
      {status.kind === "opened" && (
        <p className={styles.opened} role="status">
          Your message is ready in WhatsApp. Press send there so it reaches us. Nothing opened?{" "}
          <a href={status.link} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>
        </p>
      )}
      <button type="submit" className="btn" disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending" : byWhatsapp ? "Send on WhatsApp" : "Send message"}
      </button>
      <p className={styles.privacy}>We use these details only to reply to you. Read our <Link href="/privacy">privacy page</Link>.</p>
    </form>
  );
}
