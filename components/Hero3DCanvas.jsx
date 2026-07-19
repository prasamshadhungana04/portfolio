"use client";

import { useEffect, useRef } from "react";

export default function Hero3DCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = canvas.parentElement.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.parentElement.offsetHeight || 500);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.offsetWidth;
      height = canvas.height = canvas.parentElement.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    // Mouse interactive target
    let mouse = { x: width / 2, y: height / 2, active: false };
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };
    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    // Create 3D Nodes array
    const nodeCount = Math.min(Math.floor(width / 22), 45);
    const nodes = [];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 400 - 200, // 3D Depth z axis
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        vz: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2.5 + 1.5,
      });
    }

    const focalLength = 300;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle ambient glow near mouse
      if (mouse.active) {
        const glowGradient = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          10,
          mouse.x,
          mouse.y,
          180
        );
        glowGradient.addColorStop(0, "rgba(99, 102, 241, 0.15)");
        glowGradient.addColorStop(1, "rgba(99, 102, 241, 0)");
        ctx.fillStyle = glowGradient;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 180, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update & Render nodes in 3D projection
      nodes.forEach((node, i) => {
        // Velocity update
        node.x += node.vx;
        node.y += node.vy;
        node.z += node.vz;

        // Bounce back inside 3D volume
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
        if (node.z < -200 || node.z > 200) node.vz *= -1;

        // Mouse attraction when near
        if (mouse.active) {
          const dx = mouse.x - node.x;
          const dy = mouse.y - node.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160) {
            node.x += dx * 0.01;
            node.y += dy * 0.01;
          }
        }

        // 3D Perspective Projection calculation
        const scale = focalLength / (focalLength + node.z);
        const projX = (node.x - width / 2) * scale + width / 2;
        const projY = (node.y - height / 2) * scale + height / 2;
        const projRadius = node.radius * scale;

        // Draw connections to nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const otherScale = focalLength / (focalLength + other.z);
          const otherProjX = (other.x - width / 2) * otherScale + width / 2;
          const otherProjY = (other.y - height / 2) * otherScale + height / 2;

          const dx = projX - otherProjX;
          const dy = projY - otherProjY;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 130) {
            const alpha = (1 - distance / 130) * 0.25 * scale;
            ctx.beginPath();
            ctx.moveTo(projX, projY);
            ctx.lineTo(otherProjX, otherProjY);
            ctx.strokeStyle = `rgba(129, 140, 248, ${alpha})`;
            ctx.lineWidth = 1 * scale;
            ctx.stroke();
          }
        }

        // Draw node point
        const nodeAlpha = Math.max(0.2, scale * 0.8);
        ctx.beginPath();
        ctx.arc(projX, projY, Math.max(0.5, projRadius), 0, Math.PI * 2);
        ctx.fillStyle = i % 3 === 0 ? `rgba(236, 72, 153, ${nodeAlpha})` : `rgba(99, 102, 241, ${nodeAlpha})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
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
        pointerEvents: "auto",
        zIndex: 0,
      }}
    />
  );
}
