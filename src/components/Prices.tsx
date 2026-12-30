import { CheckIcon } from "@phosphor-icons/react/ssr";
import { fasterDelivery, priceNote, prices } from "@/content/site";
import styles from "./Prices.module.css";

export default function Prices() {
  return (
    <section id="prices" className="section">
      <div className="wrap">
        <h2>Starting prices in rupees</h2>
        <ul className={styles.list}>
          {prices.map((p) => (
            <li key={p.name} className="glass settle">
              <h3>{p.name}</h3>
              <p className={styles.price}>
                {p.from && <span>from </span>}
                LKR {p.price}
                {p.per && <span> {p.per}</span>}
              </p>
              <ul className={styles.gets}>
                {p.gets.map((g) => (
                  <li key={g}><CheckIcon size={20} weight="bold" aria-hidden />{g}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <div className={styles.sooner}>
          <h3>{fasterDelivery.title}</h3>
          <p>{fasterDelivery.text}</p>
        </div>
        <p className={styles.small}>{priceNote}</p>
      </div>
    </section>
  );
}
