"use client";

import { useEffect, useRef, useState } from "react";
import type { Swatch } from "@/content/brand-kits";
import styles from "./kit.module.css";

const light = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
/** Whichever of white and black reads better on the colour. */
const inkOn = (hex: string) => (1.05 / (light(hex) + 0.05) > (light(hex) + 0.05) / 0.05 ? "#ffffff" : "#000000");

/** Colours as strips, sized by how much the site uses them. Press one to copy its code. */
export default function Palette({ colours }: { colours: Swatch[] }) {
  const [copied, setCopied] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      return; // The code is on screen to read.
    }
    setCopied(hex);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(""), 1600);
  };

  return (
    <>
      <ul className={styles.palette}>
        {colours.map((c) => (
          <li key={c.hex} style={{ "--share": c.share } as React.CSSProperties}>
            <button type="button" onClick={() => copy(c.hex)} style={{ background: c.hex, color: inkOn(c.hex) }}>
              <strong>{c.name}</strong>
              <span className={styles.use}>{c.use}</span>
              <span className={styles.hex}><span className="sr-only">Copy </span>{copied === c.hex ? "Copied" : c.hex}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="sr-only" role="status">{copied && `Copied ${copied}`}</p>
    </>
  );
}
