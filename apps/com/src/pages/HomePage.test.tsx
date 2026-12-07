import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { experiences, education, projects, links } from '@dave-kav/config';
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
    const timeline = screen.getByRole('region', { name: /experience and education/i });
    const list = within(timeline).getByRole('list');
    expect(within(list).getAllByRole('listitem')).toHaveLength(experiences.length + education.length);
  });

  it('lists projects with links to their repositories', () => {
    renderHome();
    const section = screen.getByRole('region', { name: 'Projects' });
    expect(within(section).getAllByRole('listitem')).toHaveLength(projects.length);
    projects
      .filter((p) => p.repo)
      .forEach((p) =>
        expect(within(section).getByRole('link', { name: new RegExp(p.title) })).toHaveAttribute('href', p.repo)
      );
  });

  it('shows the start year of the current role from its period', () => {
    renderHome();
    const current = screen.getByRole('region', { name: new RegExp(experiences[0].company) });
    const year = experiences[0].period.match(/\d{4}/)?.[0];
    expect(within(current).getByText(year!)).toBeInTheDocument();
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
