import Image from "next/image";
import AnimatedSection from "./AnimatedSection";
import { FaCertificate, FaCalendarAlt, FaBuilding, FaFilePdf, FaExternalLinkAlt } from "react-icons/fa";

export default function Certificates() {
  const certificates = [
    {
      id: 1,
      title: "Node.js & Next.js Internship Certificate",
      issuer: "Varda Creatives",
      date: "April 16, 2025",
      duration: "3 Months",
      description: "Successfully completed a three-month intensive internship focusing on responsive web layout design, full-stack workflow, and performance optimization using Node.js and Next.js.",
      skills: ["Node.js", "Next.js", "Web Development", "Performance Optimization"],
      image: "/Prasamsha.png",
      badge: "Certificate of Internship"
    },
    {
      id: 2,
      title: "Full Stack Developer (React.js & Node.js) Experience Certificate",
      issuer: "MotionAge Pvt. Ltd.",
      date: "August 27, 2026",
      duration: "June 20, 2025 – August 25, 2026",
      description: "Certified employment as a Full Stack Developer (React.js & Node.js). Key responsibilities included designing, developing, testing, and maintaining scalable web applications, building secure Node.js & Express.js backend services, RESTful APIs, frontend engineering, and database integration.",
      skills: ["React.js", "Node.js", "Express.js", "RESTful APIs", "JavaScript", "HTML5 & CSS3", "Database Technologies"],
      image: "/MotionAge_Certificate.png",
      pdfUrl: "/motionage-experience-certificate.pdf",
      badge: "Experience Certificate"
    }
  ];

  // Additional training/certificates from CV
  const trainings = [
    "Web Designing & Developing Training",
    "Python Programming",
    "Java Programming",
    "Blogging"
  ];

  return (
    <AnimatedSection id="certificates">
      <section>
        <div className="section-header">
          <h2>Certifications & Experience Certificates</h2>
          <p className="section-subtitle">Formal recognition of my professional experience, skills, and technical training</p>
        </div>

        <div className="certificates-container">
          {certificates.map((cert) => (
            <div key={cert.id} className="certificate-card">
              <div className="certificate-image">
                <Image
                  src={cert.image}
                  width={420}
                  height={580}
                  alt={cert.title}
                  className="certificate-img"
                  style={{ objectFit: "contain", height: "auto", width: "100%", maxHeight: "500px" }}
                />
              </div>
              
              <div className="certificate-details">
                <div className="certificate-badge">
                  <FaCertificate />
                  <span>{cert.badge}</span>
                </div>
                
                <h3>{cert.title}</h3>
                
                <div className="certificate-info">
                  <div className="info-item">
                    <FaBuilding />
                    <span><strong>Issued by:</strong> {cert.issuer}</span>
                  </div>
                  <div className="info-item">
                    <FaCalendarAlt />
                    <span><strong>Date:</strong> {cert.date}</span>
                  </div>
                  <div className="info-item">
                    <span><strong>Tenure / Duration:</strong> {cert.duration}</span>
                  </div>
                </div>
                
                <p className="certificate-description">{cert.description}</p>
                
                <div className="certificate-skills">
                  <h4>Skills & Technologies:</h4>
                  <div className="skill-tags">
                    {cert.skills.map((skill, index) => (
                      <span key={index} className="skill-tag">{skill}</span>
                    ))}
                  </div>
                </div>

                {cert.pdfUrl && (
                  <div className="certificate-actions" style={{ marginTop: "1.5rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                    <a 
                      href={cert.pdfUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn project-link live"
                      style={{ padding: "0.6rem 1.4rem", textDecoration: "none" }}
                    >
                      <FaExternalLinkAlt /> View Official PDF Certificate
                    </a>
                    <a 
                      href={cert.pdfUrl} 
                      download 
                      className="btn project-link"
                      style={{ padding: "0.6rem 1.4rem", textDecoration: "none", border: "1px solid var(--primary)" }}
                    >
                      <FaFilePdf /> Download PDF
                    </a>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="trainings-section">
          <h3>Additional Training & Courses</h3>
          <div className="trainings-grid">
            {trainings.map((training, index) => (
              <div key={index} className="training-item">
                <div className="training-icon">✓</div>
                <span>{training}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="certificate-note">
          <p>
            <strong>Note:</strong> My certifications also include achievements in Poem Competitions (including Bronze Medal in Inter-College Poem Competitions) and frequent roles hosting events as MC.
          </p>
        </div>
      </section>
    </AnimatedSection>
  );
}