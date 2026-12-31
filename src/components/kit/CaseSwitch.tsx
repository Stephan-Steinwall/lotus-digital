import Link from "next/link";
import { brandKits } from "@/content/brand-kits";
import styles from "./CaseSwitch.module.css";

/** Case study | Brand kit. Shows nothing for a project without a kit. */
export default function CaseSwitch({ slug, on }: { slug: string; on: "study" | "kit" }) {
  if (!brandKits[slug]) return null;
  return (
    <nav aria-label="About this project" className={`glass ${styles.switch}`}>
      <Link href={`/projects/${slug}`} aria-current={on === "study" ? "page" : undefined}>Case study</Link>
      <Link href={`/projects/${slug}/brand-kit`} aria-current={on === "kit" ? "page" : undefined}>Brand kit</Link>
    </nav>
  );
}
