"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { process_ } from "@/content/site";
import styles from "./Process.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const corners = ["0% 100%", "100% 100%", "0% 0%", "100% 0%"];
const order = [2, 3, 0, 1]; // grid position -> which corner is laid first

export default function Process() {
  const root = useRef<HTMLElement>(null);

  // Each step lays one more tile, so the picture is finished at launch.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>("[data-step]").forEach((step, i) => {
          gsap.from(step.querySelectorAll("[data-laid]"), {
            rotationY: 90,
            transformPerspective: 700,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.09,
            delay: window.innerWidth > 860 ? i * 0.22 : 0,
            scrollTrigger: { trigger: step, start: "top 82%", once: true },
          });
        });
      });
    },
    { scope: root },
  );

  return (
    <section id="process" ref={root} className="section">
      <div className="wrap">
        <h2>From first call to launch</h2>
        <ol className={styles.steps}>
          {process_.map((step, i) => (
            <li key={step.title} data-step>
              <div className={`glass ${styles.tile}`} aria-hidden="true">
                {order.map((rank, cell) => {
                  const laid = rank <= i;
                  return (
                    <span
                      key={cell}
                      data-laid={laid ? "" : undefined}
                      className={laid ? styles.laid : undefined}
                      style={laid ? { backgroundPosition: corners[rank] } : undefined}
                    />
                  );
                })}
              </div>
              <div>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
