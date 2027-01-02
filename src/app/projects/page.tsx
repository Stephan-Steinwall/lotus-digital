import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import { finished, samples, type Project } from "@/content/projects";
import { site } from "@/content/site";
import styles from "./projects.module.css";

export const metadata: Metadata = {
  title: "Projects",
  description: `Sample websites ${site.name} designed for local businesses, and a finished project by our founder, each with a case study and brand kit.`,
};

const Cards = ({ of }: { of: Project[] }) => (
  <div className={styles.all}>
    {of.map((p, i) => <ProjectCard key={p.slug} project={p} sizes={i ? "(max-width: 860px) 95vw, 640px" : "(max-width: 860px) 95vw, 840px"} />)}
  </div>
);

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <main id="main" className={`wrap ${styles.page}`}>
        <h1>Projects</h1>
        <p className="lead">Websites you can open and try. Each one has a case study and a brand kit, so you can see how we got there.</p>
        <section className={`${styles.group} ${styles.first}`} aria-labelledby="samples">
          <h2 id="samples">Proposed samples</h2>
          <p className="lead">
            Designed by {site.name} to show local businesses what they could have. These are not official websites. The businesses didn’t order or approve them, and their names, logos and photos belong to them.
          </p>
          <Cards of={samples} />
        </section>
        <section className={styles.group} aria-labelledby="finished">
          <h2 id="finished">Finished by our founder</h2>
          <Cards of={finished} />
        </section>
        <div className={styles.end}>
          <h2>Have something like this in mind?</h2>
          <Link href="/#contact" className="btn">Contact us</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
