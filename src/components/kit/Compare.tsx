"use client";

import { ArrowsHorizontalIcon } from "@phosphor-icons/react/ssr";
import { useRef, type ReactNode } from "react";
import styles from "./kit.module.css";

/** Two layers with a handle between them. `left` shows on the left of the handle, `right` on the right. */
export default function Compare({ left, right, over, label, names, className = "" }: { left: ReactNode; right: ReactNode; over?: ReactNode; label: string; names: [string, string]; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  return (
    <figure>
      <div ref={box} className={`${styles.compare} ${className}`}>
        <div className={styles.layer}>{left}</div>
        <div className={`${styles.layer} ${styles.right}`}>{right}</div>
        {over && <div className={styles.over}>{over}</div>}
        <input
          type="range" min={0} max={100} defaultValue={50} aria-label={label}
          onChange={(e) => {
            box.current?.style.setProperty("--at", `${e.target.value}%`);
            e.target.setAttribute("aria-valuetext", `${e.target.value}% ${names[0]}`);
          }}
        />
        <span className={styles.handle} aria-hidden><i><ArrowsHorizontalIcon size={24} weight="bold" /></i></span>
      </div>
      <figcaption className={styles.sides}><span>{names[0]}</span><span>{names[1]}</span></figcaption>
    </figure>
  );
}
