import type { Profile } from '../types.js';

export const profile: Profile = {
  name: 'David Kavanagh',
  // TODO(Dave): "Software Engineer" or "Senior Software Engineer"? The old
  // summary said Senior; the Whatnot role says Software Engineer.
  title: 'Software Engineer',
  location: 'Dublin, Ireland',
  email: 'work@dave-kav.com',
  // TODO(Dave): this is printed on the public CV PDF. Keep it, or drop it?
  phone: '083 427 4918',
  website: 'dave-kav.com',
  linkedin: 'dave-kav',
  github: 'dave-kav',
  summary:
    'Backend engineer with 9 years of experience building cloud-native systems where correctness matters: payments, cardholder authentication, and now accounting and tax at Whatnot. Previously led the Payments team at Evervault. Has shipped production services in Rust, TypeScript, Python, Java and Scala. Focused on clear APIs, reliable infrastructure, and helping other engineers do their best work.',
  skills: {
    languages: 'Python, TypeScript, Rust, Java, Scala, JavaScript, SQL',
    data: 'Snowflake, DBT, PostgreSQL, MySQL, Redis, Kafka',
    tools: 'AWS, Terraform, Docker, Datadog, Jenkins',
    architecture: 'Payments, Distributed Systems, Event-Driven Systems, REST APIs, Data Pipelines',
    devops: 'CI/CD, Infrastructure as Code, Observability',
    leadership: 'Team Leadership, Technical Roadmaps, Mentoring, System Design',
  },
};
