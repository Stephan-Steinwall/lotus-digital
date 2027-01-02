import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { brandKits } from "@/content/brand-kits";
import type { Project } from "@/content/projects";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project: p, sizes }: { project: Project; sizes: string }) {
  const href = `/projects/${p.slug}`;
  return (
    <article className={styles.card}>
      {/* The name below is the same link, so the picture is skipped by keyboards and screen readers. */}
      <Link href={href} className={styles.pic} tabIndex={-1} aria-hidden="true">
        <Image src={p.shots[0].src} alt="" width={1920} height={1080} sizes={sizes} />
      </Link>
      <div>
        <h3 className={styles.name}><Link href={href}>{p.name}</Link></h3>
        {p.sample && <p className={styles.sample}>Proposed sample, not official</p>}
        <p>{p.summary}</p>
        <p className={styles.links}>
          <Link href={href}>Case study<span className="sr-only">: {p.name}</span></Link>
          {brandKits[p.slug] && <Link href={`${href}/brand-kit`}>Brand kit<span className="sr-only">: {p.name}</span></Link>}
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer">
              {p.sample ? "Open the sample" : "Visit the site"}<span className="sr-only">: {p.name}, opens in a new tab</span>
              <ArrowUpRightIcon size={18} weight="bold" aria-hidden />
            </a>
          )}
        </p>
      </div>
    </article>
  );
}
