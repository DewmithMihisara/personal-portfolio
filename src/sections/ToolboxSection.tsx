import { motion } from 'framer-motion'
import { Cloud, Code2, Database, Layers, Terminal } from 'lucide-react'

type Tool = { name: string; usedIn: string }
type Layer = { icon: typeof Code2; title: string; summary: string; tools: Tool[] }

/**
 * Knowledge with receipts: every tool says where it was used. If a tool has no
 * real project behind it, it doesn't go on this list.
 */
const layers: Layer[] = [
  {
    icon: Layers,
    title: 'Frontend & product',
    summary: 'Interfaces people use every day, from dashboards to a browser extension to a phone app.',
    tools: [
      { name: 'React', usedIn: 'ResumeLog dashboard, Marketplace, this site' },
      { name: 'Chrome extensions (Plasmo)', usedIn: 'ResumeLog job capture' },
      { name: 'Flutter', usedIn: 'Lakshapathi' },
      { name: 'Angular', usedIn: 'PetMedi.lk' },
      { name: 'Tailwind CSS', usedIn: 'ResumeLog, this site' },
      { name: 'JavaFX', usedIn: 'Pilisaru' },
    ],
  },
  {
    icon: Code2,
    title: 'Backend & APIs',
    summary: 'APIs with the boring parts done properly: validation, auth, audit trails and real-time updates.',
    tools: [
      { name: 'NestJS · TypeORM', usedIn: 'ResumeLog API' },
      { name: 'Spring Boot · Spring Security', usedIn: 'Marketplace, ProveIt, PetMedi.lk' },
      { name: 'Node.js', usedIn: 'womm, DotSpy' },
      { name: 'WebSockets', usedIn: 'live results streaming' },
      { name: 'JWT · Google sign-in', usedIn: 'ResumeLog' },
    ],
  },
  {
    icon: Database,
    title: 'Data',
    summary: 'Putting rules where they belong, sometimes in the database itself.',
    tools: [
      { name: 'PostgreSQL', usedIn: 'ResumeLog plan rules and triggers, DotSpy' },
      { name: 'MySQL', usedIn: 'Marketplace, ProveIt, PetMedi.lk' },
      { name: 'Supabase', usedIn: 'DotSpy' },
    ],
  },
  {
    icon: Cloud,
    title: 'Cloud & delivery',
    summary: 'Shipping safely and keeping an eye on things after launch.',
    tools: [
      { name: 'GCP · Cloud Storage · Firebase Hosting', usedIn: 'ResumeLog' },
      { name: 'Workload Identity Federation', usedIn: 'ResumeLog keyless deploys' },
      { name: 'AWS S3', usedIn: 'Marketplace, ProveIt' },
      { name: 'Vercel serverless', usedIn: 'DotSpy, this site’s contact form' },
      { name: 'GitHub Actions', usedIn: 'ResumeLog deploys, womm CI checks' },
      { name: 'Docker', usedIn: 'ProveIt' },
      { name: 'Load testing', usedIn: 'real-time APIs before launch' },
    ],
  },
  {
    icon: Terminal,
    title: 'Systems & tooling',
    summary: 'Tools for other developers, and the lower-level work they need.',
    tools: [
      { name: 'Rust', usedIn: 'bin2 core and CLI' },
      { name: 'TypeScript CLIs', usedIn: 'womm' },
      { name: 'Windows shell integration', usedIn: 'bin2 right-click menu' },
      { name: 'Headless LibreOffice', usedIn: 'ResumeLog Word-to-PDF' },
      { name: 'Paddle billing', usedIn: 'ResumeLog subscriptions' },
    ],
  },
]

const languages = ['TypeScript', 'JavaScript', 'Java', 'Rust', 'Dart', 'SQL']

export function ToolboxSection() {
  return (
    <section id="toolbox" className="scroll-mt-20 px-4 pt-24 sm:px-6 md:px-16">
      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow">Toolbox</p>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            What I use, and where I’ve used it
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
            No skill bars. Every tool here comes with the project it was used in.
          </p>
          <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted-foreground">
            <span className="text-foreground">Languages:</span>
            {languages.map((language) => (
              <span key={language}>{language}</span>
            ))}
          </p>
        </motion.div>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {layers.map((layer, index) => (
            <motion.article
              key={layer.title}
              className="card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <div className="flex items-center gap-2">
                <layer.icon className="size-4 text-indigo-accent" />
                <h3 className="text-base font-semibold text-foreground">{layer.title}</h3>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{layer.summary}</p>
              <dl className="mt-4 divide-y divide-border border-t border-border">
                {layer.tools.map((tool) => (
                  <div key={tool.name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5 py-2">
                    <dt className="text-sm font-medium text-foreground">{tool.name}</dt>
                    <dd className="font-mono text-xs text-muted-foreground">{tool.usedIn}</dd>
                  </div>
                ))}
              </dl>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
