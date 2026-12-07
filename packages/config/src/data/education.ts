import type { EducationItem } from '../types.js';

export const education: EducationItem[] = [
  {
    type: 'education',
    id: 1,
    school: 'University College Dublin',
    degree: 'Professional Academy Diploma in Leadership and Management',
    period: '2025',
    location: 'Dublin, Ireland',
    description:
      'Leadership development programme covering modern management practice, strategic thinking, coaching, and leading teams through change.',
    highlights: [
      'Achieved a Distinction across all learning outcomes and assignments',
      'Built coaching and mentoring skills for developing engineers',
      'Strengthened communication and stakeholder management',
    ],
    courses: [
      'Strategic Leadership',
      'Change Management',
      'Coaching & Mentoring',
      'Team Dynamics',
      'Strategic Planning',
    ],
    // TODO(Dave): this is the DCU logo but the school is UCD. Which is right?
    logo: '/logos/dcu.png',
  },
  {
    type: 'education',
    id: 2,
    // TODO(Dave): guess. In 2013-2017 this was Cork Institute of Technology (CIT),
    // which became part of MTU in 2021. Add "(formerly CIT)"?
    school: 'Munster Technological University',
    degree: 'Bachelor of Science in Computer Science',
    period: '2013 - 2017',
    location: 'Cork, Ireland',
    description:
      'Graduated with First Class Honours, with a focus on distributed systems, algorithms and software engineering.',
    highlights: [
      'Final year project: built an optical character recognition (OCR) system for retail betting slips using open-source tools, cutting manual data entry for shop operators',
    ],
    courses: [
      'Software Engineering',
      'Distributed Systems',
      'Advanced Algorithms',
      'Database Systems',
    ],
    logo: '/logos/mtu.jpg',
  },
];
