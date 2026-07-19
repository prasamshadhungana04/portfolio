"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import TiltCard from "./TiltCard";
import { FaGraduationCap, FaBriefcase, FaTrophy, FaUserCheck, FaCheck } from "react-icons/fa";

export default function About() {
  const stats = [
    { number: "2+", label: "Years Experience", color: "var(--primary)" },
    { number: "9+", label: "Live & Software Projects", color: "var(--secondary)" },
    { number: "3", label: "Professional Roles", color: "#10b981" },
    { number: "100%", label: "Dedication & Adaptability", color: "#f59e0b" },
  ];

  return (
    <AnimatedSection type="about" id="about">
      <section className="about-section-revamped">
        <div className="section-header">
          <span className="section-tag">WHO I AM</span>
          <h2>About Me</h2>
          <p className="section-subtitle">
            Passionate IT student and developer dedicated to crafting modern, scalable, and intuitive web solutions.
          </p>
        </div>

        {/* Bio Highlights Grid */}
        <div className="about-hero-grid">
          <div className="about-bio-card">
            <h3>Building digital experiences with purpose</h3>
            <p>
              I am a <strong>Bachelor of Information Technology (BIT)</strong> student and <strong>Web Developer</strong> with over 2 years of professional experience across full-time employment, agency internships, and client freelance work.
            </p>
            <p>
              My expertise spans modern web engineering—from frontend UI/UX development using <strong>React and Next.js</strong> to robust backend services with <strong>Node.js & Express</strong>, database integrations, and responsive cross-browser application architectures.
            </p>
            
            <div className="about-highlights-list">
              <div className="highlight-pill"><FaCheck /> Responsive Web Layouts</div>
              <div className="highlight-pill"><FaCheck /> RESTful API Engineering</div>
              <div className="highlight-pill"><FaCheck /> Clean & Maintainable Code</div>
              <div className="highlight-pill"><FaCheck /> Team Leadership & Communication</div>
            </div>
          </div>

          {/* 3D Interactive Stat Cards Grid */}
          <div className="about-stats-matrix">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="stat-card-3d"
                initial={{ opacity: 0, y: 30, rotateX: -15 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, rotateY: 8, translateY: -5 }}
              >
                <div className="stat-card-inner">
                  <span className="stat-value" style={{ color: stat.color }}>{stat.number}</span>
                  <span className="stat-name">{stat.label}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 3 Pillars: Education, Experience, Soft Skills */}
        <div className="about-pillars-grid">
          <TiltCard glowColor="rgba(99, 102, 241, 0.4)">
            <div className="pillar-card">
              <div className="pillar-icon-box">
                <FaGraduationCap />
              </div>
              <h4>Education & Training</h4>
              <p className="pillar-subtitle">Academic Foundation</p>
              <ul>
                <li><strong>Bachelor of IT (BIT)</strong> — Himalayan Whitehouse International College (Purbanchal University, 2022–Ongoing)</li>
                <li>Specialization in Web Engineering, Software System Architecture, and Database Management Systems.</li>
              </ul>
            </div>
          </TiltCard>

          <TiltCard glowColor="rgba(236, 72, 153, 0.4)">
            <div className="pillar-card">
              <div className="pillar-icon-box secondary">
                <FaBriefcase />
              </div>
              <h4>Professional Roles</h4>
              <p className="pillar-subtitle">Industry Experience</p>
              <ul>
                <li><strong>Web Developer</strong> at MotionAge Pvt. Ltd. (1 Year full-time)</li>
                <li><strong>Full Stack Developer Intern</strong> at Varda Creatives (3 Months Node.js & Next.js)</li>
                <li><strong>Freelance Web Developer</strong> (1+ Year client implementations)</li>
              </ul>
            </div>
          </TiltCard>

          <TiltCard glowColor="rgba(16, 185, 129, 0.4)">
            <div className="pillar-card">
              <div className="pillar-icon-box accent">
                <FaTrophy />
              </div>
              <h4>Leadership & Strengths</h4>
              <p className="pillar-subtitle">Personal Excellence</p>
              <ul>
                <li><strong>Team Leadership & Coordination</strong> in college events & sports hosting</li>
                <li><strong>Public Speaking & MC Skills</strong> (Bronze Medalist in Inter-College Poem Competitions)</li>
                <li><strong>Volunteering & Discipline</strong> in sports & community campaigns</li>
              </ul>
            </div>
          </TiltCard>
        </div>
      </section>
    </AnimatedSection>
  );
}