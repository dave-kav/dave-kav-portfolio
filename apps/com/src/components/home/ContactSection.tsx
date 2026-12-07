import React from 'react';
import { Link } from 'react-router';
import { links } from '@dave-kav/config';
import ExternalLink from '../ExternalLink';

const ContactSection = () => {
  return (
    <section className="home__contact">
      <h2 className="home__contact-cta">Let's work together.</h2>
      <div className="home__contact-links">
        <a href={links.mailto}>Email</a>
        <ExternalLink href={links.github}>GitHub</ExternalLink>
        <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>
        <Link to="/blogs">Blog</Link>
      </div>
    </section>
  );
};

export default ContactSection;
