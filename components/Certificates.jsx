"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";
import { FaCertificate, FaBuilding, FaCalendarAlt, FaExternalLinkAlt, FaFilePdf, FaCheckCircle, FaAward, FaSearchPlus, FaTimes } from "react-icons/fa";

export default function Certificates() {
  const [selectedMedia, setSelectedMedia] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedMedia(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const certificates = [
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
    },
    {
      id: 2,
      title: "Full Stack Developer (React.js & Node.js) Experience Certificate",
      issuer: "MotionAge Pvt. Ltd.",
      description: "Official certification of employment as Full Stack Web Developer. Certified for designing, developing, testing, and maintaining production-grade web applications, RESTful Node.js/Express APIs, database integration, and performance tuning.",
      skills: ["React.js", "Node.js", "Express.js", "RESTful APIs", "JavaScript", "HTML5 & CSS3", "Database Management"],
      image: "/MotionAge_Certificate.jpg",
      pdfUrl: "/motionage-experience-certificate.pdf",
      badge: "Verified Employment Certificate"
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
              <div 
                className="cert-image-frame"
                onClick={() => setSelectedMedia({ image: cert.image, title: cert.title })}
                style={{ cursor: "pointer" }}
                title="Click to view full image"
              >
                <Image
                  src={cert.image}
                  width={460}
                  height={620}
                  alt={cert.title}
                  className="cert-img-element"
                  style={{ objectFit: "contain", width: "100%", height: "auto" }}
                />
                <div className="cert-img-overlay">
                  <FaSearchPlus className="overlay-icon" />
                  <span>Click for Full Image</span>
                </div>
              </div>

              <div className="cert-details-content">
                <div className="cert-badge-pill">
                  <FaCertificate /> {cert.badge}
                </div>

                <h3>{cert.title}</h3>

                <div className="cert-meta-list">
                  {cert.issuer && (
                    <div className="cert-meta-item">
                      <FaBuilding /> <span><strong>Issuer:</strong> {cert.issuer}</span>
                    </div>
                  )}
                  {cert.date && (
                    <div className="cert-meta-item">
                      <FaCalendarAlt /> <span><strong>Date:</strong> {cert.date}</span>
                    </div>
                  )}
                  {cert.duration && (
                    <div className="cert-meta-item">
                      <span><strong>Tenure:</strong> {cert.duration}</span>
                    </div>
                  )}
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

                <div className="cert-actions-row">
                  <button
                    type="button"
                    onClick={() => setSelectedMedia({ image: cert.image, title: cert.title })}
                    className="btn-cert-primary"
                    style={{ border: "none", cursor: "pointer" }}
                  >
                    <FaSearchPlus /> View Full Image
                  </button>
                  {cert.pdfUrl && (
                    <a
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cert-outline"
                    >
                      <FaExternalLinkAlt /> View Official PDF
                    </a>
                  )}
                  {cert.pdfUrl && (
                    <a
                      href={cert.pdfUrl}
                      download
                      className="btn-cert-outline"
                    >
                      <FaFilePdf /> Download PDF
                    </a>
                  )}
                </div>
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

        {/* Full Image Modal Lightbox */}
        {selectedMedia && (
          <div 
            className="cert-lightbox-modal"
            onClick={() => setSelectedMedia(null)}
          >
            <div 
              className="lightbox-content-box"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="lightbox-header">
                <h4>{selectedMedia.title}</h4>
                <button 
                  className="lightbox-close-btn"
                  onClick={() => setSelectedMedia(null)}
                  aria-label="Close modal"
                >
                  <FaTimes />
                </button>
              </div>
              <div className="lightbox-image-wrapper">
                <img 
                  src={selectedMedia.image} 
                  alt={selectedMedia.title} 
                  className="lightbox-full-img"
                />
              </div>
            </div>
          </div>
        )}
      </section>
    </AnimatedSection>
  );
}