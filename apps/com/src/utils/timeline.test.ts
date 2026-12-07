import type { TimelineItem } from '@dave-kav/config';
import { buildTimeline, getStartYear } from './timeline';

const work = (id: number, period: string): TimelineItem => ({
  type: 'work',
  id,
  company: `Company ${id}`,
  role: 'Engineer',
  period,
  location: 'Dublin',
  description: '',
  highlights: [],
  technologies: [],
  logo: '',
});

const school = (id: number, period: string): TimelineItem => ({
  type: 'education',
  id,
  school: `School ${id}`,
  degree: 'BSc',
  period,
  location: 'Dublin',
  description: '',
});

describe('getStartYear', () => {
  it('reads the first year in a period', () => {
    expect(getStartYear('Sep 2016 - Jun 2018')).toBe(2016);
  });

  it('puts ongoing roles ahead of everything else', () => {
    expect(getStartYear('Jan 2025 - Present')).toBeGreaterThan(getStartYear('2030'));
  });

  it('falls back to 0 when there is no year', () => {
    expect(getStartYear('sometime')).toBe(0);
  });
});

describe('buildTimeline', () => {
  it('interleaves work and education newest first', () => {
    const items = [work(1, '2018 - 2020'), school(1, '2014 - 2018'), work(2, '2020 - Present'), school(2, '2019 - 2020')];
    expect(buildTimeline(items).map((i) => `${i.type}-${i.id}`)).toEqual([
      'work-2',
      'education-2',
      'work-1',
      'education-1',
    ]);
  });

  it('does not mutate its input', () => {
    const items = [work(1, '2010'), work(2, '2020')];
    buildTimeline(items);
    expect(items.map((i) => i.id)).toEqual([1, 2]);
  });
});
