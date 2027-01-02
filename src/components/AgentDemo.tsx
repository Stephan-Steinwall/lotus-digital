import Image from "next/image";
import { site } from "@/content/site";
import { whatsappLink } from "@/lib/whatsapp";
import styles from "./AgentDemo.module.css";

export default function AgentDemo() {
  return (
    <section id="agent-demo" className="section">
      <div className="wrap">
        <div className={styles.stage}>
          <Image className={styles.wide} src="/projects/saltpalm-agent.webp" width={1920} height={1080} sizes="(max-width: 860px) 1px, 1280px" alt="A Miami tour website with its AI agent open. A family asks what to do on Friday, and the agent suggests a tour and works out the total of $217." />
          <Image className={styles.tall} src="/projects/saltpalm-chat.webp" width={600} height={1055} sizes="(max-width: 860px) 90vw, 1px" alt="The AI agent suggests a tour to a family and works out the total of $217." />
          <div className={`glass-dense ${styles.panel}`}>
            <h2>Try a live AI agent</h2>
            <p>Sol works on a tour website we made up. Ask it for a day out in Miami. It suggests a tour, works out the price and takes the booking request, in English or Spanish.</p>
            <p className={styles.note}>It’s a demo, so nothing is really booked.</p>
            <div className={styles.links}>
              <a className="btn" href={site.agentDemo} target="_blank" rel="noopener noreferrer">Try Sol<span className="sr-only">, opens in a new tab</span></a>
              <a className="btn quiet" href={whatsappLink([["", "Hi Lotus Digital, I tried your AI agent demo and I’d like one for my business."]])} target="_blank" rel="noopener noreferrer">I want one like this<span className="sr-only">, opens WhatsApp in a new tab</span></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
