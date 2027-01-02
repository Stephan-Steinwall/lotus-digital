import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import Compare from "./Compare";
import IcedCake from "./IcedCake";
import { Ink, Slats } from "./Marks";
import styles from "./kit.module.css";

const wide = "(max-width: 1320px) 95vw, 1280px";
const coast = (alt: string) => <Image src="/brand/tropical-photo.webp" alt={alt} fill sizes={wide} />;
const cabinet = (state: "closed" | "open", alt: string) => <Image src={`/brand/isuru-${state}.webp`} alt={alt} width={900} height={940} sizes="(max-width: 860px) 95vw, 760px" />;
const beach = (time: string, alt: string) => <div className={styles.sky} data-time={time}><Image src="/brand/alexis-beach.webp" alt={alt} width={1600} height={806} sizes={wide} /></div>;
const cloths = [["Cream", "#ffffff"], ["Leaf green", "#5f9a72"], ["Lake blue", "#5d8fb5"], ["Brick red", "#c0604f"], ["Mustard", "#e3b04b"]];

/** The part of each kit that only that brand has. */
export const extras: Record<string, ReactNode> = {
  "tropical-treasures": (
    <Compare
      className={styles.photo} names={["Photo as it comes", "With the dark layer"]} label="Compare the photo with and without the dark layer"
      left={coast("A bay seen from above, with palm trees and red roofs")} right={<div className={styles.dim}>{coast("")}</div>}
      over={<p>Escape to the Extraordinary</p>}
    />
  ),
  "isuru-furniture": (
    <Compare
      className={styles.cabinet} names={["Closed", "Open"]} label="Open the cabinet"
      left={cabinet("closed", "A carved wooden cabinet with brass corners, closed and then with its doors and drawers open")} right={cabinet("open", "")}
    />
  ),
  "macro-cake-shop": <IcedCake />,
  "alexis-guest-house": (
    <Compare
      className={styles.beach} names={["Landing at midnight", "Landing in the afternoon"]} label="Compare the night sky with the afternoon sky"
      left={beach("night", "A fishing boat on the beach with The Alexis’s on its sail, at night and in the afternoon")} right={beach("day", "")}
    />
  ),
  "cafe-meltora": (
    <div className={styles.melt}>
      <Image src="/brand/meltora-tubs.webp" alt="Tubs of pistachio, passion fruit and chocolate gelato under a dripping yellow edge" width={1195} height={856} sizes={wide} />
      <i aria-hidden />
    </div>
  ),
  "the-octa": (
    <div className={styles.pair}>
      <figure>
        <Image src="/brand/octa-counter.webp" alt="The café’s counter, with mint ribs under an orange wooden top" width={659} height={750} sizes="(max-width: 860px) 95vw, 500px" />
        <figcaption>The counter in the café</figcaption>
      </figure>
      <figure>
        <div className={styles.counter}><Ink of="octa-wordmark" label="The Octa" width="min(86%, 560px)" /></div>
        <figcaption>The same counter on the page</figcaption>
      </figure>
    </div>
  ),
  "shan-furniture": (
    <ul className={styles.chairs}>
      {cloths.map(([name, cloth]) => (
        <li key={name}>
          <div style={{ "--cloth": cloth } as CSSProperties}>
            <Image src="/brand/shan-chair.webp" alt={`Teak chair with a ${name.toLowerCase()} seat`} width={400} height={766} sizes="(max-width: 560px) 45vw, 230px" />
            <i aria-hidden />
          </div>
          <span>{name}</span>
        </li>
      ))}
    </ul>
  ),
  "templers-cafe": (
    <div className={styles.street}>
      <figure>
        <Image src="/brand/templers-shopfront.webp" alt="The front of the café: an orange slatted sign over a wooden door and a row of plants" width={1400} height={691} sizes={wide} />
        <figcaption>The sign on Templers Road</figcaption>
      </figure>
      <figure>
        <Slats big />
        <figcaption>The sign at the top of the sample</figcaption>
      </figure>
    </div>
  ),
};

/** Button styles from each site, drawn as samples. */
export const buttons: Record<string, ReactNode> = {
  "tropical-treasures": <><span>Book a Stay</span><span data-on>Book a Stay</span><span data-pill>From $120</span></>,
  "isuru-furniture": <><span data-on>See the furniture</span><span>My list</span></>,
  "macro-cake-shop": <><span data-on>Order this cake</span><span data-pill>Birthday</span><span>Wedding</span></>,
  "alexis-guest-house": <><span data-on>Book this arrival</span><span>Yes, please</span></>,
  "cafe-meltora": <><span data-on>Build a cone</span><span>Small plates</span></>,
  "the-octa": <><span data-on>Book a table</span><span>High tea</span></>,
  "shan-furniture": <><span data-on>Order this chair</span><span>See the front</span></>,
  "templers-cafe": <><span data-on>Order from the menu</span><span>Eat Red</span></>,
};
