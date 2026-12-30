"use client";

import { ChatCircleDotsIcon, CheckIcon } from "@phosphor-icons/react";
import { useRef, useState } from "react";
import { industries } from "@/content/site";
import { askAssistant } from "@/lib/ask";
import styles from "./Work.module.css";

export default function Work() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = industries.length - 1;
    const next =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="work" className="section">
      <div className="wrap">
        <h2>Pick a business. See what we’d build.</h2>
        <p className="lead">Here are six examples. If yours isn’t one of them, we can still build for it.</p>

        <div className={styles.strips} role="tablist" aria-label="Kinds of business" onKeyDown={onKeyDown}>
          {industries.map((item, i) => (
            <button
              key={item.id}
              ref={(el) => { tabs.current[i] = el; }}
              type="button"
              role="tab"
              id={`tab-${item.id}`}
              aria-controls={`panel-${item.id}`}
              aria-selected={i === active}
              aria-label={item.name}
              tabIndex={i === active ? 0 : -1}
              className={styles.strip}
              style={{ backgroundImage: `url(/scenes/${item.id}.webp)` }}
              onClick={() => setActive(i)}
            />
          ))}
        </div>

        {industries.map((item, i) => (
          <div
            key={item.id}
            role="tabpanel"
            id={`panel-${item.id}`}
            aria-labelledby={`tab-${item.id}`}
            hidden={i !== active}
            className={`glass-dense ${styles.panel}`}
          >
            <div>
              <h3>{item.name}</h3>
              <p>{item.line}</p>
            </div>
            <div>
              <ul>
                {item.does.map((d) => (
                  <li key={d}><CheckIcon size={20} weight="bold" aria-hidden />{d}</li>
                ))}
              </ul>
              <a className={styles.ask} href="#assistant" onClick={() => askAssistant(item.ask)}>
                <ChatCircleDotsIcon size={22} aria-hidden />
                {item.ask}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
