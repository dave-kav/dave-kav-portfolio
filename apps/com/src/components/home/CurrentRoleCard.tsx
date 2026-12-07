import React from 'react';
import type { ExperienceItem } from '@dave-kav/config';
import { getStartYear } from '../../utils/timeline';

interface CurrentRoleCardProps {
  experience: ExperienceItem;
}

const CurrentRoleCard = ({ experience }: CurrentRoleCardProps) => {
  const since = getStartYear(experience.period.split('-')[0]);

  return (
    <section className="home__now" aria-labelledby="current-role-heading">
      <img src={experience.logo} alt="" className="home__now-logo" />
      <div className="home__now-content">
        <h2 id="current-role-heading">{experience.role} at {experience.company}</h2>
        <p>{experience.description}</p>
        <p className="home__tech">{experience.technologies.join(' · ')}</p>
      </div>
      {since > 0 && (
        <div className="home__now-meta">
          <span>Since</span>
          <strong>{since}</strong>
        </div>
      )}
    </section>
  );
};

export default CurrentRoleCard;
