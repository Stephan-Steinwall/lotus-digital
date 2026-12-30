import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { site } from "@/content/site";
import styles from "./privacy.module.css";

const byWhatsapp = site.enquiriesBy === "whatsapp";

export const metadata: Metadata = {
  title: "Privacy",
  description: `What ${site.name} does with the details you share on this website.`,
};

export default function Privacy() {
  return (
    <>
      <Navbar />
      <main id="main" className={`wrap section ${styles.page}`}>
        <h1>Privacy</h1>
        <p className="lead">What we collect on this website, why, and who handles it.</p>

        <h2>The contact form</h2>
        <p>{byWhatsapp
          ? "The form writes a WhatsApp message with your name, message and any business details you add. Nothing reaches us until you press send in WhatsApp. We then see your message and phone number."
          : "We receive what you type: your name, email address, message and any business details you add."} We use them to reply and to prepare a quote. We don’t sell them or add you to a mailing list.</p>

        <h2>The assistant</h2>
        <p>The assistant is an AI, not a person. Your messages go to Anthropic, the company behind the Claude AI model, so it can write a reply. Anthropic may keep them for a limited time under its own terms. We don’t save the conversation ourselves. {byWhatsapp
          ? "If you share your name, business and what you need, the assistant can write a WhatsApp message for you to send."
          : "If you agree to send your details, the assistant emails us your name, contact, business and what you need."}</p>
        <p>Please don’t type passwords, card numbers or ID numbers into the chat.</p>

        <h2>Companies that help us run the site</h2>
        <ul>
          <li>Vercel hosts the website and handles visitor IP addresses to deliver and protect it.</li>
          <li>{byWhatsapp ? "WhatsApp, which belongs to Meta, carries the messages you choose to send us." : "Resend delivers the emails from our form and assistant."}</li>
          <li>Anthropic processes messages sent to the assistant.</li>
        </ul>
        <p>These companies may handle data outside Sri Lanka.</p>

        <h2>Cookies</h2>
        <p>We don’t use advertising or tracking cookies.</p>

        <h2>Your choices</h2>
        <p>You can ask to see, correct or delete the details you sent us. Use the <Link href="/#contact">contact form</Link>{byWhatsapp ? " or WhatsApp" : ""} and tell us which email address or phone number you used.</p>
      </main>
      <Footer />
    </>
  );
}
