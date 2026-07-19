"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { FaGraduationCap, FaMicrophoneAlt, FaTrophy, FaFutbol, FaCode, FaPaintBrush, FaLaptopCode, FaBriefcase, FaAward, FaHeart } from "react-icons/fa";

export default function Floating3DCodeBackground() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const ctx = gsap.context(() => {
      const items = Array.from(container.querySelectorAll(".floating-3d-item"));

      // Set initial 3D positions & perspective transforms
      items.forEach((item, index) => {
        const depth = parseFloat(item.getAttribute("data-depth") || "1");
        const initialX = parseFloat(item.getAttribute("data-x") || "0");
        const initialY = parseFloat(item.getAttribute("data-y") || "0");
        const initialRotZ = (index % 2 === 0 ? 1 : -1) * (4 + index * 2);

        gsap.set(item, {
          x: initialX,
          y: initialY,
          z: depth * 50,
          rotationX: Math.sin(index) * 10,
          rotationY: Math.cos(index) * 10,
          rotationZ: initialRotZ,
          opacity: 0.82 + (index % 3) * 0.06,
          transformPerspective: 1000,
          transformStyle: "preserve-3d",
        });

        // Continuous smooth GSAP floating levitation for each relatable element
        gsap.to(item, {
          y: `+=${18 + (index % 4) * 10}`,
          x: `+=${(index % 2 === 0 ? 1 : -1) * (12 + (index % 3) * 8)}`,
          rotationX: `+=${(index % 2 === 0 ? 8 : -8)}`,
          rotationY: `+=${(index % 2 === 0 ? -10 : 10)}`,
          duration: 4.5 + (index % 4) * 1.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.25,
        });
      });

      // Mouse Parallax 3D Depth Shift
      const quickX = items.map((item) =>
        gsap.quickTo(item, "x", { duration: 0.8, ease: "power2.out" })
      );
      const quickY = items.map((item) =>
        gsap.quickTo(item, "y", { duration: 0.8, ease: "power2.out" })
      );
      const quickRotX = items.map((item) =>
        gsap.quickTo(item, "rotationX", { duration: 0.8, ease: "power2.out" })
      );
      const quickRotY = items.map((item) =>
        gsap.quickTo(item, "rotationY", { duration: 0.8, ease: "power2.out" })
      );

      const handleMouseMove = (e) => {
        const cx = window.innerWidth / 2;
        const cy = window.innerHeight / 2;
        const mouseX = (e.clientX - cx) / cx;
        const mouseY = (e.clientY - cy) / cy;

        items.forEach((item, i) => {
          const depth = parseFloat(item.getAttribute("data-depth") || "1");
          const baseX = parseFloat(item.getAttribute("data-x") || "0");
          const baseY = parseFloat(item.getAttribute("data-y") || "0");

          quickX[i](baseX + mouseX * depth * 40);
          quickY[i](baseY + mouseY * depth * 40);
          quickRotX[i](-mouseY * depth * 15);
          quickRotY[i](mouseX * depth * 15);
        });
      };

      window.addEventListener("mousemove", handleMouseMove);
      return () => window.removeEventListener("mousemove", handleMouseMove);
    }, container);

    return () => ctx.revert();
  }, []);

  // Relatable 3D Floating Elements
  const relatableElements = [
    { icon: <FaGraduationCap />, label: "BIT Student", sub: "Himalayan Whitehouse", top: "12%", left: "5%", depth: 1.5, color: "#818cf8" },
    { icon: <FaMicrophoneAlt />, label: "Best Anchor", sub: "Master of Ceremony", top: "20%", right: "6%", depth: 1.8, color: "#f472b6" },
    { icon: <FaCode />, label: "React & Next.js", sub: "Full-Stack Dev", top: "40%", left: "4%", depth: 1.3, color: "#38bdf8" },
    { icon: <FaAward />, label: "NAST Design Award", sub: "Kathmandu Contest", top: "35%", right: "10%", depth: 1.6, color: "#22d3ee" },
    { icon: <FaBriefcase />, label: "Motion Age & Freelance", sub: "2+ Years Exp", top: "62%", left: "6%", depth: 1.4, color: "#34d399" },
    { icon: <FaFutbol />, label: "Sports Winner", sub: "Cricket & Futsal", top: "75%", right: "7%", depth: 1.2, color: "#fbbf24" },
    { icon: <FaTrophy />, label: "3rd National Poetry", sub: "Creative Writing", top: "86%", left: "14%", depth: 1.7, color: "#a78bfa" },
    { icon: <FaPaintBrush />, label: "UI/UX & Photoshop", sub: "Graphic Design", top: "52%", left: "80%", depth: 1.1, color: "#ec4899" },
    { icon: <FaLaptopCode />, label: "9+ Projects", sub: "E-Commerce & Systems", top: "82%", right: "30%", depth: 1.4, color: "#2dd4bf" },
  ];

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
        perspective: "1000px",
      }}
    >
      {/* Background Ambient Gradient Orbs */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "5%",
          width: "420px",
          height: "420px",
          background: "radial-gradient(circle, rgba(99,102,241,0.14) 0%, transparent 70%)",
          filter: "blur(70px)",
          borderRadius: "50%",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "15%",
          right: "5%",
          width: "480px",
          height: "480px",
          background: "radial-gradient(circle, rgba(236,72,153,0.12) 0%, transparent 70%)",
          filter: "blur(80px)",
          borderRadius: "50%",
        }}
      />

      {/* Cyber Grid Backdrop */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(to right, rgba(99,102,241,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(99,102,241,0.04) 1px, transparent 1px)`,
          backgroundSize: "65px 65px",
          maskImage: "radial-gradient(ellipse at center, black 40%, transparent 85%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 40%, transparent 85%)",
        }}
      />

      {/* Relatable 3D Flying Elements */}
      {relatableElements.map((el, i) => (
        <div
          key={i}
          className="floating-3d-item"
          data-depth={el.depth}
          data-x={(i % 3) * 10 - 15}
          data-y={(i % 2) * 10 - 10}
          style={{
            position: "absolute",
            top: el.top,
            left: el.left,
            right: el.right,
            display: "inline-flex",
            alignItems: "center",
            gap: "0.75rem",
            padding: "0.6rem 1.2rem",
            background: "var(--glass-bg)",
            backdropFilter: "blur(12px)",
            border: `1px solid ${el.color}44`,
            borderRadius: "var(--border-radius-full)",
            boxShadow: `0 12px 30px -8px ${el.color}33`,
            color: el.color,
            fontFamily: "var(--font-primary)",
            fontSize: "0.85rem",
            fontWeight: 700,
            whiteSpace: "nowrap",
          }}
        >
          <span style={{ fontSize: "1.1rem" }}>{el.icon}</span>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.2 }}>
            <span style={{ color: "var(--text)", fontWeight: 700 }}>{el.label}</span>
            <span style={{ fontSize: "0.7rem", color: "var(--text-lighter)", fontWeight: 500 }}>{el.sub}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
