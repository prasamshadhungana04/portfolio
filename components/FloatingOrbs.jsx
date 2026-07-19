"use client";

import { useEffect, useRef } from "react";

export default function FloatingOrbs() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Mouse parallax effect on orbs
    const handleMouseMove = (e) => {
      const orbs = container.querySelectorAll(".orb");
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / cx;
      const dy = (e.clientY - cy) / cy;

      orbs.forEach((orb, i) => {
        const depth = (i + 1) * 8;
        orb.style.transform = `translate(${dx * depth}px, ${dy * depth}px)`;
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const orbs = [
    { size: 320, top: "10%", left: "5%", color: "rgba(99,102,241,0.12)", delay: "0s", duration: "18s" },
    { size: 240, top: "60%", right: "8%", color: "rgba(236,72,153,0.10)", delay: "3s", duration: "22s" },
    { size: 180, top: "30%", left: "55%", color: "rgba(20,184,166,0.10)", delay: "6s", duration: "16s" },
    { size: 140, top: "80%", left: "20%", color: "rgba(139,92,246,0.12)", delay: "1s", duration: "20s" },
    { size: 100, top: "15%", right: "25%", color: "rgba(249,115,22,0.08)", delay: "4s", duration: "14s" },
    { size: 80,  top: "50%", left: "40%", color: "rgba(34,211,238,0.09)", delay: "7s", duration: "25s" },
  ];

  return (
    <div
      ref={containerRef}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: -1,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {orbs.map((orb, i) => (
        <div
          key={i}
          className="orb"
          style={{
            position: "absolute",
            width: orb.size,
            height: orb.size,
            top: orb.top,
            left: orb.left,
            right: orb.right,
            background: orb.color,
            borderRadius: "50%",
            filter: "blur(60px)",
            animation: `orbFloat ${orb.duration} ease-in-out ${orb.delay} infinite alternate`,
            transition: "transform 0.3s ease-out",
          }}
        />
      ))}

      {/* Grid dot pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `radial-gradient(circle, rgba(99,102,241,0.08) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 80%)",
        }}
      />
    </div>
  );
}
