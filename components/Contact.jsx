"use client";

import { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import Contact3DWave from "./Contact3DWave";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaDownload, FaPaperPlane, FaCheckCircle } from "react-icons/fa";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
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

          {/* Right Column: Interactive Form */}
          <div className="contact-form-card-3d">
            <h3>Send Me a Message</h3>

            {submitted ? (
              <div className="form-success-alert">
                <FaCheckCircle className="success-icon" />
                <h4>Thank You!</h4>
                <p>Your message has been sent successfully. I will get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form-element">
                <div className="form-row-2">
                  <div className="form-field">
                    <label htmlFor="name">Your Name *</label>
                    <input type="text" id="name" placeholder="John Doe" required />
                  </div>

                  <div className="form-field">
                    <label htmlFor="email">Email Address *</label>
                    <input type="email" id="email" placeholder="john@example.com" required />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="subject">Subject</label>
                  <input type="text" id="subject" placeholder="Project Inquiry / Job Opportunity" />
                </div>

                <div className="form-field">
                  <label htmlFor="message">Your Message *</label>
                  <textarea
                    id="message"
                    rows="5"
                    placeholder="Hi Prasamsha, I would like to discuss..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn-send-message">
                  Send Message <FaPaperPlane />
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