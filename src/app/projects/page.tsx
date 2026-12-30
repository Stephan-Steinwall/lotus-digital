import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/content/projects";
import { site } from "@/content/site";
import styles from "./projects.module.css";

export const metadata: Metadata = {
  title: "Projects",
  description: `Websites, online ordering and AI apps built by the founder of ${site.name}, each with a short case study.`,
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main id="main" className={`wrap ${styles.page}`}>
        <h1>Projects</h1>
        <p className="lead">Everything here was built by our founder. Open a case study to see why it was made and how it works.</p>
        <div className={styles.all}>
          {projects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} heading="h2" sizes={i ? "(max-width: 860px) 95vw, 640px" : "(max-width: 860px) 95vw, 800px"} />
          ))}
        </div>
        <div className={styles.end}>
          <h2>Have something like this in mind?</h2>
          <Link href="/#contact" className="btn">Contact us</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
