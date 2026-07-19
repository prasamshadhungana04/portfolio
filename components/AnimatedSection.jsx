"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function AnimatedSection({ children, className = "", id = "" }) {
  const sectionRef = useRef(null);
  const curtainLeftRef = useRef(null);
  const curtainRightRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const ctx = gsap.context(() => {
      // Create master section timeline with ScrollTrigger
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 88%",
          toggleActions: "play none none reverse",
        },
      });

      // 1. Sleek GSAP Curtain Wipe Effect (Inspired by webxnepal.com high-tech transition)
      if (curtainLeftRef.current && curtainRightRef.current) {
        tl.to(
          curtainLeftRef.current,
          {
            scaleX: 0,
            duration: 0.65,
            ease: "power4.inOut",
          },
          0
        ).to(
          curtainRightRef.current,
          {
            scaleX: 0,
            duration: 0.65,
            ease: "power4.inOut",
          },
          0.08
        );
      }

      // 2. Smooth Section Content Entrance (Upward Slide + Fade + Subtle Scale & Blur reveal)
      if (contentRef.current) {
        tl.fromTo(
          contentRef.current,
          {
            opacity: 0,
            y: 50,
            scale: 0.97,
            filter: "blur(6px)",
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.95,
            ease: "power3.out",
          },
          "-=0.45"
        );

        // 3. Stagger reveal section titles, subtitles, and cards
        const headerEl = contentRef.current.querySelector(".section-header, h2");
        if (headerEl) {
          tl.fromTo(
            headerEl,
            { opacity: 0, y: 25 },
            { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" },
            "-=0.7"
          );
        }

        const cards = contentRef.current.querySelectorAll(
          ".card, .about-card, .skill-category, .project-card, .certificate-card, .timeline-item, .training-item, .contact-container > *"
        );

        if (cards.length > 0) {
          tl.fromTo(
            cards,
            { opacity: 0, y: 35, scale: 0.96 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.75,
              stagger: 0.08,
              ease: "power3.out",
            },
            "-=0.5"
          );
        }
      }
    }, sectionEl);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sectionRef}
      id={id}
      className={`animated-section-wrapper ${className}`}
      style={{ position: "relative", overflow: "hidden" }}
    >
      {/* GSAP Modern Gradient Curtains */}
      <div
        ref={curtainLeftRef}
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)",
          transformOrigin: "left center",
          zIndex: 10,
          pointerEvents: "none",
        }}
      />
      <div
        ref={curtainRightRef}
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%)",
          transformOrigin: "right center",
          zIndex: 9,
          pointerEvents: "none",
        }}
      />

      <div ref={contentRef} style={{ opacity: 0, willChange: "transform, opacity, filter" }}>
        {children}
      </div>
    </div>
  );
}
