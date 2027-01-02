import Link from "next/link";
import { projects } from "@/content/projects";
import ProjectCard from "./ProjectCard";
import styles from "./Projects.module.css";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <h2>Projects you can open</h2>
        <p className="lead">Three samples we designed for local businesses, and a travel site our founder finished. The samples are our own proposals, not official websites.</p>
        <div className={styles.grid}>
          {projects.filter((p) => p.home).map((p) => (
            <ProjectCard key={p.slug} project={p} sizes="(max-width: 860px) 95vw, 760px" />
          ))}
        </div>
        <Link href="/projects" className={`btn quiet ${styles.all}`}>See all {projects.length} projects</Link>
      </div>
    </section>
  );
}
