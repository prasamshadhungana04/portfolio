"use client";

import AnimatedSection from "./AnimatedSection";
import { FaCode, FaDatabase, FaTools, FaUsers } from "react-icons/fa";

export default function Skills() {
  const skillCategories = [
    {
      icon: <FaCode />,
      title: "Web Development",
      skills: [
        { name: "HTML/CSS", level: 85 },
        { name: "JavaScript", level: 80 },
        { name: "React.js", level: 75 },
        { name: "Next.js", level: 75 },
        { name: "Node.js", level: 70 },
      ]
    },
    {
      icon: <FaDatabase />,
      title: "Programming Languages",
      skills: [
        { name: "Java", level: 80 },
        { name: "Python", level: 70 },
        { name: "JavaScript", level: 80 },
      ]
    },
    {
      icon: <FaTools />,
      title: "Tools & Platforms",
      skills: [
        { name: "Git & GitHub", level: 80 },
        { name: "VS Code", level: 90 },
        { name: "Web Design", level: 75 },
        { name: "Blogging", level: 70 },
      ]
    },
    {
      icon: <FaUsers />,
      title: "Soft Skills",
      skills: [
        { name: "Team Work", level: 90 },
        { name: "Communication", level: 85 },
        { name: "Public Interaction", level: 80 },
        { name: "Leadership", level: 75 },
        { name: "Problem Solving", level: 80 },
      ]
    }
  ];

  return (
    <AnimatedSection>
      <section id="skills" className="skills-section-compact">
        <div className="section-header">
          <h2>My Skills</h2>
          <p className="section-subtitle">Technical abilities and personal strengths</p>
        </div>

        <div className="skills-container">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <div className="category-header">
                <div className="category-icon">
                  {category.icon}
                </div>
                <h3>{category.title}</h3>
              </div>
              
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-level" 
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="interests-section">
          <h3>Training & Interests</h3>
          <div className="interests-grid">
            <div className="interest-category">
              <h4>Technical Training</h4>
              <div className="interest-tags">
                <span className="interest-tag">Web Designing & Developing, </span>
                <span className="interest-tag">Blogging, </span>
                <span className="interest-tag">Python Programming, </span>
                <span className="interest-tag">Java Programming</span>
              </div>
            </div>

            <div className="interest-category">
              <h4>Personal Interests</h4>
              <div className="interest-tags">
                <span className="interest-tag">Public Speaking, </span>
                <span className="interest-tag">Poetry, </span>
                <span className="interest-tag">Sports (Futsal/Cricket), </span>
                <span className="interest-tag">Creative Writing</span>
              </div>
            </div>
          </div>
        </div>

        <div className="languages-section">
          <h3>Languages</h3>
          <div className="languages">
            <div className="language-item">
              <span className="language-name">Nepali - </span>
              <span className="language-level">Native</span>
            </div>
            <div className="language-item">
              <span className="language-name">English - </span>
              <span className="language-level">Fluent</span>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .skills-section-compact .section-header {
          margin-bottom: 1.5rem;
        }
        .skills-section-compact .section-header h2 {
          margin-bottom: 0.25rem;
        }
        .skills-section-compact .section-subtitle {
          margin-top: 0;
        }
        .skills-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        .skill-category {
          margin-bottom: 0;
        }
        .category-header {
          margin-bottom: 0.5rem;
        }
        .category-header h3 {
          margin: 0;
        }
        .skills-list {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .skill-info {
          margin-bottom: 0.2rem;
        }
        .skill-bar {
          height: 6px;
        }
        .interests-section {
          margin-bottom: 1rem;
        }
        .interests-section h3 {
          margin-bottom: 0.5rem;
        }
        .interests-grid {
          gap: 1rem;
        }
        .interest-category h4 {
          margin-bottom: 0.25rem;
        }
        .interest-tags {
          gap: 0.2rem;
        }
        .languages-section h3 {
          margin-bottom: 0.25rem;
        }
        .languages {
          gap: 0.75rem;
        }
      `}</style>
    </AnimatedSection>
  );
}