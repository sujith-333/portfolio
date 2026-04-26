"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const skills = {
  "Frontend": ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  "Backend": ["Node.js", "Express", "PostgreSQL", "Redis", "Prisma"],
  "DevOps": ["Docker", "GitHub Actions", "Vercel", "AWS", "Linux"],
  "Tools": ["Figma", "Git", "Vim", "Postman", "Jest"],
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <section id="skills" ref={ref} style={{
      padding: "8rem 5vw",
      background: "linear-gradient(180deg, #0a0a0f 0%, #0f0f1a 50%, #0a0a0f 100%)",
      position: "relative",
    }}>
      {/* Glow */}
      <div style={{
        position: "absolute", top: "50%", left: "50%",
        transform: "translate(-50%, -50%)",
        width: "600px", height: "300px",
        background: "radial-gradient(ellipse, rgba(127,255,178,0.04) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ marginBottom: "5rem" }}>
        <p style={{
          fontFamily: "monospace", fontSize: "0.7rem",
          letterSpacing: "0.3em", textTransform: "uppercase",
          color: "#7fffb2", marginBottom: "1rem",
        }}>// Arsenal</p>
        <h2 style={{
          fontSize: "clamp(3rem, 8vw, 7rem)",
          fontWeight: 800, lineHeight: 0.9,
          letterSpacing: "-0.03em", color: "#f0f0f5",
        }}>
          Tech<br />
          <span style={{ color: "#9898b0" }}>Stack</span>
          <span style={{ color: "#7fffb2" }}>.</span>
        </h2>
      </motion.div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "4rem",
      }}>
        {Object.entries(skills).map(([cat, items], ci) => (
          <motion.div key={cat}
            initial={{ opacity: 0, y: 32 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: ci * 0.1 }}>
            <p style={{
              fontFamily: "monospace", fontSize: "0.65rem",
              letterSpacing: "0.3em", textTransform: "uppercase",
              color: "#7fffb2", marginBottom: "1.5rem",
              paddingBottom: "0.75rem",
              borderBottom: "1px solid #2e2e3e",
            }}>{cat}</p>
            <ul style={{ listStyle: "none", padding: 0 }}>
              {items.map((skill, si) => (
                <motion.li key={skill}
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: ci * 0.1 + si * 0.06 }}
                  onMouseEnter={() => setHoveredSkill(skill)}
                  onMouseLeave={() => setHoveredSkill(null)}
                  style={{
                    fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
                    fontWeight: 700,
                    padding: "0.4rem 0",
                    color: hoveredSkill === skill ? "#7fffb2" : "#c8c8d8",
                    transition: "all 0.2s",
                    cursor: "default",
                    letterSpacing: "-0.01em",
                    textShadow: hoveredSkill === skill ? "0 0 20px rgba(127,255,178,0.5)" : "none",
                    transform: hoveredSkill === skill ? "translateX(8px)" : "translateX(0)",
                    display: "block",
                  }}>
                  {skill}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}