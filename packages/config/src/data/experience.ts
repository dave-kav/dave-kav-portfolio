import type { ExperienceItem } from '../types.js';

// Draft content refresh, Dec 2026. Comments marked TODO(Dave) are questions or
// guesses to confirm before merging. The strongest change each role could get
// is one concrete outcome (a number, a launch, a customer, a problem solved).

export const experiences: ExperienceItem[] = [
  {
    type: 'work',
    id: 1,
    company: 'Whatnot',
    // TODO(Dave): did you join as an engineer and get promoted? If so, when?
    // The CV could show both titles, e.g. "Engineering Manager (Software Engineer 2025)".
    role: 'Engineering Manager',
    period: '2025 - Present',
    location: 'Dublin, Ireland',
    description:
      "Engineering manager for Accounting, Tax and Reporting at Whatnot, the live shopping marketplace. The team builds the services and data pipelines that keep the company's financial records accurate and its tax obligations met as the marketplace grows.",
    // TODO(Dave): these highlights still read as an engineer's. Add management
    // outcomes: team size, hiring, delivery, or a system the team shipped.
    highlights: [
      'Lead the engineering team responsible for financial reporting and tax compliance systems',
      'Build and run backend services for financial reporting and tax compliance',
      // TODO(Dave): guess. Is "models in Snowflake and DBT" right? Where does Teradata fit?
      'Build data pipelines and models in Python, Snowflake and DBT that feed accounting and tax reporting',
      // TODO(Dave): guess. Are finance/accounting the main partner teams?
      'Work with finance, accounting and product partners to turn reporting requirements into reliable systems',
    ],
    technologies: ['Python', 'Snowflake', 'DBT', 'Teradata', 'PostgreSQL', 'MySQL', 'Datadog'],
    logo: '/logos/whatnot.png',
  },
  {
    type: 'work',
    id: 2,
    company: 'Evervault',
    role: 'Lead Engineer, Payments',
    period: '2024 - 2025',
    location: 'Dublin, Ireland',
    description:
      "Led the Payments engineering team at Evervault, a data security platform used to handle card and other sensitive data. Owned the team's roadmap and the AWS services behind it, using Rust for performance-critical paths and TypeScript across the API and front end.",
    highlights: [
      // TODO(Dave): which features/integrations? e.g. a network token, a PSP, card issuing.
      'Led delivery of new payment features and integrations, from design through customer adoption',
      // TODO(Dave): a number would help here (latency, error rate, adoption).
      "Owned the team's technical roadmap and improved the API's performance and developer experience",
      // TODO(Dave): how many engineers did you lead?
      'Mentored engineers and set team practices for reliability and security',
      'Automated infrastructure provisioning with Terraform across production environments',
    ],
    technologies: ['Rust', 'TypeScript', 'JavaScript', 'React', 'AWS', 'Terraform', 'PostgreSQL'],
    logo: '/logos/evervault.svg',
  },
  {
    type: 'work',
    id: 3,
    company: 'Apata',
    role: 'Senior Software Engineer',
    period: '2022 - 2024',
    location: 'Dublin, Ireland',
    description:
      'Core engineer on a next-generation 3-D Secure Access Control Server (ACS), the system that authenticates cardholders so online card payments are secure without adding friction. Built on TypeScript and AWS with a focus on security, performance and scale.',
    highlights: [
      'Led the design and development of key ACS features on a scalable, secure AWS architecture',
      'Drove the migration of the codebase from JavaScript to TypeScript, improving maintainability and catching bugs at build time',
      // TODO(Dave): add one outcome, e.g. transaction volume, issuers onboarded, scheme certification.
    ],
    technologies: ['TypeScript', 'JavaScript', 'Node.js', 'AWS', 'MySQL', 'Redis'],
    logo: '/logos/apata.svg',
  },
  {
    type: 'work',
    id: 4,
    company: 'Salesforce',
    role: 'Software Engineer',
    period: '2021 - 2022',
    location: 'Dublin, Ireland',
    description:
      'Brought Salesforce tools into Slack, building interactive Slack apps in TypeScript and the Java and Spring services behind them.',
    highlights: [
      // TODO(Dave): which app(s)? Anything customers would recognise?
      'Built interactive Slack apps in TypeScript and backend integrations in Java and Spring',
      'Ran infrastructure and CI/CD pipelines with AWS, Jenkins and Terraform',
    ],
    technologies: ['TypeScript', 'Java', 'Spring', 'AWS', 'Jenkins', 'Terraform', 'PostgreSQL'],
    logo: '/logos/salesforce.png',
  },
  {
    type: 'work',
    id: 5,
    company: 'Workday',
    role: 'Software Engineer - Distributed Systems',
    period: '2017 - 2021',
    location: 'Dublin, Ireland',
    description:
      // TODO(Dave): guess. Is "runs customer integrations" a fair description of the platform?
      "Four years on Workday's distributed integration runtime, the platform that runs customers' integrations with other systems. Built and maintained Scala and Java microservices with a focus on availability and performance at scale.",
    highlights: [
      // TODO(Dave): this is your longest role and has the least detail. Any
      // numbers (latency, uptime, scale) or a project you're proud of?
      'Improved the integration runtime to reduce latency and increase uptime',
      'Resolved high-priority production issues while keeping the platform within its SLAs',
    ],
    technologies: ['Scala', 'Java', 'Microservices', 'Distributed Systems'],
    logo: '/logos/workday.svg',
  },
  {
    type: 'work',
    id: 6,
    company: 'Qumas (Dassault Systèmes)',
    role: 'Software Development Intern',
    period: '2016',
    location: 'Cork, Ireland',
    description:
      'Built proof-of-concept data ingestion and indexing pipelines using real-time streaming and big data tools.',
    highlights: [
      'Prototyped distributed processing with Apache Spark and streaming with Kafka',
      'Implemented real-time stream processing for high-volume, low-latency data',
    ],
    technologies: ['Apache Spark', 'Kafka', 'Big Data', 'Java'],
    logo: '/logos/dassault.png',
  },
];
