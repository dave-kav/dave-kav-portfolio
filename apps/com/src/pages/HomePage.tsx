import React from 'react';
import { experiences, education, projects } from '@dave-kav/config';
import { usePageMeta } from '../hooks/usePageMeta';
import { PAGE_META } from '../pageMeta';
import {
  HeroSection,
  CurrentRoleCard,
  TimelineSection,
  ProjectsSection,
  ContactSection,
  HomeFooter,
} from '../components/home';
import { buildTimeline } from '../utils/timeline';
import '../styles/home.css';

const timeline = buildTimeline([...experiences, ...education]);
const current = experiences[0];

const HomePage = () => {
  usePageMeta(PAGE_META['/']);

  return (
    <main className="home">
      <HeroSection />
      {current && <CurrentRoleCard experience={current} />}
      <TimelineSection items={timeline} />
      <ProjectsSection projects={projects} />
      <ContactSection />
      <HomeFooter />
    </main>
  );
};

export default HomePage;
