import type { Profile } from '../types.js';

export const profile: Profile = {
  name: 'David Kavanagh',
  title: 'Engineering Manager',
  location: 'Dublin, Ireland',
  email: 'work@dave-kav.com',
  website: 'dave-kav.com',
  linkedin: 'dave-kav',
  github: 'dave-kav',
  summary:
    // TODO(Dave): confirm the scope you manage at Whatnot (team name, size).
    'Engineering manager at Whatnot, leading backend work in Accounting, Tax and Reporting. 9 years of building cloud-native systems where correctness matters: payments, cardholder authentication and financial reporting. Previously led the Payments team at Evervault, and has shipped production services in Rust, TypeScript, Python, Java and Scala. Focused on building teams that ship reliable systems, and on helping engineers do their best work.',
  skills: {
    languages: 'Python, TypeScript, Rust, Java, Scala, JavaScript, SQL',
    data: 'Snowflake, DBT, PostgreSQL, MySQL, Redis, Kafka',
    tools: 'AWS, Terraform, Docker, Datadog, Jenkins',
    architecture: 'Payments, Distributed Systems, Event-Driven Systems, REST APIs, Data Pipelines',
    devops: 'CI/CD, Infrastructure as Code, Observability',
    leadership: 'Team Leadership, Technical Roadmaps, Mentoring, System Design',
  },
};
