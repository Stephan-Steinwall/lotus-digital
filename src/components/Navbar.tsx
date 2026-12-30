"use client";

import { ListIcon, XIcon } from "@phosphor-icons/react";
import Link from "next/link";
import { useRef, useState } from "react";
import Logo from "./Logo";
import styles from "./Navbar.module.css";

const links = [
  ["Projects", "/#projects"],
  ["Services", "/#services"],
  ["Prices", "/#prices"],
  ["Process", "/#process"],
  ["About", "/#about"],
  ["FAQ", "/#faq"],
] as const;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header
      className={styles.bar}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className={`wrap ${styles.inner}`}>
        <Link href="/" className={styles.home} aria-label="Lotus Digital, home"><Logo /></Link>
        <button
          ref={toggle}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <XIcon size={26} aria-hidden /> : <ListIcon size={26} aria-hidden />}
        </button>
        <nav id="site-menu" className={styles.nav} data-open={open} aria-label="Main">
          {links.map(([label, href]) => (
            <Link key={label} href={href} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link href="/#contact" className={`btn small ${styles.cta}`} onClick={() => setOpen(false)}>Contact us</Link>
        </nav>
      </div>
    </header>
  );
}
