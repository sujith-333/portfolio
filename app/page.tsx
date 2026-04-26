"use client";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Cursor from "@/components/Cursor";

export default function Home() {
  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <Skills />
        <Contact />
        <footer style={{
          borderTop: "1px solid #2e2e3e",
          padding: "2rem 5vw",
          textAlign: "center",
          fontFamily: "monospace",
          fontSize: "0.75rem",
          color: "#9898b0",
        }}>
          © 2026 V V S Sujith. Built with Next.js & Framer Motion.
        </footer>
      </main>
    </>
  );
}