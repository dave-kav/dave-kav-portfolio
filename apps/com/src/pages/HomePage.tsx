import React from 'react';
import { experiences, education } from '@dave-kav/config';
import {
  HeroSection,
  CurrentRoleCard,
  TimelineSection,
  ContactSection,
  HomeFooter,
} from '../components/home';
import { buildTimeline } from '../utils/timeline';
import '../styles/home.css';

const timeline = buildTimeline([...experiences, ...education]);
const current = experiences[0];

const HomePage = () => (
  <main className="home">
    <HeroSection />
    {current && <CurrentRoleCard experience={current} />}
    <TimelineSection items={timeline} />
    <ContactSection />
    <HomeFooter />
  </main>
);

export default HomePage;
