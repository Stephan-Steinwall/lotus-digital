import type { CSSProperties, ReactNode } from "react";
import styles from "./kit.module.css";

const shapes = {
  "tropical-name": "1600 / 344", "tropical-letters": "1400 / 524",
  "krypton-name": "1400 / 233", "krypton-letters": "1191 / 449", "krypton-headline": "1400 / 460",
  "crimson-mark": "873 / 808", "social-name": "1568 / 670",
};

/** A logo shape filled with the current text colour. */
export function Ink({ of, label, width }: { of: keyof typeof shapes; label?: string; width: string }) {
  const style = { "--shape": `url(/brand/${of}.webp)`, aspectRatio: shapes[of], width } as CSSProperties;
  return <span className={styles.ink} style={style} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })} />;
}
const Icon = ({ of, size }: { of: "heart" | "sparkles"; size: string }) => (
  <span className={styles.ink} style={{ "--shape": `url(/brand/${of}.svg)`, width: size, aspectRatio: "1" } as CSSProperties} aria-hidden />
);

const Heart = ({ big }: { big?: boolean }) => <span className={styles.heart} data-big={big}><Icon of="heart" size="44%" /></span>;
const Listener = () => (
  <div className={styles.listener}><Heart big /><strong>The Listener</strong><small>Always here for you</small></div>
);
const Crimson = ({ size }: { size: string }) => (
  <div className={styles.crimson} style={{ fontSize: size }}><i><Ink of="crimson-mark" width="1.75em" /></i><strong>Crimson<b>Script</b></strong></div>
);
const Social = () => (
  <div className={styles.social}><span><Icon of="sparkles" size="58%" /></span><div><strong>Social Lanka</strong><small>Social Media Growth Platform</small></div></div>
);

type Tile = { tone: string; body: ReactNode; caption: string };

/** The first tile is the large one. */
export const logos: Record<string, Tile[]> = {
  "tropical-treasures": [
    { tone: "navy", body: <div className={styles.tagline}><Ink of="tropical-name" label="Tropical Treasures Tours" width="min(82%, 600px)" /><p>Explore Sri Lanka’s Finest with Us</p></div>, caption: "On navy, with the tagline" },
    { tone: "coast", body: <Ink of="tropical-name" label="Tropical Treasures Tours in white" width="74%" />, caption: "White, over a darkened photo" },
    { tone: "cloud", body: <Ink of="tropical-name" label="Tropical Treasures Tours in dark slate" width="74%" />, caption: "Dark, on a plain page" },
  ],
  "the-listener": [
    { tone: "charcoal", body: <Listener />, caption: "The dark version, which opens first" },
    { tone: "cream", body: <Listener />, caption: "The light version" },
    { tone: "blush", body: <Heart big />, caption: "The heart on its own" },
  ],
  krypton: [
    { tone: "stage", body: <><Ink of="krypton-name" label="KRYPTON" width="min(62%, 560px)" /></>, caption: "White on black, between the slanted panels" },
    { tone: "steel", body: <Ink of="krypton-name" label="KRYPTON in orange" width="62%" />, caption: "Orange, for the panels" },
  ],
  "crimson-script-refactor": [
    { tone: "snow", body: <i className={styles.red}><Ink of="crimson-mark" label="The Crimson Script mark" width="clamp(150px, 24vw, 270px)" /></i>, caption: "The mark" },
    { tone: "paper", body: <Crimson size="clamp(1.4rem, 2.3vw, 1.9rem)" />, caption: "With the name, light" },
    { tone: "night", body: <Crimson size="clamp(1.4rem, 2.3vw, 1.9rem)" />, caption: "With the name, dark" },
  ],
  "social-lanka": [
    { tone: "deep", body: <Ink of="social-name" label="Social Lanka" width="min(62%, 440px)" />, caption: "The full logo" },
    { tone: "sky", body: <Social />, caption: "The short version in the site’s header" },
  ],
};
