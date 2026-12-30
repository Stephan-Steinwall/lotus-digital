import { services } from "@/content/site";
import styles from "./Services.module.css";

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="wrap">
        <h2>What we make</h2>
        <ul className={styles.grid}>
          {services.map((s) => (
            <li key={s.id} className={styles[s.id]}>
              <div className={s.id === "assistants" || s.id === "care" ? undefined : `glass-dense ${styles.plate}`}>
                <h3>{s.name}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
