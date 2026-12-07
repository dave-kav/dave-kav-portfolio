import React from 'react';
import type { TimelineItem as TimelineItemType } from '@dave-kav/config';
import TimelineItem from './TimelineItem';

interface TimelineSectionProps {
  items: TimelineItemType[];
}

const TimelineSection = ({ items }: TimelineSectionProps) => {
  return (
    <section className="home__timeline" aria-labelledby="timeline-heading">
      <h2 id="timeline-heading" className="visually-hidden">
        Experience and education
      </h2>
      <ol className="home__timeline-list">
        {items.map((item) => (
          <TimelineItem key={`${item.type}-${item.id}`} item={item} />
        ))}
      </ol>
    </section>
  );
};

export default TimelineSection;
