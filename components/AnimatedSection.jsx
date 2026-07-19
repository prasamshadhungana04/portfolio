"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * AnimatedSection: Provides distinct, section-specific animations without repetitive curtain sweeps.
 * Supported animation types: 'hero', 'about', 'skills', 'projects', 'experience', 'certificates', 'contact'
 */
export default function AnimatedSection({ children, className = "", id = "", type = "fadeUp" }) {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const contentEl = contentRef.current;
    if (!sectionEl || !contentEl) return;

    const ctx = gsap.context(() => {
      // Base trigger config
      const stConfig = {
        trigger: sectionEl,
        start: "top 85%",
        toggleActions: "play none none reverse",
      };

      if (type === "hero") {
        gsap.fromTo(
          contentEl,
          { opacity: 0, y: 40, scale: 0.98 },
          { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: "power3.out" }
        );
      } else if (type === "about") {
        const tl = gsap.timeline({ scrollTrigger: stConfig });
        tl.fromTo(
          contentEl,
          { opacity: 0, x: -50, rotateY: -6 },
          { opacity: 1, x: 0, rotateY: 0, duration: 0.9, ease: "power2.out" }
        );
      } else if (type === "skills") {
        const tl = gsap.timeline({ scrollTrigger: stConfig });
        tl.fromTo(
          contentEl,
          { opacity: 0, scale: 0.94, y: 30 },
          { opacity: 1, scale: 1, y: 0, duration: 0.85, ease: "back.out(1.2)" }
        );
      } else if (type === "projects") {
        const tl = gsap.timeline({ scrollTrigger: stConfig });
        tl.fromTo(
          contentEl,
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
        );
      } else if (type === "experience") {
        const tl = gsap.timeline({ scrollTrigger: stConfig });
        tl.fromTo(
          contentEl,
          { opacity: 0, x: 50, rotateX: 5 },
          { opacity: 1, x: 0, rotateX: 0, duration: 0.9, ease: "power3.out" }
        );
      } else if (type === "certificates") {
        const tl = gsap.timeline({ scrollTrigger: stConfig });
        tl.fromTo(
          contentEl,
          { opacity: 0, y: 40, rotateX: -8 },
          { opacity: 1, y: 0, rotateX: 0, duration: 0.95, ease: "power2.out" }
        );
      } else if (type === "contact") {
        const tl = gsap.timeline({ scrollTrigger: stConfig });
        tl.fromTo(
          contentEl,
          { opacity: 0, y: 35, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: "power3.out" }
        );
      } else {
        const tl = gsap.timeline({ scrollTrigger: stConfig });
        tl.fromTo(
          contentEl,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }
        );
      }
    }, sectionEl);

    return () => ctx.revert();
  }, [type]);

  return (
    <div
      ref={sectionRef}
      id={id}
      className={`animated-section-wrapper ${className}`}
      style={{ position: "relative" }}
    >
      <div ref={contentRef} style={{ opacity: 0, willChange: "transform, opacity" }}>
        {children}
      </div>
    </div>
  );
}

