import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Contact />
        <footer className="border-t border-smoke px-8 py-8 text-center font-body text-xs text-mist md:px-20">
          © 2026 Your Name. Built with Next.js & Framer Motion.
        </footer>
      </main>
    </>
  );
}