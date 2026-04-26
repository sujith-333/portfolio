"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import Link from "next/link";

const links = ["Projects", "Skills", "Contact"];

export default function Navbar() {
  const { scrollY } = useScroll();
  const borderOpacity = useTransform(scrollY, [0, 80], [0, 1]);
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <motion.nav style={{
      position: "fixed", top: 0, left: 0, right: 0,
      zIndex: 50,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "1.5rem 5vw",
      backdropFilter: "blur(20px)",
      WebkitBackdropFilter: "blur(20px)",
      background: "rgba(10,10,15,0.8)",
      borderBottom: "1px solid rgba(46,46,62,0.6)",
    }}>
      {/* Logo */}
      <Link href="/" style={{ textDecoration: "none" }}>
        <motion.div
          whileHover={{ scale: 1.05 }}
          style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
          <div style={{
            width: "32px", height: "32px",
            border: "1px solid #7fffb2",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 0 12px rgba(127,255,178,0.3)",
          }}>
            <span style={{
              fontFamily: "monospace", fontSize: "0.7rem",
              fontWeight: 700, color: "#7fffb2",
            }}>YN</span>
          </div>
          <span style={{
            fontFamily: "monospace", fontSize: "0.7rem",
            color: "#9898b0", letterSpacing: "0.1em",
          }}>v1.0.0</span>
        </motion.div>
      </Link>

      {/* Center — terminal style */}
      <div style={{
        display: "flex", alignItems: "center", gap: "0.5rem",
        fontFamily: "monospace", fontSize: "0.7rem", color: "#2e2e3e",
      }}>
        <span style={{ color: "#7fffb2" }}>▶</span>
        <span>portfolio.exe</span>
        <span style={{
          display: "inline-block", width: "8px", height: "2px",
          background: "#7fffb2",
          animation: "blink 1s step-end infinite",
        }} />
      </div>

      {/* Nav links */}
      <div style={{ display: "flex", gap: "2.5rem", alignItems: "center" }}>
        {links.map((item, i) => (
          <motion.a
            key={item}
            href={`#${item.toLowerCase()}`}
            onMouseEnter={() => setHovered(item)}
            onMouseLeave={() => setHovered(null)}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            style={{
              fontFamily: "monospace",
              fontSize: "0.7rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              textDecoration: "none",
              color: hovered === item ? "#7fffb2" : "#9898b0",
              transition: "color 0.2s",
              position: "relative",
            }}>
            <span style={{ color: "#2e2e3e" }}>0{i + 1}_</span>
            {item}
            {hovered === item && (
              <motion.div
                layoutId="nav-underline"
                style={{
                  position: "absolute", bottom: "-4px", left: 0, right: 0,
                  height: "1px", background: "#7fffb2",
                  boxShadow: "0 0 8px #7fffb2",
                }}
              />
            )}
          </motion.a>
        ))}

        {/* Hire me badge */}
        <motion.a
          href="#contact"
          whileHover={{ scale: 1.05, boxShadow: "0 0 24px rgba(127,255,178,0.4)" }}
          style={{
            fontFamily: "monospace", fontSize: "0.65rem",
            letterSpacing: "0.15em", textTransform: "uppercase",
            textDecoration: "none",
            padding: "0.5rem 1.25rem",
            border: "1px solid #7fffb2",
            color: "#7fffb2",
            boxShadow: "0 0 12px rgba(127,255,178,0.2)",
            transition: "all 0.2s",
          }}>
          Hire Me
        </motion.a>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
      `}</style>
    </motion.nav>
  );
}