export type ProjectCategory = 'Backend' | 'Full Stack' | 'Cloud' | 'Desktop' | 'Tools'

export type Project = {
  name: string
  description: string
  tech: string[]
  /** Primary category, shown on the card */
  category: ProjectCategory
  /** Extra categories the project also appears under when filtering */
  also?: ProjectCategory[]
  /** The capability this project is evidence for, in a few words */
  proves?: string
  /** e.g. "Sep 2026 – Present" */
  period?: string
  /** Award or recognition shown as a badge */
  award?: string
  /** External link (repo / live site) */
  link?: string
  /** Slug of a blog post about this project */
  article?: string
}

/** Projects shown on the home page, picked to show range across layers. */
export const FEATURED_PROJECTS = ['ResumeLog', 'womm', 'DotSpy']

export const inCategory = (project: Project, category: ProjectCategory) =>
  project.category === category || (project.also?.includes(category) ?? false)

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'Backend',
  'Full Stack',
  'Cloud',
  'Desktop',
  'Tools',
]

export const projects: Project[] = [
  {
    name: 'ResumeLog',
    description:
      'Job-search tracker: a Chrome extension saves postings from LinkedIn and Indeed in one click, a dashboard tracks every application with a tailored CV, and an ATS checker scores résumés against job descriptions.',
    tech: ['NestJS', 'PostgreSQL', 'TypeORM', 'React', 'TypeScript', 'Plasmo', 'GCP', 'Paddle'],
    category: 'Full Stack',
    also: ['Cloud'],
    proves: 'Owning a product end to end',
    period: 'Sep 2026 – Present',
    article: 'resumelog',
  },
  {
    name: 'womm',
    description:
      'A courtroom for "works on my machine" bugs. Compares two machine setups, checks what the project requires against 94 known-issue rules, and gives each difference a verdict: guilty, suspicious or acquitted.',
    tech: ['TypeScript', 'Node.js', 'YAML rules', 'GitHub Actions'],
    category: 'Tools',
    proves: 'Developer tools with a point of view',
    period: 'Nov 2026',
    link: 'https://github.com/DewmithMihisara/womm',
    article: 'womm',
  },
  {
    name: 'bin2',
    description:
      'Files that never die. Seals any file together with its own viewer as a self-contained HTML page, so it opens anywhere, offline, even without bin2 installed.',
    tech: ['Rust', 'HTML', 'JavaScript', 'Windows shell'],
    category: 'Tools',
    proves: 'Low-level craft in Rust',
    period: 'Oct 2026 – Present',
    link: 'https://github.com/DewmithMihisara/bin2',
    article: 'bin2',
  },
  {
    name: 'DotSpy',
    description:
      'Email open tracker built on the classic 1×1 pixel, first as a full "spy" proof-of-concept, then rewritten into an honest tool that only answers "was this email opened?"',
    tech: ['Node.js', 'Vercel', 'PostgreSQL', 'Supabase', 'Nodemailer', 'Chart.js'],
    category: 'Backend',
    proves: 'Knowing when to rewrite',
    link: 'https://github.com/DewmithMihisara/dot-spy',
    article: 'dotspy-email-tracker',
  },
  {
    name: 'Marketplace',
    description:
      'A multi-vendor marketplace: vendors onboard themselves, buyers browse and pay securely, and product media lives on S3.',
    tech: ['Java', 'Spring Boot','Spring Security', 'MySQL', 'AWS S3', 'React'],
    category: 'Full Stack',
  },
  {
    name: 'ProveIt',
    description:
      'Evidence management: files are ingested, validated and stored, with an audit trail of who touched what, and when.',
    tech: ['Java', 'Spring Boot','Spring Security', 'MySQL', 'AWS S3', 'Docker'],
    category: 'Backend',
  },
  {
    name: 'Swarnavahini Election 2025',
    description:
      'Election coverage platform with live results, analytics dashboards and cloud infrastructure on GCP.',
    tech: ['Java', 'Spring Boot', 'WebSockets', 'GCP', 'MySQL'],
    category: 'Backend',
    also: ['Cloud'],
  },
  {
    name: 'News First · Parliament Election 2024',
    description:
      'Backend APIs for real-time election data, with load testing and GCP monitoring.',
    tech: ['Java', 'Spring Boot', 'GCP', 'Load testing'],
    category: 'Backend',
    also: ['Cloud'],
    period: 'Nov 2024',
  },
  {
    name: 'PetMedi.lk',
    description:
      'Telehealth for pets: owners book a vet, consult over video and leave with a prescription, all in one place.',
    tech: ['Java', 'Spring Boot','Spring Security', 'MySQL', 'GCP', 'Angular'],
    category: 'Full Stack',
  },
  {
    name: 'Pilisaru',
    description:
      'Waste management system that optimises waste collection, processing and recycling operations, named after the Pilisaru organic fertilizer complex in Sri Lanka. Built by Team Zyko.',
    tech: ['Java', 'JavaFX', 'MySQL', 'CSS'],
    category: 'Desktop',
    proves: 'Building well as a team',
    period: 'Jan 2023 – Feb 2023',
    award: 'Best Teamwork Trophy · Innovesta 2023 (IJSE)',
  },
]
