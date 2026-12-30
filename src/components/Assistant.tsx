import Chat from "./Chat";
import styles from "./Assistant.module.css";

export default function Assistant() {
  return (
    <section id="assistant" className="section">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <h2>Ask our assistant about your project</h2>
          <p className="lead">It knows our services, prices and process. When you’re ready, it can pass your details to us.</p>
          <p className={styles.pitch}>
            We can put one like it on your website. It answers your customers from facts you approve, in English, Sinhala or Tamil, and hands over to you when someone wants a person.
          </p>
        </div>
        <div className={styles.stage}><Chat /></div>
      </div>
    </section>
  );
}
