import { motion } from 'framer-motion'
import { ArrowRight, Quote } from 'lucide-react'
import { Link } from 'react-router-dom'

type Reason = {
  claim: string
  body: string
  proof: { label: string; to: string }
}

/**
 * The "why me" strip: four claims, each tied to something on the site that
 * proves it. Keep it that way. A claim without a proof link doesn't belong here.
 */
const reasons: Reason[] = [
  {
    claim: 'I don’t hand off halfway.',
    body: 'ResumeLog runs from a Chrome extension, through the API and database, to the cloud and real payments. I built every layer and I own every layer.',
    proof: { label: 'How ResumeLog was built', to: '/blog/resumelog' },
  },
  {
    claim: 'I learn whatever the problem needs.',
    body: 'NestJS, Spring Boot, React, Flutter, Rust, a Chrome extension. I don’t have a favourite stack. I pick the right one for the job, then learn it properly.',
    proof: { label: 'See the range', to: '/projects' },
  },
  {
    claim: 'I build tools people remember.',
    body: 'womm puts "works on my machine" bugs on trial. bin2 makes files that never die. DotSpy went from a spy to an honest tool. Each one has a point of view.',
    proof: { label: 'The tools', to: '/projects' },
  },
  {
    claim: 'I leave teams better than I found them.',
    body: 'I’ve mentored interns through their first real tasks, and the managers I’ve worked with say so in their own words.',
    proof: { label: 'What they say', to: '/about#testimonials' },
  },
]

export function WhyMeSection() {
  return (
    <section className="px-4 pt-8 sm:px-6 md:px-16">
      <div className="mx-auto w-full max-w-5xl">
        <p className="eyebrow">Why me</p>
        <h2 className="mt-4 max-w-2xl font-display text-2xl font-semibold leading-tight sm:text-3xl">
          A generalist on purpose: one person who can carry an idea across every layer.
        </h2>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {reasons.map((reason, index) => (
            <motion.article
              key={reason.claim}
              className="card flex flex-col"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <span className="tag">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-foreground">
                {reason.claim}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{reason.body}</p>
              <Link
                to={reason.proof.to}
                className="group mt-auto inline-flex items-center gap-1 self-start pt-4 text-sm font-medium text-indigo-accent"
              >
                {reason.proof.label}
                <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </motion.article>
          ))}
        </div>

        <motion.figure
          className="mt-6 border-l-2 border-indigo-line pl-5"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
        >
          <Quote className="size-4 text-indigo-accent" />
          <blockquote className="mt-2 max-w-3xl text-base leading-relaxed text-foreground">
            What I like most is that he doesn’t give up easily — he keeps trying until he finds the
            right solution.
          </blockquote>
          <figcaption className="mt-3 font-mono text-xs text-muted-foreground">
            Malan Amarasinghe · Senior Software Engineer (Android) at aeturnum
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
