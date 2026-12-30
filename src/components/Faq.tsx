import { CaretDownIcon } from "@phosphor-icons/react/ssr";
import { faqs } from "@/content/site";
import styles from "./Faq.module.css";

export default function Faq() {
  return (
    <section id="faq" className="section">
      <div className={`wrap ${styles.faq}`}>
        <h2>Common questions</h2>
        <div className={styles.list}>
          {faqs.map((f, i) => (
            <details key={f.q} className={`glass ${styles.item}`} open={i === 0}>
              <summary>
                {f.q}
                <CaretDownIcon size={22} weight="bold" aria-hidden />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
