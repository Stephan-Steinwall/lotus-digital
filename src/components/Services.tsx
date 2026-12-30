"use client";

import { CheckIcon, PlusIcon } from "@phosphor-icons/react";
import { useState } from "react";
import { services } from "@/content/site";
import styles from "./Services.module.css";

export default function Services() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <section id="services" className="section">
      <div className="wrap">
        <h2>What we make</h2>
        <ul className={styles.grid}>
          {services.map((s) => {
            const isOpen = open === s.id;
            return (
              // A mouse opens a tile by resting on it. A tap, or Enter on the button, opens and closes it.
              <li
                key={s.id}
                className={styles[s.id]}
                data-open={isOpen}
                onPointerEnter={(e) => { if (e.pointerType === "mouse") setOpen(s.id); }}
                onPointerLeave={(e) => { if (e.pointerType === "mouse") setOpen(null); }}
                onClick={(e) => { if ((e.nativeEvent as PointerEvent).pointerType !== "mouse") setOpen(isOpen ? null : s.id); }}
              >
                <div className={s.id === "assistants" || s.id === "care" ? undefined : `glass-dense ${styles.plate}`}>
                  <h3>
                    <button type="button" aria-expanded={isOpen} aria-controls={`features-${s.id}`}>
                      {s.name}
                      <PlusIcon size={20} weight="bold" aria-hidden />
                    </button>
                  </h3>
                  <div className={styles.text}><p>{s.text}</p></div>
                  <div className={styles.more} id={`features-${s.id}`}>
                    <ul>
                      {s.features.map((f) => <li key={f}><CheckIcon size={18} weight="bold" aria-hidden />{f}</li>)}
                    </ul>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
