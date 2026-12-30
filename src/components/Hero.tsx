"use client";

import { useGSAP } from "@gsap/react";
import { PauseIcon, PlayIcon } from "@phosphor-icons/react";
import gsap from "gsap";
import { useRef, useState } from "react";
import type { SceneId } from "@/content/site";
import styles from "./Hero.module.css";

gsap.registerPlugin(useGSAP);

/** The lotus turns into each kind of business, then back again. The glow behind it takes the picture's colours. */
const story: { scene: SceneId; word: string; label: string; glow: [string, string, string] }[] = [
  { scene: "lotus", word: "any business.", label: "Show the lotus", glow: ["#f08bb0", "#c9f55f", "#7fd0a0"] },
  { scene: "hotel", word: "hotels.", label: "Show hotels", glow: ["#8fd3e0", "#ffd567", "#f0a184"] },
  { scene: "tours", word: "tour guides.", label: "Show tour guides", glow: ["#ffcb4d", "#ef9474", "#86cf9c"] },
  { scene: "food", word: "restaurants.", label: "Show restaurants", glow: ["#f27fa8", "#9bdc8a", "#ffd567"] },
  { scene: "shop", word: "shops.", label: "Show shops", glow: ["#c4f552", "#f39bbb", "#8fd3e0"] },
  { scene: "clinic", word: "clinics.", label: "Show clinics", glow: ["#74c0d6", "#b9e6ea", "#f6a6c1"] },
  { scene: "company", word: "companies.", label: "Show companies", glow: ["#62b4cc", "#ffcf5a", "#a9e06a"] },
];
const HOLD = 1.45;
const CELLS = Array.from({ length: 9 }, (_, i) => i);
const cellPosition = (i: number) => `${(i % 3) * 50}% ${Math.floor(i / 3) * 50}%`;
const image = (scene: SceneId) => `url(/scenes/${scene}.webp)`;

type Tiles = { show: (n: number) => void; play: () => void; pause: () => void };

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const tiles = useRef<Tiles | null>(null);
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  useGSAP(
    (_, contextSafe) => {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const flips = gsap.utils.toArray<HTMLElement>("[data-flip]");
      const faces = flips.map((el) => Array.from(el.children) as HTMLElement[]);
      const words = gsap.utils.toArray<HTMLElement>("[data-word]");
      let cancelled = false;
      let current = 0;
      let turns = 0;
      let turning = false;
      let queued: number | null = null;
      let auto = false;
      let toured = 0;
      let wait: gsap.core.Tween | null = null;
      let running: gsap.core.Timeline | null = null;

      gsap.set(words, { yPercent: 135, y: 0 });
      gsap.set(words[0], { yPercent: 0 });

      const next = () => {
        wait?.kill();
        if (auto) wait = gsap.delayedCall(HOLD, () => turn((current + 1) % story.length));
      };

      const turn = contextSafe!((to: number) => {
        if (turning) {
          // Someone chose another picture mid-turn: finish this one quickly.
          queued = to;
          running?.timeScale(4);
          return;
        }
        if (to === current) return;
        const from = current;
        current = to;
        turns += 1;
        toured += 1;
        setActive(to);
        gsap.set(faces.map((f) => f[turns % 2]), { backgroundImage: image(story[to].scene) });
        turning = true;
        running = gsap
          .timeline({
            onComplete: () => {
              turning = false;
              if (queued !== null) {
                const n = queued;
                queued = null;
                turn(n);
              } else if (current === 0 && auto && toured > 1) {
                auto = false;
                setPlaying(false);
              } else next();
            },
          })
          .to(flips, { rotationY: -180 * turns, duration: still ? 0 : 0.85, ease: "power3.inOut", stagger: still ? 0 : { each: 0.05, from: "random" } }, 0)
          .to(words[from], { yPercent: -135, duration: still ? 0 : 0.45, ease: "power3.inOut" }, still ? 0 : 0.15)
          .fromTo(words[to], { yPercent: 135 }, { yPercent: 0, duration: still ? 0 : 0.45, ease: "power3.inOut" }, still ? 0 : 0.15)
          .timeScale(auto ? 1 : 1.4);
      });

      const pause = () => {
        auto = false;
        wait?.kill();
        setPlaying(false);
      };
      tiles.current = {
        pause,
        play: () => {
          auto = true;
          toured = 0;
          setPlaying(true);
          if (!turning) turn((current + 1) % story.length);
        },
        show: (n) => {
          pause();
          turn(n);
        },
      };

      // Wait for the artwork so no tile ever turns to a blank face.
      if (!still) {
        Promise.all(story.map(({ scene }) => {
          const img = new Image();
          img.src = `/scenes/${scene}.webp`;
          return img.decode();
        }))
          .then(() => {
            if (cancelled || turns > 0) return;
            auto = true;
            setPlaying(true);
            next();
          })
          .catch(() => undefined);
      }

      // The tiles lean towards the pointer, like something you could pick up.
      const art = root.current?.querySelector<HTMLElement>("[data-art]");
      const lean = art?.querySelector<HTMLElement>("[data-lean]");
      let stopLeaning = () => {};
      if (art && lean && !still && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        gsap.set(lean, { transformPerspective: 1100 });
        const x = gsap.quickTo(lean, "rotationX", { duration: 0.7, ease: "power3" });
        const y = gsap.quickTo(lean, "rotationY", { duration: 0.7, ease: "power3" });
        const move = (e: PointerEvent) => {
          const box = art.getBoundingClientRect();
          x((0.5 - (e.clientY - box.top) / box.height) * 9);
          y(((e.clientX - box.left) / box.width - 0.5) * 9);
        };
        const rest = () => {
          x(0);
          y(0);
        };
        art.addEventListener("pointermove", move);
        art.addEventListener("pointerleave", rest);
        stopLeaning = () => {
          art.removeEventListener("pointermove", move);
          art.removeEventListener("pointerleave", rest);
        };
      }

      return () => {
        cancelled = true;
        wait?.kill();
        stopLeaning();
        tiles.current = null;
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} id="hero" className={styles.hero}>
      <div className={styles.ambient} aria-hidden="true">
        {story.map(({ scene, glow }, i) => (
          <div key={scene} data-on={i === active} style={{ "--a": glow[0], "--b": glow[1], "--c": glow[2] } as React.CSSProperties} />
        ))}
      </div>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.text}>
          <h1>
            <span className="sr-only">We build for any business.</span>
            <span aria-hidden="true">
              We build for
              <span className={styles.slot}>
                {story.map(({ scene, word }, i) => (
                  <span key={scene} data-word className={i ? styles.waiting : undefined}>{word}</span>
                ))}
              </span>
            </span>
          </h1>
          <p className="lead">Websites, online stores and web applications, from a one-page site to a system your whole company uses.</p>
          <div className={styles.actions}>
            <a className="btn" href="#contact">Contact us</a>
            <a className="btn quiet" href="#assistant">Try our assistant</a>
          </div>
        </div>

        <div className={styles.art} data-art>
          <div className={styles.mosaic} data-lean role="img" aria-label="Nine tiles that make one picture. They turn over to show a lotus, a hotel, a train on a bridge, a rice and curry, a shop, a clinic and a city.">
            {CELLS.map((i) => (
              <div key={i} className={styles.cell}>
                <div data-flip className={styles.flip}>
                  <div style={{ backgroundImage: image("lotus"), backgroundPosition: cellPosition(i) }} />
                  <div style={{ backgroundImage: image("lotus"), backgroundPosition: cellPosition(i) }} />
                </div>
              </div>
            ))}
          </div>
          <div className={`glass-dense ${styles.dock}`} role="group" aria-label="Choose a picture">
            <button type="button" className={styles.play} onClick={() => (playing ? tiles.current?.pause() : tiles.current?.play())} aria-label={playing ? "Pause the pictures" : "Play the pictures"}>
              {playing ? <PauseIcon size={20} weight="fill" aria-hidden /> : <PlayIcon size={20} weight="fill" aria-hidden />}
            </button>
            {story.map(({ scene, label }, i) => (
              <button
                key={scene}
                type="button"
                className={styles.thumb}
                aria-label={label}
                aria-pressed={i === active}
                style={{ backgroundImage: image(scene) }}
                onClick={() => tiles.current?.show(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
