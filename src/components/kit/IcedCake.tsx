"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import styles from "./kit.module.css";

/** Type a name and it lies in icing on MACRO's cake. */
export default function IcedCake() {
  const [words, setWords] = useState("Amma");
  const top = useRef<HTMLDivElement>(null);
  const pen = useRef<HTMLSpanElement>(null);

  /* Shrink the words until they fit between the flowers. */
  useLayoutEffect(() => {
    const box = top.current, ink = pen.current;
    if (!box || !ink) return;
    const fit = () => {
      ink.style.fontSize = "100px";
      ink.style.fontSize = `${Math.min((100 * box.clientWidth * 0.325) / (ink.offsetWidth || 1), box.clientWidth * 0.15)}px`;
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(box);
    watch.observe(ink); // The icing font arrives after the page does.
    return () => watch.disconnect();
  }, [words]);

  return (
    <div className={styles.bakery}>
      <div className={styles.ask}>
        <label htmlFor="iced">Name on the cake</label>
        <input id="iced" value={words} maxLength={16} autoComplete="off" spellCheck={false} onChange={(e) => setWords(e.target.value)} />
        <p>Up to 16 letters</p>
      </div>
      <div ref={top} className={styles.cake}>
        <Image src="/brand/macro-cake.webp" alt="White cake with red and pink flowers around the top" width={908} height={1032} sizes="(max-width: 860px) 95vw, 620px" />
        <div className={styles.iced} aria-hidden><span ref={pen}>{words}</span></div>
      </div>
    </div>
  );
}
