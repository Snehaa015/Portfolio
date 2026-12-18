import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Credentials from "@/components/Credentials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import AskAI from "@/components/AskAI";
import CustomCursor from "@/components/CustomCursor";
import MotionBackground from "@/components/MotionBackground";
import BackToTop from "@/components/BackToTop";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <div className="relative bg-[#EFECE6] text-[#141612]">
      <CustomCursor />
      <MotionBackground />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Reveal>
          <About />
        </Reveal>
        <Reveal>
          <Skills />
        </Reveal>
        <Reveal>
          <Projects />
        </Reveal>
        <Reveal>
          <Credentials />
        </Reveal>
        <Reveal>
          <Contact />
        </Reveal>
      </main>
      <Footer />
      <BackToTop />
      <AskAI />
    </div>
  );
}
