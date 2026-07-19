"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import { FaBriefcase, FaGraduationCap, FaTrophy, FaCertificate, FaCheckCircle, FaUserShield } from "react-icons/fa";

export default function Experience() {
  const experiences = [
    {
      id: 1,
      year: "2024 – Present",
      title: "Freelance Web Developer",
      organization: "Self-Employed",
      icon: <FaBriefcase />,
      badgeColor: "#6366f1",
      description: "Delivering custom responsive websites and full-stack web solutions directly to private clients.",
      details: [
        "Architected bespoke web interfaces for diverse business clients",
        "Managed complete development lifecycles from requirement gathering to production launch",
        "Integrated payment gateways, database endpoints, and responsive CSS frameworks",
        "Maintained 100% project delivery rate and ongoing technical client support"
      ],
      type: "Freelance Work",
      duration: "1+ Years"
    },
    {
      id: 3,
      year: "2025 – 2026",
      title: "Full Stack Web Developer",
      organization: "MotionAge Pvt. Ltd.",
      icon: <FaBriefcase />,
      badgeColor: "#ec4899",
      description: "Full-time employer as Web Developer building production-grade web applications.",
      details: [
        "Developed scalable web applications utilizing React.js and Next.js framework",
        "Engineered secure backend API microservices with Node.js & Express.js",
        "Built modular, reusable component libraries to accelerate engineering workflows",
        "Optimized client-side rendering speeds, asset compression, and mobile responsiveness",
        "Handled live server deployments, domain management, and production debugging"
      ],
      type: "Full-Time Employee",
      duration: "June 20, 2025 – July 09, 2026",
      certificate: true
    },
    {
      id: 2,
      year: "2025",
      title: "Web Development Intern",
      organization: "Varda Creatives",
      icon: <FaBriefcase />,
      badgeColor: "#10b981",
      description: "Intensive 3-month engineering internship focused on Node.js and Next.js web applications.",
      details: [
        "Collaborated with senior software engineers on Node.js REST API modules",
        "Developed pixel-perfect responsive layouts in Next.js",
        "Participated in agile sprint code reviews and Git workflow practices",
        "Optimized frontend performance scores and asset bundling"
      ],
      type: "Agency Internship",
      duration: "3 Months",
      certificate: true
    },
    {
      id: 4,
      year: "2022 – Present",
      title: "Bachelor of IT Student",
      organization: "Himalayan Whitehouse International College",
      icon: <FaGraduationCap />,
      badgeColor: "#8b5cf6",
      description: "Pursuing Bachelor's Degree in Information Technology under Purbanchal University.",
      details: [
        "Core coursework in Data Structures, Web Technology, OOP Java, and Database Systems",
        "Active team member in technical hackathons and software designing initiatives",
        "Collaborative project lead for college software assignments"
      ],
      type: "Higher Education",
      duration: "Ongoing"
    },
    {
      id: 5,
      year: "Ongoing",
      title: "Event Lead & Web Coordinator",
      organization: "International Taekwondo Championships & Events",
      icon: <FaTrophy />,
      badgeColor: "#f59e0b",
      description: "Web developer and event coordinator for national and international sports events.",
      details: [
        "Designed and maintained official international taekwondo championship web portals",
        "Managed event logistics, volunteer teams, and stage communications",
        "Gold Medalist in sports competitions & MC for major inter-college ceremonies"
      ],
      type: "Leadership & Achievements",
      duration: "Multi-year"
    }
  ];

  return (
    <AnimatedSection type="experience" id="experience">
      <section className="experience-section-revamped">
        <div className="section-header">
          <span className="section-tag">CAREER PATH</span>
          <h2>Experience & Journey</h2>
          <p className="section-subtitle">
            A chronological timeline of my professional work, agency internships, education, and leadership roles.
          </p>
        </div>

        {/* 3D Glowing Timeline Track */}
        <div className="timeline-container-3d">
          <div className="timeline-line-glow"></div>

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              className={`timeline-card-wrapper ${index % 2 === 0 ? "left" : "right"}`}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40, rotateY: index % 2 === 0 ? -6 : 6 }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
            >
              <div className="timeline-node" style={{ background: exp.badgeColor }}>
                {exp.icon}
              </div>

              <div className="timeline-card-3d">
                <div className="timeline-top-meta">
                  <span className="timeline-year-tag" style={{ background: exp.badgeColor }}>
                    {exp.year}
                  </span>
                  <span className="timeline-duration-tag">
                    {exp.duration} • {exp.type}
                  </span>
                </div>

                <h3 className="timeline-role-title">{exp.title}</h3>
                <h4 className="timeline-org-name">{exp.organization}</h4>
                <p className="timeline-desc">{exp.description}</p>

                <ul className="timeline-bullets">
                  {exp.details.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>

                {exp.certificate && (
                  <div className="timeline-cert-badge">
                    <FaCertificate /> Formal Experience Certificate Verified
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Volunteer & Community Box */}
        <div className="volunteer-box-revamped">
          <FaUserShield className="v-icon" />
          <div className="v-content">
            <h3>Leadership & Community Involvement</h3>
            <p>
              I take pride in driving community software campaigns, volunteering as a developer for sports organizations, and holding executive leadership positions in student clubs.
            </p>
          </div>
        </div>
      </section>
    </AnimatedSection>
  );
}