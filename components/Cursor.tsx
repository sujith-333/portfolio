"use client";
import { useEffect, useRef } from "react";

export default function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let x = 0, y = 0;
    let ringX = 0, ringY = 0;

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      // Dot follows instantly
      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${x - 4}px, ${y - 4}px)`;
      }
    };

    // Ring follows with lag (no framer-motion spring)
    const animate = () => {
      ringX += (x - ringX) * 0.12;
      ringY += (y - ringY) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringX - 16}px, ${ringY - 16}px)`;
      }
      requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove);
    const frame = requestAnimationFrame(animate);

    // Hover effects
    const onEnter = () => {
      if (ringRef.current) {
        ringRef.current.style.width = "48px";
        ringRef.current.style.height = "48px";
        ringRef.current.style.borderColor = "#7fffb2";
        ringRef.current.style.boxShadow = "0 0 20px rgba(127,255,178,0.5)";
      }
    };
    const onLeave = () => {
      if (ringRef.current) {
        ringRef.current.style.width = "32px";
        ringRef.current.style.height = "32px";
        ringRef.current.style.borderColor = "rgba(127,255,178,0.6)";
        ringRef.current.style.boxShadow = "0 0 8px rgba(127,255,178,0.2)";
      }
    };

    const interactives = document.querySelectorAll("a, button");
    interactives.forEach(el => {
      el.addEventListener("mouseenter", onEnter);
      el.addEventListener("mouseleave", onLeave);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame);
      interactives.forEach(el => {
        el.removeEventListener("mouseenter", onEnter);
        el.removeEventListener("mouseleave", onLeave);
      });
    };
  }, []);

  return (
    <>
      {/* Outer ring */}
      <div ref={ringRef} style={{
        position: "fixed",
        top: 0, left: 0,
        width: "32px", height: "32px",
        borderRadius: "50%",
        border: "1px solid rgba(127,255,178,0.6)",
        boxShadow: "0 0 8px rgba(127,255,178,0.2)",
        pointerEvents: "none",
        zIndex: 99999,
        transition: "width 0.2s, height 0.2s, box-shadow 0.2s",
        willChange: "transform",
      }} />

      {/* Inner dot */}
      <div ref={dotRef} style={{
        position: "fixed",
        top: 0, left: 0,
        width: "8px", height: "8px",
        borderRadius: "50%",
        background: "#7fffb2",
        boxShadow: "0 0 8px #7fffb2",
        pointerEvents: "none",
        zIndex: 99999,
        willChange: "transform",
      }} />
    </>
  );
}