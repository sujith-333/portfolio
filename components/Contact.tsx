"use client";
import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [glitch, setGlitch] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/xkokedew", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const inputStyle = {
    width: "100%",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid #2e2e3e",
    padding: "1rem 1.25rem",
    fontFamily: "monospace",
    fontSize: "0.85rem",
    color: "#f0f0f5",
    outline: "none",
    transition: "border-color 0.2s",
    boxSizing: "border-box" as const,
  };

  const socials = [
    { label: "GitHub", href: "https://github.com/sujith-333" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/sujith-vundavalli-9b1477406/" },
    { label: "Twitter", href: "#" },
  ];

  return (
    <section id="contact" ref={ref} style={{
      padding: "10rem 5vw",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Background glow */}
      <div style={{
        position: "absolute", bottom: 0, left: "50%",
        transform: "translateX(-50%)",
        width: "800px", height: "400px",
        background: "radial-gradient(ellipse, rgba(127,255,178,0.07) 0%, transparent 70%)",
        pointerEvents: "none",
      }} />

      {/* Scanlines */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none", zIndex: 0,
        backgroundImage: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(127,255,178,0.01) 2px, rgba(127,255,178,0.01) 4px)",
      }} />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        style={{ position: "relative", zIndex: 1, maxWidth: "800px", margin: "0 auto" }}>

        <p style={{
          fontFamily: "monospace", fontSize: "0.7rem",
          letterSpacing: "0.3em", textTransform: "uppercase",
          color: "#7fffb2", marginBottom: "2rem",
        }}>// Let's build something great</p>

        {/* Glitch heading */}
        <div
          style={{ position: "relative", display: "inline-block", marginBottom: "4rem" }}
          onMouseEnter={() => { setGlitch(true); setTimeout(() => setGlitch(false), 300); }}>
          <h2 style={{
            fontSize: "clamp(3rem, 10vw, 8rem)",
            fontWeight: 800, lineHeight: 0.9,
            letterSpacing: "-0.03em",
            color: "#f0f0f5",
            textShadow: glitch ? "4px 0 #ff00ff, -4px 0 #00ffff" : "none",
            transition: "text-shadow 0.05s",
            position: "relative", zIndex: 1,
          }}>
            Let's Talk<span style={{ color: "#7fffb2" }}>.</span>
          </h2>
          {glitch && (
            <>
              <h2 style={{
                fontSize: "clamp(3rem, 10vw, 8rem)",
                fontWeight: 800, lineHeight: 0.9,
                letterSpacing: "-0.03em",
                color: "#ff00ff", opacity: 0.4,
                position: "absolute", top: "3px", left: "-4px", zIndex: 0,
                pointerEvents: "none", margin: 0,
              }}>Let's Talk.</h2>
              <h2 style={{
                fontSize: "clamp(3rem, 10vw, 8rem)",
                fontWeight: 800, lineHeight: 0.9,
                letterSpacing: "-0.03em",
                color: "#00ffff", opacity: 0.4,
                position: "absolute", top: "-3px", left: "4px", zIndex: 0,
                pointerEvents: "none", margin: 0,
              }}>Let's Talk.</h2>
            </>
          )}
        </div>

        {/* Form */}
        {status === "success" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              padding: "3rem",
              border: "1px solid #7fffb2",
              textAlign: "center",
              boxShadow: "0 0 40px rgba(127,255,178,0.15)",
            }}>
            <p style={{ fontFamily: "monospace", fontSize: "0.7rem", color: "#7fffb2", letterSpacing: "0.2em", marginBottom: "1rem" }}>
              ✓ MESSAGE SENT
            </p>
            <p style={{ fontFamily: "monospace", fontSize: "0.85rem", color: "#9898b0" }}>
              Thanks for reaching out! I'll get back to you soon.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            {/* Name & Email row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
              <div>
                <label style={{
                  fontFamily: "monospace", fontSize: "0.65rem",
                  letterSpacing: "0.2em", textTransform: "uppercase",
                  color: "#7fffb2", display: "block", marginBottom: "0.5rem",
                }}>Name</label>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  placeholder="John Doe"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = "#7fffb2"}
                  onBlur={e => e.target.style.borderColor = "#2e2e3e"}
                />
              </div>
              <div>
                <label style={{
                  fontFamily: "monospace", fontSize: "0.65rem",
                  letterSpacing: "0.2em", textTransform: "uppercase",
                  color: "#7fffb2", display: "block", marginBottom: "0.5rem",
                }}>Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                  placeholder="john@example.com"
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = "#7fffb2"}
                  onBlur={e => e.target.style.borderColor = "#2e2e3e"}
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label style={{
                fontFamily: "monospace", fontSize: "0.65rem",
                letterSpacing: "0.2em", textTransform: "uppercase",
                color: "#7fffb2", display: "block", marginBottom: "0.5rem",
              }}>Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                required
                placeholder="Tell me about your project..."
                rows={6}
                style={{ ...inputStyle, resize: "vertical" }}
                onFocus={e => e.target.style.borderColor = "#7fffb2"}
                onBlur={e => e.target.style.borderColor = "#2e2e3e"}
              />
            </div>

            {/* Submit */}
            <div style={{ display: "flex", alignItems: "center", gap: "2rem", flexWrap: "wrap" }}>
              <motion.button
                type="submit"
                disabled={status === "sending"}
                whileHover={{ boxShadow: "0 0 60px rgba(127,255,178,0.5)", scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  padding: "1rem 3rem",
                  background: "#7fffb2",
                  color: "#0a0a0f",
                  fontFamily: "monospace",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  border: "none",
                  cursor: status === "sending" ? "wait" : "pointer",
                  boxShadow: "0 0 30px rgba(127,255,178,0.3)",
                  opacity: status === "sending" ? 0.7 : 1,
                }}>
                {status === "sending" ? "Sending..." : "Send Message →"}
              </motion.button>

              {status === "error" && (
                <p style={{ fontFamily: "monospace", fontSize: "0.75rem", color: "#ff6b6b" }}>
                  ✗ Something went wrong. Try again.
                </p>
              )}

              {/* Terminal email */}
              <p style={{ fontFamily: "monospace", fontSize: "0.7rem", color: "#2e2e3e" }}>
                <span style={{ color: "#7fffb2" }}>$ </span>
                <span style={{ color: "#9898b0" }}>or email: </span>
                <a href="mailto:sujithvundavalli.work@gmail.com" style={{ color: "#f0f0f5", textDecoration: "none" }}>
                  sujithvundavalli.work@gmail.com
                </a>
              </p>
            </div>
          </form>
        )}

        {/* Socials */}
        <div style={{ display: "flex", gap: "3rem", marginTop: "5rem" }}>
          {socials.map((s) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ color: "#7fffb2", y: -2 }}
              style={{
                fontFamily: "monospace",
                fontSize: "0.7rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                textDecoration: "none",
                color: "#9898b0",
                transition: "color 0.2s",
              }}>
              {s.label}
            </motion.a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}