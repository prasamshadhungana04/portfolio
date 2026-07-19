"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const EASING = [0.16, 1, 0.3, 1]; // expo-out — fast-in, float-to-rest

export default function AnimatedSection({ children, className = "" }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px 0px" });

  return (
    <div ref={ref} className={`animated-section-wrapper ${className}`} style={{ position: "relative", overflow: "hidden" }}>
      {/* Left curtain */}
      <motion.div
        initial={{ scaleX: 1 }}
        animate={isInView ? { scaleX: 0 } : { scaleX: 1 }}
        transition={{ duration: 0.55, ease: EASING, delay: 0 }}
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)",
          transformOrigin: "left center",
          zIndex: 10,
          pointerEvents: "none",
        }}
      />
      {/* Right curtain */}
      <motion.div
        initial={{ scaleX: 1 }}
        animate={isInView ? { scaleX: 0 } : { scaleX: 1 }}
        transition={{ duration: 0.55, ease: EASING, delay: 0.08 }}
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%)",
          transformOrigin: "right center",
          zIndex: 9,
          pointerEvents: "none",
        }}
      />

      {/* Content slides up beneath curtains */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
        transition={{ duration: 0.6, ease: EASING, delay: 0.25 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
