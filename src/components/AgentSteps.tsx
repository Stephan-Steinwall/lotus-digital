"use client";

import { ArrowCounterClockwiseIcon, BellSimpleRingingIcon, CheckCircleIcon, CheckIcon, ClockIcon, PauseIcon, PlayIcon, WhatsappLogoIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import styles from "./AgentSteps.module.css";

const steps = [
  { title: "A guest asks", line: "In their own words, at any hour." },
  { title: "It checks your facts", line: "Days, times and rules that you approved." },
  { title: "It works out the price", line: "From the price list you gave it." },
  { title: "You get the request", line: "On your dashboard, with everything filled in." },
  { title: "You confirm", line: "The reply is already written. You press send." },
];
const LAST = steps.length - 1;
const SECONDS = 4.5;

/** Everything said so far, by step. "team" is the owner's own reply. */
const talk: { from: "guest" | "agent" | "team"; at: number; text: string }[] = [
  { from: "guest", at: 0, text: "We are 2 adults and a 7 year old, free on Friday. What should we do?" },
  { from: "agent", at: 1, text: "The Everglades airboat ride. It takes about 5 hours and we pick you up at your hotel. On Friday it starts at 8:30 AM or 1:00 PM." },
  { from: "guest", at: 2, text: "The morning, please. How much is it?" },
  { from: "agent", at: 2, text: "$217 for the three of you, taxes and fees included. Shall I send the request?" },
  { from: "guest", at: 3, text: "Yes please. I’m Hannah." },
  { from: "agent", at: 3, text: "Done. The team will confirm your place." },
  { from: "team", at: 4, text: "Hi Hannah, your airboat ride on Friday at 8:30 AM is confirmed. We’ll send your pickup time the evening before." },
];

const facts: { name: string; value: string; used: number }[] = [
  { name: "Days", value: "Every day", used: 1 },
  { name: "Starts", value: "8:30 AM, 1:00 PM", used: 1 },
  { name: "Hotel pickup", value: "Included", used: 1 },
  { name: "Adult", value: "$79", used: 2 },
  { name: "Child, 4 to 11", value: "$59", used: 2 },
];

const languages = [
  { code: "en", name: "English", ask: "Is breakfast included?", answer: "Yes, for two people." },
  { code: "si", name: "සිංහල", ask: "උදේ ආහාරය ඇතුළත්ද?", answer: "ඔව්, දෙදෙනෙකුට." },
  { code: "ta", name: "தமிழ்", ask: "காலை உணவு சேர்க்கப்பட்டுள்ளதா?", answer: "ஆம், இருவருக்கு." },
];

function Knowledge({ step }: { step: number }) {
  return (
    <div className={styles.screen}>
      <p className={styles.title}>Everglades airboat ride</p>
      <dl className={styles.facts}>
        {facts.map((f) => (
          <div key={f.name} data-used={f.used === step || undefined}>
            <dt>{f.name}</dt>
            <dd>{f.value}{f.used === step && <CheckIcon size={18} weight="bold" aria-hidden />}</dd>
          </div>
        ))}
      </dl>
      {step === 2 && (
        <p className={styles.sum}><span>2 × $79 + 1 × $59</span><b>$217</b></p>
      )}
    </div>
  );
}

function Dashboard({ step }: { step: number }) {
  const done = step === LAST;
  return (
    <div className={styles.screen}>
      {!done && <p className={styles.toast}><BellSimpleRingingIcon size={22} weight="fill" aria-hidden />New request, $217</p>}
      <div className={styles.request}>
        <p className={styles.title}>Hannah</p>
        <p className={styles.state} data-done={done || undefined}>
          {done ? <CheckCircleIcon size={20} weight="fill" aria-hidden /> : <ClockIcon size={20} weight="fill" aria-hidden />}
          {done ? "Confirmed" : "Needs an answer"}
        </p>
      </div>
      <dl className={styles.facts}>
        <div><dt>Tour</dt><dd>Everglades airboat ride</dd></div>
        <div><dt>When</dt><dd>Friday, 8:30 AM</dd></div>
        <div><dt>People</dt><dd>2 adults, 1 child</dd></div>
        <div><dt>Total</dt><dd>$217</dd></div>
      </dl>
      {done && <p className={styles.send}><WhatsappLogoIcon size={22} weight="fill" aria-hidden />Sent on WhatsApp</p>}
    </div>
  );
}

export default function AgentSteps() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [language, setLanguage] = useState(0);
  const stage = useRef<HTMLDivElement>(null);

  // Plays once by itself when it comes into view, unless the visitor prefers less motion.
  useEffect(() => {
    if (!stage.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setPlaying(true);
      seen.disconnect();
    }, { threshold: 0.6 });
    seen.observe(stage.current);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (step < LAST) setStep(step + 1);
      if (step >= LAST - 1) setPlaying(false);
    }, SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [playing, step]);

  const press = () => {
    if (playing) return setPlaying(false);
    if (step === LAST) setStep(0);
    setPlaying(true);
  };
  const owner = step >= 3;
  const said = languages[language];

  return (
    <section id="agent-steps" className="section">
      <div className="wrap">
        <h2>How the agent takes a booking</h2>
        <p className="lead">Follow one request from the first question to your reply. You’ll see your guest’s chat, and what it looks like on your side.</p>

        <div ref={stage} className={styles.stage} data-side={owner ? "owner" : "guest"}>
          <div className={`glass-dense ${styles.side} ${styles.guest}`}>
            <h3>Your guest’s chat</h3>
            <ul className={styles.talk}>
              {talk.filter((m) => m.at <= step).map((m) => (
                <li key={m.text} className={styles[m.from]}>
                  {m.from === "team" && <span className={styles.later}>Later, on WhatsApp</span>}
                  <span className="sr-only">{m.from === "guest" ? "Guest: " : m.from === "agent" ? "Agent: " : "You: "}</span>
                  <span className={styles.bubble}>{m.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className={`glass-dense ${styles.side} ${styles.yours}`}>
            <h3>{owner ? "Your dashboard" : "What you told the agent"}</h3>
            {owner ? <Dashboard step={step} /> : <Knowledge step={step} />}
          </div>
        </div>

        <ol className={styles.steps}>
          {steps.map((s, i) => (
            <li key={s.title} data-past={i < step || undefined}>
              <button type="button" aria-current={i === step ? "step" : undefined} onClick={() => { setPlaying(false); setStep(i); }}>
                <span className={styles.number} aria-hidden="true">{i + 1}</span>
                <span className={styles.name}>{s.title}</span>
              </button>
              <p>{s.line}</p>
            </li>
          ))}
        </ol>
        <p className={styles.caption} aria-hidden="true"><b>{steps[step].title}</b>{steps[step].line}</p>

        <div className={styles.under}>
          <p>This is an example with a made-up guest. To see it for real, book something with Sol, then <a href={site.ownerDemo} target="_blank" rel="noopener noreferrer">open the owner demo<span className="sr-only">, opens in a new tab</span></a> in the same browser. Your request will be waiting there.</p>
          <button type="button" className="btn quiet small" onClick={press}>
            {playing ? <PauseIcon size={18} weight="fill" aria-hidden /> : step === LAST ? <ArrowCounterClockwiseIcon size={18} weight="bold" aria-hidden /> : <PlayIcon size={18} weight="fill" aria-hidden />}
            {playing ? "Pause" : step === LAST ? "Play again" : "Play"}
          </button>
        </div>

        <div className={styles.more}>
          <div className={`glass ${styles.unsure}`}>
            <div className={styles.pair}>
              <p className={styles.bubble}>Can you bring a birthday cake on the boat?</p>
              <p className={styles.bubble}>I don’t have that in my notes. I’ll add it to your request, so the team can answer.</p>
              <p className={`${styles.bubble} ${styles.answer}`}><span className="sr-only">You: </span>Yes, bring it along. We’ll keep it cool for you.</p>
            </div>
            <h3>When it doesn’t know, it says so</h3>
            <p>We set it up to pass the question on, not to make up an answer. You see it next to the booking.</p>
          </div>
          <div className={styles.speaks}>
            <div className={`glass-dense ${styles.speaking}`}>
              <div className={styles.chips} role="group" aria-label="Language of the example">
                {languages.map((l, i) => (
                  <button key={l.code} type="button" lang={l.code} aria-pressed={i === language} onClick={() => setLanguage(i)}>{l.name}</button>
                ))}
              </div>
              <div className={styles.pair} lang={said.code}>
                <p className={styles.bubble}>{said.ask}</p>
                <p className={styles.bubble}>{said.answer}</p>
              </div>
              <h3>It answers in their language</h3>
              <p>You write your facts once. We set up the languages your customers use.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
