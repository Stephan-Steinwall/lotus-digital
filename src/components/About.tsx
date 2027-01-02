import styles from "./About.module.css";

export default function About() {
  return (
    <section id="about" className="section">
      <div className={`wrap ${styles.about}`}>
        <h2>A new studio, run by its founder</h2>
        <p className={styles.big}>We take on a few projects at a time, so you talk to the person doing the work.</p>
        <p className={styles.body}>
          We’re new, and we won’t invent reviews or results to look bigger. The drawings on this page show kinds of business we build for. The projects are samples we designed ourselves and work our founder finished earlier, and you can open every one. What we can promise is a fixed price, plain answers and a site that belongs to you.
        </p>
      </div>
    </section>
  );
}
