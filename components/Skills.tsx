'use client';

import React from 'react';

interface SkillsProps {
  skills: string[];
}

const Skills: React.FC<SkillsProps> = ({ skills }) => {
  const genericDescription = "Tool overview: This handy device simplifies tasks, boosts efficiency, and enhances your workflow with ease and reliability.";

  return (
    <section className="skills-section">
      <div className="skills-content">
        <h2 className="skills-title">My Skills</h2>
        
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={index}>
              <div className="skill-icon">
                <img src="/assets/images/img_frame_410.svg" alt={`${skill} icon`} />
              </div>
              <div className="skill-info">
                <h3 className="skill-name">{skill}</h3>
                <p className="skill-description">{genericDescription}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;