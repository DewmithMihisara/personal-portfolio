import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

type Principle = {
  title: string
  body: string
  example: string
  proof: { label: string; to: string }
}

/**
 * Soft skills, shown rather than claimed: every principle points at a real
 * example on the site. Don't add a principle without one.
 */
const principles: Principle[] = [
  {
    title: 'I ask what it’s for before how to build it.',
    body: 'The right question usually makes the code smaller.',
    example:
      'DotSpy started as a tool that logged location, device and email client. Once I asked what I actually needed, I deleted all of that and rebuilt it to answer one question: was this email opened?',
    proof: { label: 'The DotSpy story', to: '/blog/dotspy-email-tracker' },
  },
  {
    title: 'I’m honest about what my work can’t do.',
    body: 'A tool that overclaims gets ignored after its first wrong answer.',
    example:
      'womm’s docs have a section called “What this can’t tell you”. bin2’s architecture doc has one called “Realistic risks”. Writing those down early changed real decisions.',
    proof: { label: 'How womm handles it', to: '/blog/womm' },
  },
  {
    title: 'I write things down.',
    body: 'If I can’t explain a decision clearly, I don’t understand it yet.',
    example:
      'My projects get a write-up: what I built, why, what went wrong and what I’d repeat. It keeps me honest, and it means the next person doesn’t have to guess.',
    proof: { label: 'Read the blog', to: '/blog' },
  },
  {
    title: 'I make the next person faster.',
    body: 'The work isn’t finished if only I can carry it on.',
    example:
      'At HCode I mentored interns through their first real tasks. In womm, known issues are plain YAML rules, so anyone can add one without learning the codebase.',
    proof: { label: 'What my managers say', to: '/about#testimonials' },
  },
]

export function HowIWorkSection() {
  return (
    <section id="how-i-work" className="scroll-mt-20 px-4 pt-24 sm:px-6 md:px-16">
      <div className="mx-auto w-full max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
        >
          <p className="eyebrow">How I work</p>
          <h2 className="mt-5 max-w-2xl font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            Four habits, and where you can see them
          </h2>
        </motion.div>

        <ol className="mt-10 divide-y divide-border border-y border-border">
          {principles.map((principle, index) => (
            <motion.li
              key={principle.title}
              className="grid gap-4 py-8 md:grid-cols-12 md:gap-10"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.06 }}
            >
              <div className="md:col-span-5">
                <span className="tag">{String(index + 1).padStart(2, '0')}</span>
                <h3 className="mt-3 font-display text-xl font-semibold leading-snug text-foreground">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">{principle.body}</p>
              </div>
              <div className="md:col-span-7">
                <p className="text-base leading-relaxed text-foreground">{principle.example}</p>
                <Link
                  to={principle.proof.to}
                  className="group mt-3 inline-flex items-center gap-1 text-sm font-medium text-indigo-accent"
                >
                  {principle.proof.label}
                  <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
