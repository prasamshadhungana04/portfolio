"use client";

import Image from "next/image";
import AnimatedSection from "./AnimatedSection";
import { FaCertificate, FaBuilding, FaCalendarAlt, FaExternalLinkAlt, FaFilePdf, FaCheckCircle, FaAward } from "react-icons/fa";

export default function Certificates() {
  const certificates = [
    {
      id: 2,
      title: "Full Stack Developer (React.js & Node.js) Experience Certificate",
      issuer: "MotionAge Pvt. Ltd.",
      date: "August 27, 2026",
      duration: "June 20, 2025 – August 25, 2026",
      description: "Official certification of employment as Full Stack Web Developer. Certified for designing, developing, testing, and maintaining production-grade web applications, RESTful Node.js/Express APIs, database integration, and performance tuning.",
      skills: ["React.js", "Node.js", "Express.js", "RESTful APIs", "JavaScript", "HTML5 & CSS3", "Database Management"],
      image: "/MotionAge_Certificate.png",
      pdfUrl: "/motionage-experience-certificate.pdf",
      badge: "Verified Employment Certificate"
    },
    {
      id: 1,
      title: "Node.js & Next.js Internship Certificate",
      issuer: "Varda Creatives",
      date: "April 16, 2025",
      duration: "3 Months Intensive",
      description: "Certified completion of 3-month intensive web engineering internship. Demonstrated high proficiency in Next.js frontend architecture, Node.js backend integration, responsive UI layouts, and asset performance optimization.",
      skills: ["Node.js", "Next.js", "Web Development", "UI/UX Layouts", "Performance Tuning"],
      image: "/Prasamsha.png",
      badge: "Verified Internship Certificate"
    }
  ];

  const trainings = [
    { name: "Web Designing & Development Training", level: "Completed" },
    { name: "Python Programming Course", level: "Completed" },
    { name: "Java Systems & OOP Programming", level: "Completed" },
    { name: "Professional Blogging & Content Strategy", level: "Completed" }
  ];

  return (
    <AnimatedSection type="certificates" id="certificates">
      <section className="certificates-section-revamped">
        <div className="section-header">
          <span className="section-tag">CREDENTIALS</span>
          <h2>Certifications & Formal Verification</h2>
          <p className="section-subtitle">
            Authenticated certificates confirming my professional work experience, agency internships, and technical training.
          </p>
        </div>

        {/* Certificates 3D Showcase */}
        <div className="certificates-grid-3d">
          {certificates.map((cert) => (
            <div key={cert.id} className="certificate-card-3d">
              <div className="cert-image-frame">
                <Image
                  src={cert.image}
                  width={460}
                  height={620}
                  alt={cert.title}
                  className="cert-img-element"
                  style={{ objectFit: "contain", width: "100%", height: "auto" }}
                />
                <div className="cert-img-overlay">
                  <FaAward className="overlay-icon" />
                  <span>Verified Credential</span>
                </div>
              </div>

              <div className="cert-details-content">
                <div className="cert-badge-pill">
                  <FaCertificate /> {cert.badge}
                </div>

                <h3>{cert.title}</h3>

                <div className="cert-meta-list">
                  <div className="cert-meta-item">
                    <FaBuilding /> <span><strong>Issuer:</strong> {cert.issuer}</span>
                  </div>
                  <div className="cert-meta-item">
                    <FaCalendarAlt /> <span><strong>Date:</strong> {cert.date}</span>
                  </div>
                  <div className="cert-meta-item">
                    <span><strong>Tenure:</strong> {cert.duration}</span>
                  </div>
                </div>

                <p className="cert-summary">{cert.description}</p>

                <div className="cert-skills-wrap">
                  <h4>Skills Verified:</h4>
                  <div className="cert-tags-row">
                    {cert.skills.map((s, i) => (
                      <span key={i} className="cert-skill-tag">{s}</span>
                    ))}
                  </div>
                </div>

                {cert.pdfUrl && (
                  <div className="cert-actions-row">
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cert-primary"
                    >
                      <FaExternalLinkAlt /> View Official PDF
                    </a>
                    <a
                      href={cert.pdfUrl}
                      download
                      className="btn-cert-outline"
                    >
                      <FaFilePdf /> Download PDF
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Technical Trainings */}
        <div className="trainings-banner">
          <h3><FaCheckCircle className="icon-green" /> Additional Technical Training & Diplomas</h3>
          <div className="trainings-pills-grid">
            {trainings.map((t, idx) => (
              <div key={idx} className="training-card-item">
                <span className="training-check">✓</span>
                <span className="training-name">{t.name}</span>
                <span className="training-status">{t.level}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Speech / Poem Award Note */}
        <div className="cert-honors-note">
          <p>
            <strong>Honors & Extracurriculars:</strong> Bronze Medalist in Inter-College Poem Competitions, Certificate of Participation in national speech contests, and frequent Master of Ceremonies (MC) for university events.
          </p>
        </div>
      </section>
    </AnimatedSection>
  );
}