"use client";

import { ChatCircleDotsIcon } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import styles from "./Launcher.module.css";

/** Jumps to the assistant. Stays out of the way where it isn't needed. */
export default function Launcher() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const inView = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) inView.add(e.target);
        else inView.delete(e.target);
      }
      setShown(inView.size === 0);
    });
    for (const id of ["hero", "agent-demo", "assistant", "contact", "site-footer"]) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <a href="#assistant" className={`btn ${styles.launcher}`} data-shown={shown}>
      <ChatCircleDotsIcon size={24} aria-hidden />
      Ask us
    </a>
  );
}
