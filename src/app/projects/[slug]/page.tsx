import { ArrowLeftIcon, ArrowUpRightIcon, CheckIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import CaseSwitch from "@/components/kit/CaseSwitch";
import Navbar from "@/components/Navbar";
import SampleNote from "@/components/SampleNote";
import { projects } from "@/content/projects";
import styles from "../projects.module.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  // A sample must not turn up when someone searches for the business itself.
  return p.sample ? { title: `${p.name}, proposed sample`, description: p.summary, robots: { index: false } } : { title: `${p.name}, case study`, description: p.summary };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const at = projects.findIndex((x) => x.slug === slug);
  if (at < 0) notFound();
  const p = projects[at];
  const next = projects[(at + 1) % projects.length];
  const [main, ...more] = p.shots;

  return (
    <>
      <Navbar />
      <main id="main" className={`wrap ${styles.page}`}>
        <Link href="/projects" className={styles.back}><ArrowLeftIcon size={18} weight="bold" aria-hidden />All projects</Link>
        <h1>{p.name}</h1>
        <p className="lead">{p.summary}</p>
        <div className={styles.actions}>
          <CaseSwitch slug={slug} on="study" />
          {p.live && (
            <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn">
              {p.sample ? "Open the sample" : "Visit the site"}<span className="sr-only">, opens in a new tab</span>
              <ArrowUpRightIcon size={20} weight="bold" aria-hidden />
            </a>
          )}
        </div>
        <SampleNote project={p} />
        <Image className={`${styles.shot} ${styles.main}`} src={main.src} alt={main.alt} width={1920} height={1080} sizes="(max-width: 1320px) 95vw, 1280px" preload />

        <div className={styles.study}>
          <dl className={`glass ${styles.facts}`}>
            <div><dt>Kind of project</dt><dd>{p.kind}</dd></div>
            {p.sample ? <div><dt>Status</dt><dd>Proposed sample, not official</dd></div> : <div><dt>Our founder’s part</dt><dd>{p.role}</dd></div>}
            <div><dt>Year</dt><dd>{p.year}</dd></div>
            <div><dt>Made with</dt><dd>{p.madeWith}</dd></div>
          </dl>
          <div className={styles.text}>
            {p.sample && <><h2>The business</h2><p>{p.sample.about}</p></>}
            <h2>{p.sample ? "The requirement, as we see it" : "The problem"}</h2>
            <p>{p.problem}</p>
            <h2>{p.sample ? "What the sample does" : "What was built"}</h2>
            <ul>
              {p.built.map((b) => <li key={b}><CheckIcon size={20} weight="bold" aria-hidden /><span>{b}</span></li>)}
            </ul>
            <h2>What this means for you</h2>
            <p>{p.forYou}</p>
          </div>
          <div className={styles.gallery}>
            {more.map((s) => (
              <figure key={s.src}>
                <Image className={styles.shot} src={s.src} alt={s.alt} width={1920} height={1080} sizes="(max-width: 860px) 95vw, 820px" />
                {s.caption && <figcaption>{s.caption}</figcaption>}
              </figure>
            ))}
          </div>
          <Image className={`${styles.shot} ${styles.phone}`} src={p.phone.src} alt={p.phone.alt} width={780} height={1688} sizes="300px" />
        </div>

        <div className={styles.end}>
          <h2>Want something like this?</h2>
          <div className={styles.actions}>
            <Link href="/#contact" className="btn">Contact us</Link>
            <Link href={`/projects/${next.slug}`} className="btn quiet">Next: {next.name}</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
