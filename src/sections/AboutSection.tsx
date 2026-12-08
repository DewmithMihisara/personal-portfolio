import { motion } from 'framer-motion'

const stats = [
  { label: 'Production projects', value: '18+' },
  { label: 'Clouds in production', value: 'GCP · AWS' },
  { label: 'Layers I work across', value: 'Extension → API → DB → Cloud', wide: true },
]

export function AboutSection() {
  return (
    <section id="about-me" className="scroll-mt-20 px-4 pt-16 sm:px-6 md:px-16">
      <div className="mx-auto w-full max-w-5xl">
        <div className="grid gap-10 md:grid-cols-12 md:gap-14">
          <motion.div
            className="md:col-span-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
          >
            <p className="eyebrow">About Me</p>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
              Generalist by design, not by accident
            </h2>
          </motion.div>

          <motion.div
            className="space-y-6 md:col-span-7 md:col-start-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-lg leading-relaxed text-foreground">
              I’m Dewmith. I like owning a problem from the first sketch to the moment real people
              depend on it, which means I’ve had to get good at every layer in between.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              I trained at IJSE, then learned what production means on teams shipping real
              software: mentoring interns at HCode, and building real-time APIs for live news
              coverage. Now I build my own products and
              tools, like ResumeLog, womm and bin2, and write about what broke along the way.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              I don’t pick a favourite language. I pick whatever the problem needs, then learn it
              properly.
            </p>

            <ul className="grid gap-3 sm:grid-cols-2">
              {stats.map((stat) => (
                <li key={stat.label} className={`card !p-4 ${'wide' in stat && stat.wide ? 'sm:col-span-2' : ''}`}>
                  <span className="eyebrow">{stat.label}</span>
                  <span className="mt-2 block text-xl font-semibold text-foreground">{stat.value}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
