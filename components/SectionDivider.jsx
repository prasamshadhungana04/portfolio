"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { FaStar } from "react-icons/fa";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function SectionDivider({ label = "✦ ✦ ✦" }) {
  const dividerRef = useRef(null);
  const leftLineRef = useRef(null);
  const rightLineRef = useRef(null);
  const badgeRef = useRef(null);

  useEffect(() => {
    const el = dividerRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          toggleActions: "play none none reverse",
        },
      });

      tl.fromTo(
        [leftLineRef.current, rightLineRef.current],
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, ease: "power4.out", stagger: 0.1 }
      ).fromTo(
        badgeRef.current,
        { scale: 0, rotate: -180, opacity: 0 },
        { scale: 1, rotate: 0, opacity: 1, duration: 0.6, ease: "back.out(1.7)" },
        "-=0.4"
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={dividerRef}
      style={{
        width: "100%",
        maxWidth: "1280px",
        margin: "3rem auto",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "1.5rem",
        position: "relative",
        overflow: "hidden",
        padding: "0 2rem",
        boxSizing: "border-box",
      }}
    >
      <div
        ref={leftLineRef}
        style={{
          flex: 1,
          height: "2px",
          background: "linear-gradient(90deg, transparent 0%, var(--primary) 100%)",
          transformOrigin: "right center",
          boxShadow: "0 0 10px var(--primary)",
        }}
      />

      <div
        ref={badgeRef}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.5rem",
          padding: "0.5rem 1.25rem",
          background: "var(--glass-bg)",
          backdropFilter: "blur(12px)",
          border: "1px solid var(--glass-border)",
          borderRadius: "9999px",
          fontSize: "0.85rem",
          fontWeight: 700,
          color: "var(--primary)",
          boxShadow: "0 0 20px rgba(99, 102, 241, 0.3)",
          letterSpacing: "1px",
          whiteSpace: "nowrap",
        }}
      >
        <FaStar style={{ color: "var(--secondary)" }} />
        <span>{label}</span>
      </div>

      <div
        ref={rightLineRef}
        style={{
          flex: 1,
          height: "2px",
          background: "linear-gradient(90deg, var(--secondary) 0%, transparent 100%)",
          transformOrigin: "left center",
          boxShadow: "0 0 10px var(--secondary)",
        }}
      />
    </div>
  );
}
