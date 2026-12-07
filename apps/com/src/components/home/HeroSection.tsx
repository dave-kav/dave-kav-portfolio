import React from 'react';

// Entrance animations are plain CSS (see home.css) so the pre-rendered hero is
// painted straight away instead of waiting for JavaScript to fade it in.
const HeroSection = () => {
  return (
    <section className="home__hero">
      <h1>
        David{' '}
        <span>Kavanagh</span>
      </h1>
      <p className="home__tagline">
        Software engineer building backend systems. Based in Dublin.
      </p>
    </section>
  );
};

export default HeroSection;
