import About from "@/components/About";
import AgentDemo from "@/components/AgentDemo";
import AgentSteps from "@/components/AgentSteps";
import Assistant from "@/components/Assistant";
import Contact from "@/components/Contact";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Launcher from "@/components/Launcher";
import Navbar from "@/components/Navbar";
import Prices from "@/components/Prices";
import Process from "@/components/Process";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import Work from "@/components/Work";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Work />
        <Projects />
        <AgentDemo />
        <AgentSteps />
        <Assistant />
        <Services />
        <Prices />
        <Process />
        <About />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Launcher />
    </>
  );
}
