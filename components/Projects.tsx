"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const projects = [
  {
    num: "01",
    title: "Project Alpha",
    description: "A real-time collaborative tool built with Next.js, WebSockets, and PostgreSQL.",
    tags: ["Next.js", "WebSocket", "PostgreSQL"],
    link: "https://github.com/sujith-333",
  },
  {
    num: "02",
    title: "Project Beta",
    description: "AI-powered image editing SaaS with Stripe billing and OpenAI integration.",
    tags: ["React", "OpenAI", "Stripe"],
    link: "https://github.com/sujith-333",
  },
  {
    num: "03",
    title: "Project Gamma",
    description: "Open-source CLI tool with 2k+ GitHub stars for developer workflow automation.",
    tags: ["TypeScript", "Node.js", "CLI"],
    link: "https://github.com/sujith-333",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="projects" ref={ref} style={{ padding: "8rem 5vw", position: "relative" }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ marginBottom: "4rem" }}>
        <p style={{
          fontFamily: "monospace", fontSize: "0.7rem",
          letterSpacing: "0.3em", textTransform: "uppercase",
          color: "#7fffb2", marginBottom: "1rem",
        }}>// Selected Work</p>
        <h2 style={{
          fontSize: "clamp(3rem, 8vw, 7rem)",
          fontWeight: 800, lineHeight: 0.9,
          letterSpacing: "-0.03em", color: "#f0f0f5",
        }}>
          Projects<span style={{ color: "#7fffb2" }}>.</span>
        </h2>
      </motion.div>

      <div style={{ borderTop: "1px solid #2e2e3e" }}>
        {projects.map((p, i) => (
          <motion.a
            key={p.num}
            href={p.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.15 }}
            onMouseEnter={() => setHovered(p.num)}
            onMouseLeave={() => setHovered(null)}
            style={{
              display: "grid",
              gridTemplateColumns: "60px 1fr auto",
              gap: "2rem",
              alignItems: "center",
              padding: "2.5rem 0",
              borderBottom: "1px solid #2e2e3e",
              textDecoration: "none",
              transition: "all 0.3s",
              background: hovered === p.num
                ? "linear-gradient(90deg, rgba(127,255,178,0.03) 0%, transparent 100%)"
                : "transparent",
            }}>
            <span style={{
              fontFamily: "monospace", fontSize: "0.7rem",
              color: hovered === p.num ? "#7fffb2" : "#2e2e3e",
              transition: "color 0.3s",
            }}>{p.num}</span>

            <div>
              <h3 style={{
                fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                fontWeight: 700,
                color: hovered === p.num ? "#7fffb2" : "#f0f0f5",
                transition: "color 0.3s",
                marginBottom: "0.5rem",
                letterSpacing: "-0.02em",
              }}>{p.title}</h3>
              <p style={{
                fontFamily: "monospace", fontSize: "0.8rem",
                color: "#9898b0", lineHeight: 1.6,
                maxWidth: "500px",
              }}>{p.description}</p>
              <div style={{ display: "flex", gap: "0.5rem", marginTop: "1rem", flexWrap: "wrap" }}>
                {p.tags.map(tag => (
                  <span key={tag} style={{
                    fontFamily: "monospace", fontSize: "0.65rem",
                    padding: "0.25rem 0.75rem",
                    border: `1px solid ${hovered === p.num ? "#7fffb2" : "#2e2e3e"}`,
                    color: hovered === p.num ? "#7fffb2" : "#9898b0",
                    transition: "all 0.3s",
                  }}>{tag}</span>
                ))}
              </div>
            </div>

            <motion.span
              animate={{ x: hovered === p.num ? 8 : 0 }}
              style={{
                fontFamily: "monospace", fontSize: "1.5rem",
                color: hovered === p.num ? "#7fffb2" : "#2e2e3e",
                transition: "color 0.3s",
              }}>→</motion.span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}