/**
 * Every fact on this site comes from Sandeep Katnaik's resume.
 * Edit here and the whole site follows. Don't add anything the resume doesn't support.
 */

export const profile = {
  fullName: 'Sandeep Katnaik',
  name: 'Sandeep Katnaik',
  first: 'Sandeep',
  email: 'sandeepkatnaik2231`@gmail.com',
  phone: '+91-8788256976',
  location: 'Maharashtra, India',
  timezone: 'Asia/Kolkata',
  links: {
    linkedin: 'https://www.linkedin.com/in/sandeepkatnaik',
    github: 'https://github.com/SandeepKatnaik',
  },
  // Place Sandeep_Katnaik_Resume.pdf in public/assets/ and set '/assets/Sandeep_Katnaik_Resume.pdf' to enable downloads.
  resume: '',
  portrait: {
    src: '/assets/Sandeep_Img.jpeg',
    srcSet: '/assets/Sandeep_Img.jpeg',
    width: 640,
    height: 640,
    alt: 'Portrait of Sandeep Katnaik',
  },
  /** Rotating hero designations — each one is backed by the resume. */
  roles: ['Full Stack Java Developer', 'Software Engineer @ TCS', 'Spring Boot & Angular', 'GenAI & RAG Builder'],
  availability: 'Open to opportunities',
  interests: ['Generative AI & RAG', 'Enterprise Java & Spring Boot', 'SQL Optimization'],
};

export const stats = [
  { value: 2, decimals: 0, suffix: ' yrs', label: 'Enterprise engineering experience' },
  { value: 10000, decimals: 0, suffix: '+', label: 'Users supported at TCS' },
  { value: 25, decimals: 0, suffix: '+', label: 'Production issues resolved' },
  { value: 8.32, decimals: 2, suffix: '', label: 'CGPA, B.Tech CSE' },
];

export const education = [
  {
    school: "KIT's College of Engineering",
    place: 'Maharashtra, India',
    degree: 'B.Tech — Computer Science & Engineering',
    period: '2020 — 2024',
    score: 'CGPA 8.32 / 10',
  },
];

export type SkillCategory = { id: string; index: string; title: string; blurb: string; skills: string[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Languages',
    blurb: 'Java is home base for enterprise systems. Python for GenAI work, plus C++ and JavaScript.',
    skills: ['Java', 'Python', 'C++', 'JavaScript'],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend',
    blurb: 'Reusable Angular components and clean, responsive enterprise UI screens.',
    skills: ['Angular', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend',
    blurb: 'Production RESTful APIs built with Spring Boot, MVC architecture, and clean exception handling.',
    skills: ['Spring Boot', 'RESTful APIs', 'MVC', 'Exception Handling'],
  },
  {
    id: 'databases',
    index: '04',
    title: 'Databases',
    blurb: 'Relational databases tuned for fast data retrieval and reliable enterprise workloads.',
    skills: ['PostgreSQL', 'MySQL', 'SQL', 'Query Optimization'],
  },
  {
    id: 'ai',
    index: '05',
    title: 'Generative AI',
    blurb: 'Integrating natural-language intelligence and RAG into real banking-domain workflows.',
    skills: ['GenAI', 'LangChain', 'RAG', 'Prompt Engineering', 'LLMs'],
  },
  {
    id: 'tools',
    index: '06',
    title: 'Cloud & Tools',
    blurb: 'Oracle, AWS, and IBM cloud foundations alongside daily engineering tooling.',
    skills: ['OCI', 'AWS', 'IBM Cloud', 'Git', 'GitHub', 'Postman', 'Eclipse', 'pgAdmin'],
  },
];

export const fundamentals = ['OOP', 'SOLID Principles', 'SDLC', 'Agile/Scrum', 'Clean Code'];

export type Metric = { value: string; label: string };
export type Project = {
  id: string;
  index: string;
  title: string;
  year: string;
  kind: string;
  summary: string;
  stack: string[];
  contribution: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  live?: string;
  motif: 'scan' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'jmap-platform',
    index: '01',
    title: 'JMAP — Banking & Invoice Platform',
    year: 'TCS · Current',
    kind: 'Enterprise · Banking · GenAI',
    summary:
      'An enterprise banking-domain platform that enables employees to retrieve, validate, and process invoice, receipt, and business information using Generative AI.',
    stack: ['Angular', 'Spring Boot', 'PostgreSQL', 'GenAI'],
    contribution: [
      'Contributing to an enterprise banking platform that enables employees to retrieve and process relevant invoice, receipt, and business information.',
      'Working across Angular frontend, Spring Boot backend, PostgreSQL database, and GenAI components to develop and integrate end-to-end business functionality.',
      'Implemented GenAI-enabled capabilities for intelligent information retrieval, document understanding, validation, and workflow automation using natural-language interactions.',
    ],
    features: ['Natural-language retrieval', 'Document understanding', 'Validation & automation', 'End-to-end full-stack integration'],
    metrics: [
      { value: '10k+', label: 'Enterprise users supported' },
      { value: 'GenAI', label: 'Natural-language workflow' },
      { value: 'End-to-end', label: 'Angular · Spring Boot · DB' },
      { value: 'Banking', label: 'Invoice & receipt domain' },
    ],
    motif: 'scan',
  },
  {
    id: 'jdw-workspace',
    index: '02',
    title: 'Japan Digital Workspace (JDW)',
    year: 'TCS',
    kind: 'Full-Stack · Enterprise · Workflow',
    summary:
      'Employee service-request workflows featuring Advanced Search, pagination, dashboards, and optimized PostgreSQL queries for responsive operations.',
    stack: ['Angular', 'Spring Boot', 'PostgreSQL', 'SQL'],
    contribution: [
      'Developed employee service-request workflows using Spring Boot REST APIs, Angular, and PostgreSQL, including Advanced Search, pagination, dashboard functionality, and request management.',
      'Implemented backend database logic and optimized SQL queries for faster data retrieval and improved application responsiveness.',
    ],
    features: ['Advanced Search feature', 'Pagination & dashboards', 'Request management workflows', 'SQL query optimization'],
    metrics: [
      { value: '10+', label: 'RESTful APIs built & enhanced' },
      { value: '25+', label: 'Production issues resolved' },
      { value: 'SQL', label: 'Query & retrieval optimization' },
      { value: 'Agile', label: 'Onsite & team delivery' },
    ],
    motif: 'flow',
  },
  {
    id: 'isuzu-metal-one',
    index: '03',
    title: 'Isuzu Metal One — ERP / SCM',
    year: 'TCS',
    kind: 'ERP · Supply Chain · Enterprise',
    summary:
      'Enterprise ERP and Supply Chain Management screens and business logic built with Java, Raku Raku, and SQL in close collaboration with onsite teams.',
    stack: ['Java', 'Raku Raku', 'SQL'],
    contribution: [
      'Developed application functionality and UI screens using Java and Raku Raku, following project-specific development conventions and business requirements.',
      'Worked on multiple programs simultaneously, analyzed requirements and documentation, and collaborated with onsite teams to resolve framework and implementation issues.',
    ],
    features: ['Multi-program delivery', 'UI screens & business logic', 'Documentation analysis', 'Onsite collaboration'],
    metrics: [
      { value: 'ERP', label: 'Supply chain management' },
      { value: 'Java', label: 'Core application logic' },
      { value: 'SQL', label: 'Database integration' },
      { value: 'Multi', label: 'Programs delivered in parallel' },
    ],
    motif: 'tenants',
  },
];

export type TimelineItem = { period: string; title: string; org: string; place?: string; kind: string; points: string[] };

export const timeline: TimelineItem[] = [
  {
    period: 'Nov 2024 — Present',
    title: 'Software Engineer — Full Stack Java Developer',
    org: 'Tata Consultancy Services (TCS)',
    place: 'Maharashtra, India',
    kind: 'Work',
    points: [
      'Developed and maintained enterprise applications using Java, Spring Boot, Angular, PostgreSQL, and MySQL, supporting business operations for 10,000+ users.',
      'Contributing to JMAP, a banking-domain platform for invoice, receipt, and business information, integrating Angular, Spring Boot, PostgreSQL, and GenAI for intelligent processing and retrieval.',
      'Designed and enhanced 10+ RESTful APIs, led the Advanced Search feature, and optimized PostgreSQL queries to improve retrieval speed and application performance.',
      'Developed reusable Angular components, resolved 25+ production issues through debugging and root cause analysis, and collaborated with onsite and cross-functional teams.',
      'Contributed across JMAP, Japan Digital Workspace (JDW), and Isuzu Metal One ERP/Supply Chain projects through development, testing, deployment, code reviews, and KT activities.',
    ],
  },
  {
    period: '2020 — 2024',
    title: 'B.Tech — Computer Science & Engineering',
    org: "KIT's College of Engineering",
    place: 'Maharashtra, India',
    kind: 'Education',
    points: ['CGPA: 8.32 / 10.'],
  },
];

export type Recognition = { title: string; org: string; detail: string; kind: string; link?: string };

export const recognitions: Recognition[] = [
  {
    title: '10,000+ enterprise users',
    org: 'Tata Consultancy Services',
    kind: 'Scale',
    detail: 'Supporting live enterprise operations across banking, workspace, and ERP systems.',
  },
  {
    title: '25+ production issues resolved',
    org: 'Debugging & Root Cause Analysis',
    kind: 'Reliability',
    detail: 'Diagnosed and fixed live production defects across frontend, API, and database layers.',
  },
  {
    title: '10+ RESTful APIs delivered',
    org: 'Spring Boot & PostgreSQL',
    kind: 'Backend',
    detail: 'Designed and enhanced APIs, led Advanced Search, and optimized SQL queries.',
  },
  {
    title: 'GenAI in banking domain',
    org: 'JMAP Platform',
    kind: 'AI / LLM',
    detail: 'Natural-language retrieval, validation, and workflow automation for invoices and receipts.',
  },
  {
    title: 'Engineering fundamentals',
    org: 'Core practices',
    kind: 'Concepts',
    detail: 'OOP · SOLID Principles · SDLC · Agile/Scrum · Clean Code.',
  },
];

export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'Oracle Cloud (OCI)', name: '2025 Generative AI Professional' },
  { issuer: 'Oracle Cloud (OCI)', name: '2025 Data Science Professional' },
  { issuer: 'IBM SkillsBuild', name: 'Cloud Computing Fundamentals' },
  { issuer: 'IBM', name: 'Introduction to Cloud Computing' },
];

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

/** Which projects use a given skill — used by the Expertise section. */
export function projectsUsing(skill: string): string[] {
  const s = skill.toLowerCase();
  return projects
    .filter((p) =>
      p.stack.some((t) => {
        const tl = t.toLowerCase();
        return (
          tl === s ||
          (s === 'query optimization' && (tl === 'sql' || tl === 'postgresql')) ||
          (s === 'restful apis' && tl === 'spring boot') ||
          (s === 'llms' && tl === 'genai') ||
          (s === 'rag' && tl === 'genai') ||
          (s === 'langchain' && tl === 'genai') ||
          (s === 'prompt engineering' && tl === 'genai')
        );
      }),
    )
    .map((p) => p.title);
}
