"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { FaCode, FaDatabase, FaTools, FaUsers, FaCheckCircle, FaLaptopCode } from "react-icons/fa";

export default function Skills() {
  const [activeTab, setActiveTab] = useState("all");

  const skillCategories = [
    {
      id: "web",
      icon: <FaCode />,
      title: "Web Development",
      skills: [
        { name: "HTML5 & CSS3", level: 90, desc: "Semantic Markup, Modern Flexbox/Grid, Responsive Layouts" },
        { name: "JavaScript (ES6+)", level: 85, desc: "Async/Await, DOM, Functional Programming" },
        { name: "React.js", level: 82, desc: "Hooks, State Management, Component Architecture" },
        { name: "Next.js", level: 80, desc: "App Router, SSR, SSG, API Routes" },
        { name: "Node.js & Express", level: 75, desc: "RESTful APIs, Middleware, Backend Logic" },
      ]
    },
    {
      id: "programming",
      icon: <FaDatabase />,
      title: "Programming Languages",
      skills: [
        { name: "Java", level: 80, desc: "OOP Principles, Swing GUI, Core Java Fundamentals" },
        { name: "Python", level: 75, desc: "FastAPI, Automation, Scripting & Data Handling" },
        { name: "JavaScript", level: 85, desc: "Full Stack Development & Logic Implementation" },
        { name: "C / C++", level: 70, desc: "Data Structures, Logic & Algorithmic Problem Solving" },
      ]
    },
    {
      id: "tools",
      icon: <FaTools />,
      title: "Tools & Platforms",
      skills: [
        { name: "Git & GitHub", level: 85, desc: "Version Control, Branching, Pull Requests" },
        { name: "VS Code & DevTools", level: 92, desc: "Advanced Debugging, Extensions & Profiling" },
        { name: "Postman & REST Client", level: 80, desc: "API Endpoint Testing & Validation" },
        { name: "Web Design & UI/UX", level: 78, desc: "Wireframing, Visual Aesthetics & Micro-interactions" },
      ]
    },
    {
      id: "soft",
      icon: <FaUsers />,
      title: "Soft Skills & Leadership",
      skills: [
        { name: "Team Leadership", level: 90, desc: "Project Coordination & Group Event Hosting" },
        { name: "Public Communication", level: 88, desc: "Effective Presentation & MC Event Coordination" },
        { name: "Problem Solving", level: 85, desc: "Analytical Approach & Creative Debugging" },
        { name: "Adaptability & Discipline", level: 92, desc: "Rapid Learning Curve & Task Reliability" },
      ]
    }
  ];

  const filteredCategories = activeTab === "all" 
    ? skillCategories 
    : skillCategories.filter(cat => cat.id === activeTab);

  return (
    <AnimatedSection type="skills" id="skills">
      <section className="skills-section-revamped">
        <div className="section-header">
          <span className="section-tag">MY CAPABILITIES</span>
          <h2>Technical Skills & Expertise</h2>
          <p className="section-subtitle">
            A breakdown of my technical stack, programming proficiencies, and interpersonal capabilities.
          </p>

          {/* Interactive Skill Category Filter */}
          <div className="skills-filter-tabs">
            <button 
              className={`filter-tab ${activeTab === "all" ? "active" : ""}`}
              onClick={() => setActiveTab("all")}
            >
              All Capabilities
            </button>
            <button 
              className={`filter-tab ${activeTab === "web" ? "active" : ""}`}
              onClick={() => setActiveTab("web")}
            >
              Web Engineering
            </button>
            <button 
              className={`filter-tab ${activeTab === "programming" ? "active" : ""}`}
              onClick={() => setActiveTab("programming")}
            >
              Languages
            </button>
            <button 
              className={`filter-tab ${activeTab === "tools" ? "active" : ""}`}
              onClick={() => setActiveTab("tools")}
            >
              Tools & Platforms
            </button>
            <button 
              className={`filter-tab ${activeTab === "soft" ? "active" : ""}`}
              onClick={() => setActiveTab("soft")}
            >
              Soft Skills
            </button>
          </div>
        </div>

        {/* 3D Skill Cards Matrix */}
        <div className="skills-matrix-grid">
          <AnimatePresence mode="wait">
            {filteredCategories.map((category) => (
              <motion.div
                key={category.id}
                className="skill-category-3d-card"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                <div className="category-header-row">
                  <div className="category-icon-badge">{category.icon}</div>
                  <h3>{category.title}</h3>
                </div>

                <div className="skill-bars-stack">
                  {category.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="skill-meter-item">
                      <div className="skill-meter-header">
                        <span className="skill-meter-name">{skill.name}</span>
                        <span className="skill-meter-percent">{skill.level}%</span>
                      </div>

                      <div className="skill-track-bg">
                        <motion.div
                          className="skill-track-fill"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: sIdx * 0.1, ease: "easeOut" }}
                        />
                      </div>
                      <p className="skill-meter-desc">{skill.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Training & Personal Interests Badges */}
        <div className="skills-extra-box">
          <div className="extra-column">
            <h4><FaCheckCircle className="icon-green" /> Formal Training Courses</h4>
            <div className="badge-wrap">
              <span className="skill-pill-tag">Web Designing & Development</span>
              <span className="skill-pill-tag">Python Programming</span>
              <span className="skill-pill-tag">Java Programming</span>
              <span className="skill-pill-tag">Professional Blogging</span>
            </div>
          </div>

          <div className="extra-column">
            <h4><FaLaptopCode className="icon-purple" /> Personal Interests & Hobbies</h4>
            <div className="badge-wrap">
              <span className="skill-pill-tag interest">Public Speaking & Hosting (MC)</span>
              <span className="skill-pill-tag interest">Poetry Writing</span>
              <span className="skill-pill-tag interest">Sports (Futsal & Cricket)</span>
              <span className="skill-pill-tag interest">Event Volunteering</span>
            </div>
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}