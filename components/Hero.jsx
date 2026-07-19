"use client";

import { motion } from "framer-motion";
import Hero3DCanvas from "./Hero3DCanvas";
import AnimatedSection from "./AnimatedSection";
import { FaArrowRight, FaDownload, FaCode, FaLaptopCode, FaCheckCircle } from "react-icons/fa";

export default function Hero() {
  return (
    <AnimatedSection type="hero">
      <section id="hero" className="hero-section-new">
        {/* Interactive 3D Node Net Canvas Background */}
        <Hero3DCanvas />

        <div className="hero-wrapper">
          {/* Left Text Content */}
          <motion.div
            className="hero-main-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="hero-status-pill">
              <span className="status-pulse"></span>
              <span className="status-text">Available for Web Dev & Freelance Opportunities</span>
            </div>

            <h1 className="hero-title">
              Hi, I'm <span className="hero-name-gradient">Prasamsha Dhungana</span> 👋
            </h1>

            <h2 className="hero-role">
              Full Stack Web Developer & IT Student
            </h2>

            <p className="hero-bio">
              Crafting high-performance, modern web applications with <strong>React, Next.js & Node.js</strong>. 
              Proven track record across full-time employment at <strong>MotionAge</strong>, intensive internship at <strong>Varda Creatives</strong>, and production client projects.
            </p>

            {/* Quick Metrics */}
            <div className="hero-stats-row">
              <div className="hero-stat-card">
                <span className="hero-stat-number">2+ Yrs</span>
                <span className="hero-stat-label">Web Dev Experience</span>
              </div>
              <div className="hero-stat-card">
                <span className="hero-stat-number">9+</span>
                <span className="hero-stat-label">Projects Built</span>
              </div>
              <div className="hero-stat-card">
                <span className="hero-stat-number">100%</span>
                <span className="hero-stat-label">Client Satisfaction</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="hero-cta-group">
              <a href="#projects" className="btn-hero-primary">
                View My Work <FaArrowRight />
              </a>
              <a href="#contact" className="btn-hero-secondary">
                Get In Touch
              </a>
              <a href="/prasamsha.pdf" target="_blank" download className="btn-hero-outline">
                <FaDownload /> Download CV
              </a>
            </div>
          </motion.div>

          {/* Right 3D Profile Showcase */}
          <motion.div
            className="hero-profile-container"
            initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: "easeOut" }}
          >
            <div className="profile-3d-frame">
              {/* Outer 3D glowing ring */}
              <div className="ring-glow-outer"></div>

              {/* Profile Image with 3D shadow */}
              <div className="profile-img-holder">
                <img src="/Profile.jpeg" alt="Prasamsha Dhungana" className="profile-photo" />
              </div>

              {/* Floating tech badge 1 */}
              <div className="floating-badge badge-top-right">
                <FaCode className="badge-icon" />
                <span>Next.js & React</span>
              </div>

              {/* Floating tech badge 2 */}
              <div className="floating-badge badge-bottom-left">
                <FaLaptopCode className="badge-icon" />
                <span>Node.js Backend</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </AnimatedSection>
  );
}