import { PlayIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import type { ReactNode } from "react";
import type { Project } from "@/content/projects";
import Compare from "./Compare";
import styles from "./kit.module.css";

const Chat = ({ theme, copy }: { theme: "lit" | "unlit"; copy?: boolean }) => (
  <div className={`${styles.chat} ${styles[theme]}`} aria-hidden={copy}>
    <p>Man, I’m just so burnt out today. Everything went wrong at work.</p>
    <p>That really sucks, man. It’s rough when everything just piles up like that. Want to vent about it?</p>
    <p>Yeah, I just feel like I can’t catch a break lately.</p>
  </div>
);
const Page = ({ shot }: { shot: Project["shots"][number] }) => <Image src={shot.src} alt={shot.alt} width={1920} height={1080} sizes="(max-width: 1320px) 95vw, 1280px" />;

/** The part of each kit that only that brand has. */
export const extras: Record<string, (p: Project) => ReactNode> = {
  "tropical-treasures": () => {
    const photo = (alt: string) => <Image src="/brand/tropical-photo.webp" alt={alt} fill sizes="(max-width: 1320px) 95vw, 1280px" />;
    return (
      <Compare
        className={styles.photo} names={["Photo as it comes", "With the dark layer"]} label="Compare the photo with and without the dark layer"
        left={photo("A bay seen from above, with palm trees and red roofs")} right={<div className={styles.dim}>{photo("")}</div>}
        over={<p>Escape to the Extraordinary</p>}
      />
    );
  },
  "the-listener": () => <Compare names={["Light", "Dark"]} label="Compare the light and dark versions" left={<Chat theme="lit" />} right={<Chat theme="unlit" copy />} className={styles.room} />,
  krypton: () => (
    <div className={styles.arena}>
      <div className={styles.frame}>
        <div><span><PlayIcon size={34} weight="fill" aria-hidden /></span><p>Click to Play Trailer</p></div>
        <i /><i /><i /><i />
        <b>REGISTER NOW</b>
      </div>
    </div>
  ),
  "crimson-script-refactor": (p) => {
    const [now, old] = p.shots;
    return <Compare names={["The old site", "The new site"]} label="Compare the old and new home pages" left={<Page shot={old} />} right={<Page shot={now} />} />;
  },
  "social-lanka": () => (
    <div className={styles.layers}>
      <div><strong>Soft colour</strong><p>Pale blue, violet and pink, blurred together</p></div>
      <div><strong>Frosted panel</strong><p>White at 70%, with a pale edge</p></div>
      <div><strong>The step to take</strong><p><b>Start Growing Today</b></p></div>
    </div>
  ),
};

/** Button styles from each site, drawn as samples. */
export const buttons: Record<string, ReactNode> = {
  "tropical-treasures": <><span>Book a Stay</span><span data-on>Book a Stay</span><span data-pill>From $120</span></>,
  "the-listener": <><span>Need to vent &amp; release?</span><span data-on>Release to the wind</span></>,
  krypton: <><span data-on>REGISTER NOW</span><span data-pill>Register</span></>,
  "crimson-script-refactor": <><span data-on>Get a Quote</span><span>View Our Work</span></>,
  "social-lanka": <><span data-on>Start Growing Today</span><span>Get Free Consultation</span><span data-pill>WhatsApp</span></>,
};
