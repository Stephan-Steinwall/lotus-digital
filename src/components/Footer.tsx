import Link from "next/link";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import Logo from "./Logo";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer id="site-footer" className={`wrap ${styles.footer}`}>
      <div>
        <Logo />
        <p>{site.tagline}. Based in {site.country}.</p>
      </div>
      <nav aria-label="Footer">
        <Link href="/projects">Projects</Link>
        <Link href="/#services">Services</Link>
        <Link href="/#prices">Prices</Link>
        <Link href="/#contact">Contact us</Link>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <Link href="/privacy">Privacy</Link>
      </nav>
    </footer>
  );
}
