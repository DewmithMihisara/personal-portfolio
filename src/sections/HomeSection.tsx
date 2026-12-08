import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Github, Linkedin } from 'lucide-react'
import { Illustration } from '../components/Illustration'

export function HomeSection() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-28 text-foreground sm:px-6 md:px-16 md:pt-32">
      {/* Faint ink & watercolor scaffolding in the corner */}
      <div className="pointer-events-none absolute -right-32 -top-24 hidden w-[520px] opacity-30 lg:block">
        <Illustration src="home-hero.png" eager alt="" className="w-full" />
      </div>

      <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center gap-12 text-center md:flex-row md:items-center md:gap-16 md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="order-2 flex-1 md:order-1"
        >
          <motion.p
            className="mb-5 flex items-center justify-center gap-3 text-sm text-muted-foreground md:justify-start"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <span aria-hidden className="h-px w-8 bg-indigo-accent" />
            <span>
              <span className="font-medium text-foreground">Full-stack &amp; cloud engineer</span>, based
              in Colombo
            </span>
          </motion.p>

          <motion.h1
            className="font-display text-4xl font-semibold leading-tight tracking-tight text-foreground md:text-5xl lg:text-6xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            Dewmith Mihisara
          </motion.h1>
          <motion.p
            className="mt-4 max-w-xl font-display text-2xl font-medium leading-snug text-foreground md:text-3xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
          >
            I build the whole thing, <span className="text-indigo-accent">and keep it running.</span>
          </motion.p>
          <motion.p
            className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            Browser extensions, APIs, databases, cloud and payments: I take products from the
            first commit to real users, and I build developer tools with opinions.
          </motion.p>
          <motion.p
            className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.6 }}
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            Open to roles &amp; select freelance projects
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center justify-center gap-3 md:justify-start"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <div className="flex items-center gap-3">
            <Link to="/projects" className="btn-solid group whitespace-nowrap hover:text-primary-foreground">
              See the work
              <ArrowUpRight className="ml-2 size-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
            <Link to="/contact" className="btn-outline whitespace-nowrap bg-background">
              Hire me
            </Link>
            </div>

            <div className="flex items-center justify-center gap-3">
              <a
                href="https://www.linkedin.com/in/dewmith-mihisara"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex size-10 items-center justify-center rounded-lg border border-border text-muted-foreground hover:border-indigo-line hover:text-foreground"
              >
                <Linkedin className="size-4" />
              </a>
              <a
                href="https://github.com/dewmithmihisara"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex size-10 items-center justify-center rounded-lg border border-border text-muted-foreground hover:border-indigo-line hover:text-foreground"
              >
                <Github className="size-4" />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="order-1 flex flex-1 justify-center md:order-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <Illustration
            src="/profile-ink.jpg"
            alt="Ink and watercolor portrait of Dewmith Mihisara"
            eager
            width={800}
            height={800}
            className="h-72 w-72 object-contain [mask-image:linear-gradient(to_bottom,black_68%,transparent_98%)] sm:h-80 sm:w-80 md:h-[26rem] md:w-[26rem]"
          />
        </motion.div>
      </div>
    </section>
  )
}
