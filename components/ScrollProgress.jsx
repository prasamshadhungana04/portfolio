"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ScrollProgress() {
  const progressBarRef = useRef(null);

  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar) return;

    const ctx = gsap.context(() => {
      gsap.to(bar, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: document.documentElement,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.2,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "4px",
        zIndex: 9999,
        pointerEvents: "none",
        background: "rgba(99, 102, 241, 0.15)",
      }}
    >
      <div
        ref={progressBarRef}
        style={{
          width: "100%",
          height: "100%",
          background: "linear-gradient(90deg, #6366f1 0%, #ec4899 50%, #14b8a6 100%)",
          transformOrigin: "left center",
          transform: "scaleX(0)",
          boxShadow: "0 0 12px rgba(99, 102, 241, 0.8)",
          willChange: "transform",
        }}
      />
    </div>
  );
}
