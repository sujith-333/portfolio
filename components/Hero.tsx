"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const roles = ["Full-Stack Developer", "UI Engineer", "Open Source Contributor", "Problem Solver"];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const role = roles[roleIndex];
    if (typing) {
      if (displayed.length < role.length) {
        const t = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 60);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
        return () => clearTimeout(t);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIndex]);

  // Random glitch trigger
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 200);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={ref} style={{
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      padding: "100px 5vw",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Animated grid background */}
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        backgroundImage: `
          linear-gradient(rgba(127,255,178,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(127,255,178,0.04) 1px, transparent 1px)
        `,
        backgroundSize: "80px 80px",
        animation: "gridMove 20s linear infinite",
      }} />

      {/* Radial glow */}
      <div style={{
        position: "absolute", top: "20%", left: "10%",
        width: "600px", height: "600px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(127,255,178,0.08) 0%, transparent 70%)",
        filter: "blur(40px)", zIndex: 0,
      }} />
      <div style={{
        position: "absolute", bottom: "10%", right: "5%",
        width: "400px", height: "400px", borderRadius: "50%",
        background: "radial-gradient(circle, rgba(100,100,255,0.06) 0%, transparent 70%)",
        filter: "blur(60px)", zIndex: 0,
      }} />

      <motion.div style={{ y, opacity, position: "relative", zIndex: 1 }}>
        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            fontFamily: "monospace", fontSize: "0.75rem",
            letterSpacing: "0.3em", textTransform: "uppercase",
            color: "#7fffb2", marginBottom: "2rem",
            display: "flex", alignItems: "center", gap: "0.75rem",
          }}>
          <span style={{
            display: "inline-block", width: "8px", height: "8px",
            borderRadius: "50%", background: "#7fffb2",
            boxShadow: "0 0 12px #7fffb2",
            animation: "pulse 2s ease-in-out infinite",
          }} />
          Available for work
        </motion.p>

        {/* Glitch Name */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          style={{ position: "relative", marginBottom: "1.5rem" }}>
          <h1 style={{
            fontSize: "clamp(4rem, 13vw, 12rem)",
            fontWeight: 800,
            lineHeight: 0.85,
            letterSpacing: "-0.03em",
            color: "#f0f0f5",
            position: "relative",
            zIndex: 1,
          }}>
            Hi, I'm
          </h1>

          {/* Glitch name */}
          <div style={{ position: "relative", display: "inline-block" }}>
            <h1 style={{
              fontSize: "clamp(4rem, 13vw, 12rem)",
              fontWeight: 800,
              lineHeight: 0.85,
              letterSpacing: "-0.03em",
              color: "#7fffb2",
              position: "relative",
              zIndex: 1,
              textShadow: glitch
                ? "4px 0 #ff00ff, -4px 0 #00ffff"
                : "0 0 40px rgba(127,255,178,0.3)",
              transition: "text-shadow 0.05s",
            }}>
              V V S Sujith
            </h1>
            {/* Glitch layers */}
            {glitch && (
              <>
                <h1 style={{
                  fontSize: "clamp(4rem, 13vw, 12rem)",
                  fontWeight: 800, lineHeight: 0.85,
                  letterSpacing: "-0.03em",
                  color: "#ff00ff", opacity: 0.5,
                  position: "absolute", top: "3px", left: "-4px", zIndex: 0,
                  pointerEvents: "none",
                }}>V V S Sujith</h1>
                <h1 style={{
                  fontSize: "clamp(4rem, 13vw, 12rem)",
                  fontWeight: 800, lineHeight: 0.85,
                  letterSpacing: "-0.03em",
                  color: "#00ffff", opacity: 0.5,
                  position: "absolute", top: "-3px", left: "4px", zIndex: 0,
                  pointerEvents: "none",
                }}>V V S Sujith</h1>
              </>
            )}
          </div>
        </motion.div>

        {/* Typewriter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          style={{
            fontFamily: "monospace",
            fontSize: "clamp(1rem, 2.5vw, 1.8rem)",
            color: "#9898b0",
            marginBottom: "2rem",
            minHeight: "2.5rem",
          }}>
          <span style={{ color: "#7fffb2" }}>// </span>
          {displayed}
          <span style={{
            display: "inline-block", width: "2px", height: "1.2em",
            background: "#7fffb2", marginLeft: "2px",
            verticalAlign: "middle",
            animation: "blink 1s step-end infinite",
          }} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          style={{
            maxWidth: "520px", fontFamily: "monospace",
            fontSize: "0.95rem", lineHeight: 1.8,
            color: "#9898b0", marginBottom: "3rem",
          }}>
          I build fast, accessible, and beautifully crafted web experiences.
          Passionate about clean code, design systems, and shipping things that matter.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <a href="#projects" style={{
            padding: "0.85rem 2.5rem",
            background: "#7fffb2",
            color: "#0a0a0f",
            fontFamily: "monospace",
            fontSize: "0.75rem",
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            textDecoration: "none",
            transition: "all 0.2s",
            boxShadow: "0 0 30px rgba(127,255,178,0.3)",
          }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 0 60px rgba(127,255,178,0.6)")}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 0 30px rgba(127,255,178,0.3)")}>
            View Work →
          </a>
          <a href="#contact" style={{
            padding: "0.85rem 2.5rem",
            border: "1px solid #2e2e3e",
            color: "#9898b0",
            fontFamily: "monospace",
            fontSize: "0.75rem",
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            textDecoration: "none",
            transition: "all 0.2s",
          }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = "#7fffb2";
              e.currentTarget.style.color = "#7fffb2";
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = "#2e2e3e";
              e.currentTarget.style.color = "#9898b0";
            }}>
            Get in Touch
          </a>
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes gridMove {
          0% { transform: translateY(0); }
          100% { transform: translateY(80px); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; box-shadow: 0 0 12px #7fffb2; }
          50% { opacity: 0.5; box-shadow: 0 0 4px #7fffb2; }
        }
      `}</style>
    </section>
  );
}