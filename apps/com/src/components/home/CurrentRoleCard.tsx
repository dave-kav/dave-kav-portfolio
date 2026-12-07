import React from 'react';
import type { ExperienceItem } from '@dave-kav/config';

interface CurrentRoleCardProps {
  experience: ExperienceItem;
}

const CurrentRoleCard = ({ experience }: CurrentRoleCardProps) => {
  return (
    <section className="home__now" aria-labelledby="current-role-heading">
      <img
        src={experience.logo}
        alt=""
        className="home__now-logo"
        width={72}
        height={72}
        loading="lazy"
        decoding="async"
      />
      <div className="home__now-content">
        <h2 id="current-role-heading">{experience.role} at {experience.company}</h2>
        <p>{experience.description}</p>
        <p className="home__tech">{experience.technologies.join(' · ')}</p>
      </div>
      <div className="home__now-meta">
        <span>Since</span>
        <strong>2025</strong>
      </div>
    </section>
  );
};

export default CurrentRoleCard;
