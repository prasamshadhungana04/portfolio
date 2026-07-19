"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaExternalLinkAlt, FaDesktop, FaMobile, FaLaptopCode, FaShoppingCart, FaRobot } from "react-icons/fa";
import AnimatedSection from "./AnimatedSection";

export default function Projects() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Sitaram Dairy E-Commerce Platform",
      description: "Developed a modern, user-friendly e-commerce web platform for SitaRam Dudh, highlighting product catalogs, brand identity, and customer engagement.",
      technologies: ["Next.js", "React", "CSS3", "JavaScript"],
      category: "ecommerce",
      liveLink: "https://sitaramdudh.com/",
      features: ["Responsive design across devices", "Modern UI/UX architecture", "Performance & SEO optimized", "Interactive product listings"],
      type: "E-Commerce Website"
    },
    {
      id: 2,
      title: "Arunodaya Distillery Client Website",
      description: "Engineered an official corporate website for Arunodaya Distillery focusing on high visual fidelity, product catalog presentation, and responsive customer interaction.",
      technologies: ["Next.js", "React", "Node.js", "JavaScript"],
      category: "website",
      liveLink: "https://arunodayadistillery.com/",
      features: ["Brand showcase & catalog", "Custom responsive layouts", "Real-world organization production", "Fast load speed & security"],
      type: "Client Website"
    },
    {
      id: 3,
      title: "MotionAge Corporate Agency Website",
      description: "Contributed to building the production corporate portal for MotionAge IT company, delivering responsive UI components and smooth client interaction pathways.",
      technologies: ["React", "Next.js", "CSS3", "JavaScript"],
      category: "website",
      liveLink: "https://motionage.com/",
      features: ["Enterprise modern agency UI", "Performance optimized routes", "Interactive client touchpoints", "Production deployment"],
      type: "Corporate Website"
    },
    {
      id: 4,
      title: "IOFTC Nepal International Championship",
      description: "Helped develop the international event platform for IOFTC Nepal, enabling global audience access, championship details, and real-time updates.",
      technologies: ["Next.js", "React", "Node.js", "JavaScript"],
      category: "website",
      liveLink: "https://ioftcnepal.org",
      features: ["International event hub", "High-traffic optimization", "Mobile-first responsive UX", "Official organizational platform"],
      type: "Event Platform"
    },
    {
      id: 9,
      title: "Everest Taekwondo School Management System",
      description: "Built a robust end-to-end administration platform managing student enrollments, training schedules, attendance tracking, billing, and role-based access control.",
      technologies: ["React", "FastAPI", "PostgreSQL", "JavaScript"],
      category: "software",
      features: ["Attendance & performance tracking", "Role-based security access", "Automated billing & reports", "Custom dashboards"],
      type: "Software System"
    },
    {
      id: 7,
      title: "AI Book Recommendation System",
      description: "Created an intelligent recommendation engine that analyzes user reading history and genre preferences to deliver tailored book suggestions using machine learning.",
      technologies: ["Python", "TensorFlow", "JavaScript", "MySQL"],
      category: "software",
      features: ["Machine learning recommendations", "User preference analytics", "Personalized book suggestions", "Interactive dashboard"],
      type: "AI & ML Software"
    },
    {
      id: 5,
      title: "School Management System",
      description: "Comprehensive desktop software application built in Java for managing school operations, student records, grades, and administrative workflows.",
      technologies: ["Java", "Swing GUI", "MySQL Database"],
      category: "software",
      features: ["Student & staff management", "Automated grade calculation", "Secure MySQL data store", "Intuitive desktop interface"],
      type: "Desktop App"
    },
    {
      id: 8,
      title: "Bag Store Inventory & Payment System",
      description: "Full-stack e-commerce web application featuring inventory management, shopping cart, customer checkout, and online payment gateway integration.",
      technologies: ["PHP", "JavaScript", "HTML5/CSS3", "MySQL"],
      category: "ecommerce",
      features: ["Cart & order tracking", "Online payment integration", "Inventory control backend", "Admin panel"],
      type: "Web Application"
    },
    {
      id: 6,
      title: "Tic-Tac-Toe Interactive Game Engine",
      description: "An interactive logic game developed to showcase algorithmic decision-making, score tracking, and clean user interaction controls.",
      technologies: ["C++", "C Programming", "Game Logic"],
      category: "software",
      features: ["Interactive 2-player mode", "Win/draw logic validation", "Score tracking engine", "Lightweight executable"],
      type: "Game Software"
    }
  ];

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <AnimatedSection type="projects" id="projects">
      <section className="projects-section-revamped">
        <div className="section-header">
          <span className="section-tag">PORTFOLIO</span>
          <h2>Featured Projects</h2>
          <p className="section-subtitle">
            A selection of real-world client websites, production web applications, and software systems.
          </p>

          {/* Category Filter Tabs */}
          <div className="projects-filter-bar">
            <button
              className={`project-filter-btn ${filter === "all" ? "active" : ""}`}
              onClick={() => setFilter("all")}
            >
              All Projects ({projects.length})
            </button>
            <button
              className={`project-filter-btn ${filter === "website" ? "active" : ""}`}
              onClick={() => setFilter("website")}
            >
              Client Websites
            </button>
            <button
              className={`project-filter-btn ${filter === "ecommerce" ? "active" : ""}`}
              onClick={() => setFilter("ecommerce")}
            >
              E-Commerce
            </button>
            <button
              className={`project-filter-btn ${filter === "software" ? "active" : ""}`}
              onClick={() => setFilter("software")}
            >
              Software & AI
            </button>
          </div>
        </div>

        {/* 3D Multi-layered Project Grid */}
        <div className="projects-grid-revamped">
          <AnimatePresence mode="wait">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                className="project-card-3d"
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -8, transition: { duration: 0.25 } }}
              >
                <div className="project-card-inner">
                  {/* Top Type Ribbon */}
                  <div className="project-top-row">
                    <span className="project-badge">
                      {project.category === "ecommerce" && <FaShoppingCart />}
                      {project.category === "software" && <FaRobot />}
                      {project.category === "website" && <FaDesktop />}
                      {project.type}
                    </span>

                    {project.liveLink && (
                      <span className="live-status-dot" title="Live Website Available"></span>
                    )}
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-features-list">
                    <h4>Key Features:</h4>
                    <ul>
                      {project.features.map((feat, fIdx) => (
                        <li key={fIdx}>{feat}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-tech-tags">
                    {project.technologies.map((tech, tIdx) => (
                      <span key={tIdx} className="project-tech-tag">{tech}</span>
                    ))}
                  </div>

                  <div className="project-card-footer">
                    {project.liveLink ? (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-project-live"
                      >
                        <FaExternalLinkAlt /> Visit Live Site
                      </a>
                    ) : (
                      <span className="btn-project-disabled">System Architecture</span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Hardware / IoT Note */}
        <div className="project-extra-banner">
          <FaLaptopCode className="banner-icon" />
          <div>
            <h4>Integrated Systems Experience</h4>
            <p>
              In addition to web applications, I have developed a <strong>Gas Detection and Alarming System</strong>, demonstrating my experience with hardware-software sensor integration and embedded logic.
            </p>
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}