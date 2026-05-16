'use client';

import React from 'react';

interface JourneyProps {
  currentRole: string;
}

const Journey: React.FC<JourneyProps> = ({ currentRole }) => {
  const parseCurrentRole = (roleString: string) => {
    const parts = roleString.split(' at ');
    const institution = parts[1] ? parts[1].split(' (')[0] : '';
    const period = parts[1] ? parts[1].match(/\((.*?)\)/)?.[1] || '' : '';
    return { institution, period };
  };

  const { institution: currentInstitution, period: currentPeriod } = parseCurrentRole(currentRole);

  const genericDescription = "I handled multiple projects at once, prioritizing tasks to ensure steady progress and focus on key goals. This organized approach improved efficiency and results, helping our team succeed. Balancing responsibilities required adaptability and clear communication, which kept projects aligned and on track, ultimately driving meaningful outcomes for our mission.";

  return (
    <section className="journey-section">
      <div className="journey-content">
        <h2 className="journey-title">My Journey</h2>
        
        <div className="journey-list" role="list">
          {/* First journey item for currentRole */}
          <article className="journey-item" role="listitem">
            <div className="journey-header">
              <div className="journey-icon">
                <img src="/assets/images/img_icon_building_2.svg" alt="Company icon" />
              </div>
              <div className="journey-info">
                <h3 className="journey-institution">{currentInstitution}</h3>
                <p className="journey-period">{currentPeriod}</p>
              </div>
            </div>
            <div className="journey-details">
              <img src="/assets/images/img_line_container.svg" alt="" className="journey-line" />
              <p className="journey-description">
                {genericDescription}
              </p>
            </div>
          </article>
          
          {/* Second journey item with template's placeholder content */}
          <article className="journey-item" role="listitem">
            <div className="journey-header">
              <div className="journey-icon">
                <img src="/assets/images/img_icon_building_2.svg" alt="University icon" />
              </div>
              <div className="journey-info">
                <h3 className="journey-institution">University of India</h3>
                <p className="journey-period">1920 - 1924</p>
              </div>
            </div>
            <div className="journey-details">
              <img src="/assets/images/img_line_container.svg" alt="" className="journey-line" />
              <p className="journey-description">
                {genericDescription}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Journey;