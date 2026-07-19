"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function MarqueeTicker() {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const ctx = gsap.context(() => {
      gsap.to(track, {
        xPercent: -50,
        repeat: -1,
        duration: 25,
        ease: "none",
      });
    });

    return () => ctx.revert();
  }, []);

  const items = [
    "FULL-STACK WEB DEVELOPER",
    "BACHELOR OF IT STUDENT",
    "EVENT HOST & BEST ANCHOR",
    "REACT.JS & NEXT.JS 16",
    "UI/UX DESIGN & PHOTOSHOP",
    "FREELANCER & MOTION AGE DEV",
    "NAST DESIGN KATHMANDU WINNER",
    "NATIONAL POETRY MEDALIST",
    "SPORTS CHAMPION (CRICKET/FUTSAL)",
  ];

  return (
    <div
      style={{
        width: "100%",
        overflow: "hidden",
        padding: "1.25rem 0",
        background: "linear-gradient(90deg, rgba(15, 23, 42, 0.9) 0%, rgba(30, 41, 59, 0.9) 100%)",
        borderTop: "1px solid rgba(99, 102, 241, 0.2)",
        borderBottom: "1px solid rgba(236, 72, 153, 0.2)",
        boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.5)",
        margin: "2rem 0",
        display: "flex",
        alignItems: "center",
        pointerEvents: "none",
        userSelect: "none",
      }}
    >
      <div
        ref={trackRef}
        style={{
          display: "flex",
          whiteSpace: "nowrap",
          willChange: "transform",
          gap: "2rem",
        }}
      >
        {[...items, ...items].map((text, i) => (
          <div
            key={i}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "1.5rem",
              fontFamily: "var(--font-primary)",
              fontWeight: 800,
              fontSize: "0.95rem",
              letterSpacing: "2px",
              color: i % 2 === 0 ? "var(--primary)" : "var(--secondary)",
              textShadow: "0 0 15px rgba(99, 102, 241, 0.4)",
            }}
          >
            <span>{text}</span>
            <span style={{ color: "#22d3ee", fontSize: "1.2rem" }}>✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
