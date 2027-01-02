import { ArrowLeftIcon, ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/Footer";
import CaseSwitch from "@/components/kit/CaseSwitch";
import { buttons, extras } from "@/components/kit/Extras";
import { Ink, logos } from "@/components/kit/Marks";
import Palette from "@/components/kit/Palette";
import k from "@/components/kit/kit.module.css";
import Navbar from "@/components/Navbar";
import SampleNote from "@/components/SampleNote";
import { brandKits } from "@/content/brand-kits";
import { projects } from "@/content/projects";
import styles from "../../projects.module.css";
import { kitFonts } from "./fonts";

type Props = { params: Promise<{ slug: string }> };

const withKit = projects.filter((p) => brandKits[p.slug]);

export const dynamicParams = false;

export function generateStaticParams() {
  return withKit.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = withKit.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${brandKits[slug].short} brand kit`;
  // A sample must not turn up when someone searches for the business itself.
  return p.sample ? { title: `${title}, proposed sample`, description: brandKits[slug].idea, robots: { index: false } } : { title, description: brandKits[slug].idea };
}

export default async function BrandKitPage({ params }: Props) {
  const { slug } = await params;
  const at = withKit.findIndex((x) => x.slug === slug);
  if (at < 0) notFound();
  const p = withKit[at];
  const kit = brandKits[slug];
  const next = withKit[(at + 1) % withKit.length];
  const [shot] = p.shots;

  return (
    <>
      <Navbar />
      <main id="main" className={`wrap ${styles.page} ${k.kit} ${kitFonts}`} data-kit={slug}>
        <Link href="/projects" className={styles.back}><ArrowLeftIcon size={18} weight="bold" aria-hidden />All projects</Link>
        <h1 className={k.title}>{kit.short} brand kit</h1>
        <p className="lead">{kit.idea}</p>
        <div className={styles.actions}><CaseSwitch slug={slug} on="kit" /></div>
        <SampleNote project={p} />

        <section className={k.first} aria-labelledby="logo">
          <div className={k.logos} data-count={logos[slug].length}>
            {logos[slug].map((t) => (
              <figure key={t.caption}>
                <div className={k.tile} data-tone={t.tone}>{t.body}</div>
                <figcaption>{t.caption}</figcaption>
              </figure>
            ))}
          </div>
          <div className={k.say}><h2 id="logo">The logo</h2><p>{kit.logo}</p></div>
        </section>

        <section aria-labelledby="colours">
          <div className={k.say}><h2 id="colours">The colours</h2><p>{kit.colourNote} Press a colour to copy its code.</p></div>
          <Palette colours={kit.colours} />
        </section>

        <section aria-labelledby="type">
          <div className={k.say}><h2 id="type">The type</h2><p>{kit.typeNote}</p></div>
          <div className={k.type}>
            <figure>
              <div className={`${k.tile} ${k.headline}`}><p>{kit.headline.sample}</p></div>
              <figcaption><strong>{kit.headline.font}</strong> {kit.headline.use}</figcaption>
            </figure>
            <figure>
              <div className={`${k.tile} ${k.copy}`}><p>{kit.text.sample}</p></div>
              <figcaption><strong>{kit.text.font}</strong> {kit.text.use}</figcaption>
            </figure>
            <figure>
              {/* Brittany Signature is shown as a picture, because its font file is not ours to share. */}
              <div className={`${k.tile} ${k.letters}`}>{slug === "tropical-treasures" ? <Ink of="tropical-letters" label={`The letters of ${kit.letters.font}`} width="100%" /> : <p aria-label={`Sample letters in ${kit.letters.font}`} role="img"><span>Aa</span><span>Gg</span><span>Rr</span></p>}</div>
              <figcaption><strong>{kit.letters.font}</strong> {kit.letters.use}</figcaption>
            </figure>
            <figure>
              <div className={`${k.tile} ${k.buttons}`}>{buttons[slug]}</div>
              <figcaption><strong>Buttons</strong> {kit.buttons}</figcaption>
            </figure>
          </div>
        </section>

        <section aria-labelledby="extra">
          <div className={k.say}><h2 id="extra">{kit.extra.title}</h2><p>{kit.extra.text}</p></div>
          {extras[slug]}
        </section>

        <section aria-labelledby="site">
          <div className={k.say}><h2 id="site">{p.sample ? "On the sample site" : "On the finished site"}</h2></div>
          <Image className={styles.shot} src={shot.src} alt={shot.alt} width={1920} height={1080} sizes="(max-width: 1320px) 95vw, 1280px" />
          <div className={styles.actions}>
            {p.live && (
              <a href={p.live} target="_blank" rel="noopener noreferrer" className="btn">
                {p.sample ? "Open the sample" : "Visit the site"}<span className="sr-only">, opens in a new tab</span>
                <ArrowUpRightIcon size={20} weight="bold" aria-hidden />
              </a>
            )}
            <Link href={`/projects/${slug}`} className="btn quiet">Read the case study</Link>
          </div>
          <p className={k.note}>
            {p.sample ? `We made this kit for our sample. These are not ${p.name}’s own brand rules.` : "This kit was redrawn from the finished project."}
          </p>
        </section>

        <div className={styles.end}>
          <h2>Want a look of your own?</h2>
          <div className={styles.actions}>
            <Link href="/#contact" className="btn">Contact us</Link>
            <Link href={`/projects/${next.slug}/brand-kit`} className="btn quiet">Next: {brandKits[next.slug].short}</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
