import React from 'react';
import type { TimelineItem as TimelineItemType } from '@dave-kav/config';

interface TimelineItemProps {
  item: TimelineItemType;
}

const TimelineItem = ({ item }: TimelineItemProps) => {
  const isEducation = item.type === 'education';
  const title = isEducation ? item.school : item.company;
  const subtitle = isEducation ? item.degree : item.role;
  const tags = isEducation ? item.courses : item.technologies;
  const logo = item.logo;

  return (
    <li className="home__timeline-item">
      {/* Decorative: the organisation is named in the heading next to it. */}
      {logo && (
        <img
          src={logo}
          alt=""
          className="home__timeline-logo"
          width={48}
          height={48}
          loading="lazy"
          decoding="async"
        />
      )}
      <div className="home__timeline-content">
        <h3>{title}</h3>
        <p className="role">{subtitle}</p>
        <p>{item.description}</p>
        {tags && tags.length > 0 && (
          <p className="home__tech">{tags.join(' · ')}</p>
        )}
      </div>
      <div className="home__timeline-year">{item.period}</div>
    </li>
  );
};

export default TimelineItem;
