"use client";

import { useEffect, useRef } from "react";

export default function Contact3DWave() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;
    let width = (canvas.width = canvas.parentElement.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight || 300);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    let step = 0;
    const rows = 18;
    const cols = 36;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      step += 0.025;

      const spacingX = width / cols;
      const spacingY = height / rows;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = c * spacingX + spacingX / 2;
          const baseY = r * spacingY + spacingY / 2;

          // 3D Wave math offset using Sine & Cosine functions
          const wave = Math.sin(step + c * 0.25 + r * 0.3) * 14 + Math.cos(step * 0.8 + r * 0.4) * 8;
          const y = baseY + wave;

          // Depth scaling factor
          const depthRatio = (r + 1) / rows;
          const particleSize = (1 + depthRatio * 2) * 0.9;
          const alpha = 0.12 + depthRatio * 0.45;

          ctx.beginPath();
          ctx.arc(x, y, particleSize, 0, Math.PI * 2);
          ctx.fillStyle = r % 2 === 0 ? `rgba(99, 102, 241, ${alpha})` : `rgba(236, 72, 153, ${alpha})`;
          ctx.fill();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        opacity: 0.65,
      }}
    />
  );
}
