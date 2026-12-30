import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import ContactForm from "./ContactForm";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className={styles.stage}>
        <div className={styles.grid}>
        <div>
          <h2>Tell us what you run</h2>
          <p className={styles.lead}>A few lines are enough. We reply within {site.replyTime}.</p>
          <ul className={styles.direct}>
            <li><a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp {site.whatsappLabel}</a></li>
            {site.email && <li><a href={`mailto:${site.email}`}>{site.email}</a></li>}
          </ul>
        </div>
        <ContactForm />
        </div>
      </div>
    </section>
  );
}
