"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import TiltCard from "./TiltCard";
import { FaGraduationCap, FaBriefcase, FaTrophy } from "react-icons/fa";

export default function About() {
  return (
    <AnimatedSection>
      <section id="about">
        <h2>About Me</h2>
        <div className="about-container">
          <div className="about-content">
            <div className="about-intro">
              <h3>IT Student & Web Developer</h3>
              <p>
                I am a <strong>Bachelor of Information Technology</strong> student and <strong>Web Developer</strong> with experience designing and developing responsive, user-centric web applications.
              </p>
              <p>
                I am passionate about creating scalable, high-performance digital experiences using modern web technologies, UI/UX design, 3D animations, interactive interfaces, responsive design, API integration, and collaborative software development practices.
              </p>
              <p>
                I am an organized, efficient, and hardworking individual, able to communicate effectively both in teams and individually, and always willing to discover and accept new ideas to put into practice.
              </p>
            </div>

            <div className="about-grid">
              <TiltCard>
                <div className="about-card">
                  <div className="about-icon">
                    <FaGraduationCap />
                  </div>
                  <h4>Education</h4>
                  <p>
                    Currently pursuing <strong>Bachelor of Information Technology</strong>
                    with focus on software development and web technologies.
                  </p>
                  <ul>
                    <li>Himalayan Whitehouse International College</li>
                    <li>Purbanchal University (2022-Ongoing)</li>
                    <li>Focus: Web Development & IT Fundamentals</li>
                  </ul>
                </div>
              </TiltCard>

              <TiltCard glowColor="rgba(236,72,153,0.5)">
                <div className="about-card">
                  <div className="about-icon">
                    <FaBriefcase />
                  </div>
                  <h4>Professional Experience</h4>
                  <p>
                    Over <strong>2+ years</strong> of hands-on professional experience across three roles:
                  </p>
                  <ul>
                    <li><strong>Internship</strong> — 3-month intensive internship at <strong>Varda Creatives</strong> (Node.js & Next.js)</li>
                    <li><strong>Freelancing</strong> — 1+ year building real websites and web apps for various clients independently</li>
                    <li><strong>Full-Time Employment</strong> — 1 year as a Web Developer at <strong>Motion Age</strong>, working on production-grade projects</li>
                  </ul>
                </div>
              </TiltCard>

              <TiltCard glowColor="rgba(20,184,166,0.5)">
                <div className="about-card">
                  <div className="about-icon">
                    <FaTrophy />
                  </div>
                  <h4>Skills & Abilities</h4>
                  <p>
                    Beyond technical skills, I possess:
                  </p>
                  <ul>
                    <li><strong>Team Leadership</strong> from different Project Leading and Hosting Events</li>
                    <li><strong>Communication Skills</strong> through public interaction</li>
                    <li><strong>Discipline</strong> from different Volunteering Activities and Sports Hosting</li>
                    <li><strong>Adaptability</strong> to new ideas and technologies</li>
                  </ul>
                </div>
              </TiltCard>
            </div>

            <div className="personal-quote">
              <blockquote>
                "I am organized, efficient and hard working, willing to discover and accept new ideas which can be put into practice effectively."
              </blockquote>
            </div>
          </div>

          <div className="about-stats">
            {[
              { number: "9+", label: "Projects" },
              { number: "2+", label: "Years Experience" },
              { number: "10+", label: "Skills" },
              { number: "2", label: "Languages" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="stat-item"
                initial={{ opacity: 0, y: 30, rotateX: -30 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ delay: i * 0.12, duration: 0.6, type: "spring" }}
                whileHover={{ scale: 1.1, rotateY: 8 }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <span className="stat-number">{stat.number}</span>
                <span className="stat-label">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}