import React from 'react';
import { links } from '@dave-kav/config';
import ExternalLink from '../ExternalLink';

const HomeFooter = () => {
  return (
    <footer className="home__footer">
      <span className="home__footer-hint">Press ⌘K for options · Press . for terminal</span>
      <ExternalLink href={links.cv}>Download CV</ExternalLink>
    </footer>
  );
};

export default HomeFooter;
