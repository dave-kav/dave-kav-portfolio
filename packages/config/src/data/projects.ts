import type { ProjectItem } from '../types.js';

// TODO(Dave): any other side projects, talks, open-source contributions or
// write-ups worth listing? Two projects, one of which is this site, is thin.

export const projects: ProjectItem[] = [
  {
    id: 1,
    title: 'This Website',
    description:
      'A pnpm monorepo that powers two sites and a CV from one source of truth: an editorial portfolio at dave-kav.com, a terminal-style site at dave-kav.dev, and a LaTeX resume generated from the same data. Built with React, TypeScript and Claude Code.',
    repo: 'https://github.com/dave-kav/dave-kav-portfolio',
    tech: ['React', 'TypeScript', 'Vite', 'pnpm Workspaces', 'Cloudflare Pages', 'LaTeX'],
    highlights: [
      'Shared, typed config package feeds both sites and the CV, so content changes in one place',
      'Pages are pre-rendered at build time for fast loads and proper link previews',
      'Path-filtered GitHub Actions deploy only the site that changed, with preview builds for pull requests',
      'Resume PDF is rebuilt from config data on every change',
    ],
    thumbnail: 'logo.svg',
  },
  {
    id: 2,
    title: 'Irish Rail Timetable',
    // TODO(Dave): is it published in the Raycast Store? If so, add the store link and any install count.
    description:
      'A Raycast extension for checking live Irish Rail departures from your keyboard, without opening a browser or app.',
    repo: 'https://github.com/dave-kav/raycast-irish-rail',
    tech: ['TypeScript', 'React', 'Raycast API'],
    highlights: [
      'Search any station and see its live departure times',
      'Pulls real-time data from the Irish Rail API',
    ],
    thumbnail: 'logos/raycast.svg',
  },
];
