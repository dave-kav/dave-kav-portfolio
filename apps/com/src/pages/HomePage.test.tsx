import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { experiences, education, links } from '@dave-kav/config';
import HomePage from './HomePage';

const renderHome = () =>
  render(
    <MemoryRouter>
      <HomePage />
    </MemoryRouter>
  );

describe('HomePage', () => {
  it('has one h1 with the full name read as two words', () => {
    renderHome();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('David Kavanagh');
  });

  it('uses a heading order without skipped levels', () => {
    const { container } = renderHome();
    const levels = Array.from(container.querySelectorAll('h1, h2, h3, h4, h5, h6')).map((h) =>
      Number(h.tagName[1])
    );
    levels.reduce((prev, level) => {
      expect(level - prev).toBeLessThanOrEqual(1);
      return level;
    });
  });

  it('lists every role and qualification in the timeline', () => {
    renderHome();
    const list = screen.getByRole('list');
    expect(within(list).getAllByRole('listitem')).toHaveLength(experiences.length + education.length);
  });

  it('treats logos as decorative because the name is in the heading', () => {
    const { container } = renderHome();
    container.querySelectorAll('img').forEach((img) => expect(img).toHaveAttribute('alt', ''));
  });

  it('links to the shared contact URLs and flags new-tab links', () => {
    renderHome();
    expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute('href', links.mailto);
    const github = screen.getByRole('link', { name: /^GitHub\s*\(opens in a new tab\)$/ });
    expect(github).toHaveAttribute('href', links.github);
    expect(github).toHaveAttribute('rel', 'noopener noreferrer');
  });
});
