import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import styles from "./kit.module.css";

const shapes = {
  "tropical-name": "1600 / 344", "tropical-letters": "1400 / 524",
  "octa-logo": "900 / 389", "octa-wordmark": "1600 / 290", "octa-eight": "131 / 212",
  "meltora-logo": "420 / 430",
};

/** A logo shape filled with the current text colour. */
export function Ink({ of, label, width }: { of: keyof typeof shapes; label?: string; width: string }) {
  const style = { "--shape": `url(/brand/${of}.webp)`, aspectRatio: shapes[of], width } as CSSProperties;
  return <span className={styles.ink} style={style} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })} />;
}

const Lion = ({ width }: { width: string }) => <Image src="/brand/isuru-logo.webp" alt="Isuru Furniture logo: a lion’s head over the letters i and f" width={420} height={552} sizes="260px" style={{ width, height: "auto" }} />;
const Macro = ({ width }: { width: string }) => <Image src="/brand/macro-logo.webp" alt="MACRO The Cake Shop logo" width={768} height={312} sizes="(max-width: 860px) 80vw, 520px" style={{ width, height: "auto" }} />;
const Shan = () => <p className={styles.shan}>SHAN<small>Furniture</small></p>;
const Alexis = ({ place }: { place?: boolean }) => <p className={styles.alexis}>The Alexis’s{place && <small>Guest House, Negombo</small>}</p>;
/** The Templers Cafe's name on orange slats. */
export const Slats = ({ big }: { big?: boolean }) => <p className={styles.slats} data-big={big}>The Templers Cafe</p>;

type Tile = { tone: string; body: ReactNode; caption: string };

/** The first tile is the large one. */
export const logos: Record<string, Tile[]> = {
  "tropical-treasures": [
    { tone: "navy", body: <div className={styles.tagline}><Ink of="tropical-name" label="Tropical Treasures Tours" width="min(82%, 600px)" /><p>Explore Sri Lanka’s Finest with Us</p></div>, caption: "On navy, with the tagline" },
    { tone: "coast", body: <Ink of="tropical-name" label="Tropical Treasures Tours in white" width="74%" />, caption: "White, over a darkened photo" },
    { tone: "cloud", body: <Ink of="tropical-name" label="Tropical Treasures Tours in dark slate" width="74%" />, caption: "Dark, on a plain page" },
  ],
  "isuru-furniture": [
    { tone: "showroom", body: <Lion width="clamp(130px, 19vw, 230px)" />, caption: "The shop’s logo" },
    { tone: "card", body: <div className={styles.isuru}><Lion width="58px" /><strong>Isuru Furniture</strong></div>, caption: "With the name, at the top of the sample" },
  ],
  "macro-cake-shop": [
    { tone: "studio", body: <Macro width="min(74%, 480px)" />, caption: "The shop’s logo, on the cake backdrop" },
    { tone: "white", body: <Macro width="min(60%, 190px)" />, caption: "Small, at the top of the sample" },
  ],
  "alexis-guest-house": [
    { tone: "gate", body: <Alexis place />, caption: "The name, set in type for the sample" },
    { tone: "air", body: <Alexis />, caption: "Dark, over the double line from the gate" },
    { tone: "lamp", body: <Alexis />, caption: "On lamp yellow" },
  ],
  "cafe-meltora": [
    { tone: "neon", body: <p className={styles.script}>Café Meltora</p>, caption: "The large name, in script for the sample" },
    { tone: "vanilla", body: <Ink of="meltora-logo" label="Café Meltora’s round badge" width="min(70%, 170px)" />, caption: "The café’s own badge" },
    { tone: "maroon", body: <Ink of="meltora-logo" label="The badge in yellow" width="min(70%, 170px)" />, caption: "The badge in yellow" },
  ],
  "the-octa": [
    { tone: "mint", body: <Ink of="octa-logo" label="The Octa logo: a ribbon 8 above the name" width="min(78%, 540px)" />, caption: "The café’s logo" },
    { tone: "leaf", body: <Ink of="octa-eight" label="The 8 on its own" width="74px" />, caption: "The 8 on its own" },
    { tone: "ribs", body: <Ink of="octa-wordmark" label="The name alone" width="84%" />, caption: "The name, on the counter’s ribs" },
  ],
  "shan-furniture": [
    { tone: "wall", body: <Shan />, caption: "The name, set in type for the sample" },
    { tone: "workshop", body: <Shan />, caption: "Small, at the top of the sample" },
    { tone: "deepblue", body: <Shan />, caption: "White on ink blue" },
  ],
  "templers-cafe": [
    { tone: "shutter", body: <Slats big />, caption: "The name on slats, like the sign over the door" },
    { tone: "roundsign", body: <span role="img" aria-label="The café’s round sign, with a cup in the middle" />, caption: "The café’s own round sign" },
    { tone: "panel", body: <Slats />, caption: "Small, at the top of each page" },
  ],
};
