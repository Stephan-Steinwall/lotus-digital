import Link from "next/link";
import type { Project } from "@/content/projects";
import styles from "./SampleNote.module.css";

/** Says plainly that a sample isn't the business's own work. Shows nothing for a finished project. */
export default function SampleNote({ project: p }: { project: Project }) {
  if (!p.sample) return null;
  return (
    <aside className={`glass ${styles.note}`} aria-label="About this sample">
      <p><strong>Proposed sample by Lotus Digital. Not official.</strong></p>
      <p>
        We designed this on our own to show what we could build. {p.name} didn’t order or approve it. The name, logo and photos belong to the business, and the photos come from {p.sample.photos}.
      </p>
      <p>Is this your business? <Link href="/#contact">Contact us</Link> and we’ll change it or take it down.</p>
    </aside>
  );
}
