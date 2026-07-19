import AnimatedSection from "./AnimatedSection";
import { FaEnvelope, FaGithub, FaPhone, FaMapMarkerAlt, FaLinkedin, FaDownload } from "react-icons/fa";

export default function Contact() {
  return (
    <AnimatedSection>
      <section id="contact">
        <div className="section-header">
          <h2>Get In Touch</h2>
          <p className="section-subtitle">Feel free to reach out for opportunities or collaboration</p>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p>I am always open to discussing web development projects, internship opportunities, or just having a friendly chat.</p>
            
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">
                  <FaEnvelope />
                </div>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:prasamshadhungana04@gmail.com">prasamshadhungana04@gmail.com</a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <FaPhone />
                </div>
                <div>
                  <h4>Phone</h4>
                  <a href="tel:+9779813328631">+976-7987404</a>
                </div>
              </div>

              <div className="contact-item">
                <div className="contact-icon">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4>Location</h4>
                  <p>Kathmandu, Nepal</p>
                </div>
              </div>
            </div>

            <div className="download-cv">
              <a href="/prasamsha.pdf" download className="download-btn">
                <FaDownload /> Download My CV
              </a>
            </div>
          </div>

          <div className="contact-form">
            <h3>Send Me a Message</h3>
            <form>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input type="text" id="name" placeholder="Enter your name" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" placeholder="Enter your email" required />
              </div>
              
              <div className="form-group">
                <label htmlFor="subject">Subject</label>
                <input type="text" id="subject" placeholder="What is this regarding?" />
              </div>
              
              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea 
                  id="message" 
                  rows="5" 
                  placeholder="Hello Prasamsha, I would like to talk about..."
                  required
                ></textarea>
              </div>
              
              <button type="submit" className="submit-btn">
                Send Message
              </button>
            </form>
          </div>
        </div>

        <div className="availability">
          <h4>Availability Status</h4>
          <div className="status-indicator">
            <div className="status-dot available"></div>
            <span>Available for Full Time / Part Time Web Developer</span>
          </div>
          <div className="status-indicator">
            <div className="status-dot available"></div>
            <span>Freelancer</span>
          </div>
          <div className="status-indicator">
            <div className="status-dot available"></div>
            <span>Teaching Coding</span>
          </div>
          <p className="status-note">
            Currently open to web development opportunities, collaborative projects,
            and learning experiences in the IT field.
          </p>
        </div>
      </section>
    </AnimatedSection>
  );
}