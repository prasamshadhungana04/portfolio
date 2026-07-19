"use client";

import { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import Contact3DWave from "./Contact3DWave";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaDownload, FaPaperPlane, FaCheckCircle, FaSpinner } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      // Send message to FormSubmit backend API endpoint which forwards directly to prasamshadhungana04@gmail.com
      const res = await fetch("https://formsubmit.co/ajax/prasamshadhungana04@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || "Portfolio Contact Inquiry",
          message: formData.message,
          _captcha: "false"
        })
      });

      if (res.ok) {
        setSubmitted(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        // Fallback: trigger mailto link if API fails
        triggerMailto();
        setSubmitted(true);
      }
    } catch (err) {
      // Fallback on network error: launch mailto client
      triggerMailto();
      setSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const triggerMailto = () => {
    const mailtoSubject = encodeURIComponent(formData.subject || `Inquiry from ${formData.name}`);
    const mailtoBody = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.open(`mailto:prasamshadhungana04@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`, "_blank");
  };

  return (
    <AnimatedSection type="contact" id="contact">
      <section className="contact-section-revamped">
        {/* Background 3D Wave Canvas */}
        <Contact3DWave />

        <div className="section-header">
          <span className="section-tag">GET IN TOUCH</span>
          <h2>Let's Work Together</h2>
          <p className="section-subtitle">
            Have a project in mind, an employment opening, or want to discuss a custom web application? Drop a message!
          </p>
        </div>

        <div className="contact-grid-revamped">
          {/* Left Column: Direct Info */}
          <div className="contact-info-card-3d">
            <h3>Contact Information</h3>
            <p className="contact-intro-p">
              I am open to full-time web development roles, freelance contracts, and software engineering collaborations.
            </p>

            <div className="contact-items-stack">
              <div className="contact-item-box">
                <div className="contact-icon-wrapper">
                  <FaEnvelope />
                </div>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:prasamshadhungana04@gmail.com">prasamshadhungana04@gmail.com</a>
                </div>
              </div>

              <div className="contact-item-box">
                <div className="contact-icon-wrapper">
                  <FaPhone />
                </div>
                <div>
                  <h4>Phone & WhatsApp</h4>
                  <a href="tel:+976-7987404">+976-7987404</a>
                </div>
              </div>

              <div className="contact-item-box">
                <div className="contact-icon-wrapper">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4>Location</h4>
                  <p>Kathmandu, Nepal (Available for Remote Worldwide)</p>
                </div>
              </div>
            </div>

            <div className="contact-cv-box">
              <a href="/prasamsha.pdf" download className="btn-contact-cv">
                <FaDownload /> Download Resume (CV)
              </a>
            </div>

            {/* Live Availability Badges */}
            <div className="availability-card-inner">
              <h4>Current Status:</h4>
              <div className="status-item">
                <span className="dot-active"></span> Full Stack Web Developer (Open for Hire)
              </div>
              <div className="status-item">
                <span className="dot-active"></span> Freelance Project Contracts
              </div>
              <div className="status-item">
                <span className="dot-active"></span> Coding Instructor & Mentor
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Direct Email Form */}
          <div className="contact-form-card-3d">
            <h3>Send Me a Message</h3>

            {submitted ? (
              <div className="form-success-alert">
                <FaCheckCircle className="success-icon" />
                <h4>Message Sent!</h4>
                <p>Your message has been delivered to <strong>prasamshadhungana04@gmail.com</strong>. I will respond to your email as soon as possible.</p>
                <button 
                  className="btn-send-message" 
                  style={{ marginTop: "1.5rem" }}
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form-element">
                <div className="form-row-2">
                  <div className="form-field">
                    <label htmlFor="name">Your Name *</label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  <div className="form-field">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="subject">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Job Opportunity"
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="message">Your Message *</label>
                  <textarea
                    id="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Hi Prasamsha, I would like to discuss..."
                    required
                  ></textarea>
                </div>

                {error && <p style={{ color: "#ef4444", fontSize: "0.85rem" }}>{error}</p>}

                <button type="submit" className="btn-send-message" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      Sending... <FaSpinner className="spin-icon" style={{ animation: "spin 1s linear infinite" }} />
                    </>
                  ) : (
                    <>
                      Send Message <FaPaperPlane />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer info */}
        <footer className="portfolio-footer-mini">
          <p>© {new Date().getFullYear()} Prasamsha Dhungana. Crafted with React, Next.js & 3D Canvas.</p>
        </footer>
      </section>
    </AnimatedSection>
  );
}