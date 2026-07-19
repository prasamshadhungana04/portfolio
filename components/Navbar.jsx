"use client";

import { useState, useEffect } from "react";
import { FaMoon, FaSun, FaFileDownload, FaBars, FaTimes } from "react-icons/fa";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/dist/ScrollToPlugin";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollToPlugin);
}

export default function Navbar() {
  const [theme, setTheme] = useState("dark"); // Default to dark for premium high-tech feel
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // Set default dark theme on mount if not specified
    const currentTheme = document.documentElement.getAttribute("data-theme") || "dark";
    document.documentElement.setAttribute("data-theme", currentTheme);
    setTheme(currentTheme);

    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      gsap.to(window, {
        duration: 1.0,
        scrollTo: { y: element, offsetY: 80 },
        ease: "power3.inOut"
      });
      setMobileMenuOpen(false);
    }
  };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-container">
        <div className="nav-logo" onClick={() => scrollToSection("hero")}>
          <span className="logo-text">Prasamsha</span>
          <span className="logo-sub">Full Stack Developer</span>
        </div>

        <div className={`nav-menu ${mobileMenuOpen ? "active" : ""}`}>
          <ul className="nav-links">
            <li><button onClick={() => scrollToSection("about")}>About</button></li>
            <li><button onClick={() => scrollToSection("skills")}>Skills</button></li>
            <li><button onClick={() => scrollToSection("projects")}>Projects</button></li>
            <li><button onClick={() => scrollToSection("experience")}>Experience</button></li>
            <li><button onClick={() => scrollToSection("certificates")}>Certificates</button></li>
            <li><button onClick={() => scrollToSection("contact")}>Contact</button></li>
          </ul>

          <div className="nav-actions">
            <a href="/prasamsha.pdf" target="_blank" download className="cv-download">
              <FaFileDownload /> CV
            </a>
            <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
              {theme === "light" ? <FaMoon /> : <FaSun />}
            </button>
          </div>
        </div>

        <button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </nav>
  );
}