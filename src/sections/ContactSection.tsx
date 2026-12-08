import { motion } from 'framer-motion'
import { Github, Linkedin, Loader2, Mail, MapPin, Send } from 'lucide-react'
import { useState, type FormEvent } from 'react'

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error'

const INQUIRY_TYPES = [
  { value: 'role', label: 'A role', placeholder: 'The role, the team, and where you found me…' },
  { value: 'project', label: 'A project', placeholder: 'What you want built, rough timeline and budget…' },
  { value: 'other', label: 'Something else', placeholder: 'Say hello, ask a question…' },
] as const

type InquiryType = (typeof INQUIRY_TYPES)[number]['value']

export function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [inquiry, setInquiry] = useState<InquiryType>('role')
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (field: keyof typeof formData) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: event.target.value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus('submitting')
    setErrorMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, type: inquiry }),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(data.error || 'Failed to send message. Please try again later.')
      }

      setStatus('success')
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      setStatus('error')
      setErrorMessage(error instanceof Error ? error.message : 'Something went wrong.')
    }
  }

  return (
    <section className="px-4 pt-14 sm:px-6 md:px-16">
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-12 md:flex-row md:items-stretch">
        <motion.div
          className="card flex flex-1 flex-col justify-between gap-10"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <p className="eyebrow">Get in touch</p>
            <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
              Two ways I can help
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-muted-foreground">
              <p>
                <span className="font-medium text-foreground">Hiring?</span> You get one engineer
                who can work on the extension, the API, the database and the cloud, and who
                learns whatever the stack needs.
              </p>
              <p>
                <span className="font-medium text-foreground">Building something?</span> I take
                an idea to a working product with real users and payments, and I tell you
                honestly what to leave out of version one.
              </p>
            </div>
          </div>

          <div className="space-y-1 border-t border-border pt-4">
            <a
              className="flex items-center gap-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              href="mailto:mihisaralokuhewage@gmail.com"
            >
              <span className="flex size-9 items-center justify-center rounded-lg border border-border">
                <Mail className="size-4" />
              </span>
              mihisaralokuhewage@gmail.com
            </a>
            <a
              className="flex items-center gap-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              href="https://www.linkedin.com/in/dewmith-mihisara/"
              target="_blank"
              rel="noreferrer"
            >
              <span className="flex size-9 items-center justify-center rounded-lg border border-border">
                <Linkedin className="size-4" />
              </span>
              linkedin.com/in/dewmith-mihisara
            </a>
            <a
              className="flex items-center gap-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              href="https://github.com/dewmithmihisara"
              target="_blank"
              rel="noreferrer"
            >
              <span className="flex size-9 items-center justify-center rounded-lg border border-border">
                <Github className="size-4" />
              </span>
              github.com/dewmithmihisara
            </a>
            <div className="flex items-center gap-3 py-2 text-sm font-medium text-muted-foreground">
              <span className="flex size-9 items-center justify-center rounded-lg border border-border">
                <MapPin className="size-4" />
              </span>
              Colombo, Sri Lanka
            </div>
          </div>
        </motion.div>

        <motion.div
          className="card flex flex-1 flex-col justify-center"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <form className="space-y-5" onSubmit={handleSubmit}>
            <fieldset className="space-y-2">
              <legend className="text-sm font-medium text-muted-foreground">I’m getting in touch about</legend>
              <div className="flex flex-wrap gap-2">
                {INQUIRY_TYPES.map((option) => {
                  const active = option.value === inquiry
                  return (
                    <button
                      key={option.value}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setInquiry(option.value)}
                      className={[
                        'rounded-md border px-3 py-1.5 font-mono text-xs transition-colors',
                        active
                          ? 'border-indigo-line bg-indigo-soft text-indigo-accent'
                          : 'border-border text-muted-foreground hover:text-foreground',
                      ].join(' ')}
                    >
                      {option.label}
                    </button>
                  )
                })}
              </div>
            </fieldset>
            <div className="space-y-2">
              <label htmlFor="contact-name" className="text-sm font-medium text-muted-foreground">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                placeholder="Enter your name"
                required
                value={formData.name}
                onChange={handleChange('name')}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground transition focus:border-foreground focus:outline-none"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="contact-email" className="text-sm font-medium text-muted-foreground">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder="name@example.com"
                required
                value={formData.email}
                onChange={handleChange('email')}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground transition focus:border-foreground focus:outline-none"
              />
            </div>
            <div className="space-y-2">
              <label htmlFor="contact-message" className="text-sm font-medium text-muted-foreground">
                Message
              </label>
              <textarea
                id="contact-message"
                placeholder={INQUIRY_TYPES.find((option) => option.value === inquiry)?.placeholder}
                rows={4}
                required
                value={formData.message}
                onChange={handleChange('message')}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground transition focus:border-foreground focus:outline-none"
              />
            </div>
            <button type="submit" disabled={status === 'submitting'} className="btn-solid group gap-2 disabled:opacity-60">
              {status === 'submitting' ? (
                <>
                  Sending...
                  <Loader2 className="size-4 animate-spin" />
                </>
              ) : (
                <>
                  Send message
                  <Send className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
                </>
              )}
            </button>
            {status === 'success' && (
              <p className="text-sm font-medium text-emerald-500">
                Thanks for reaching out! I&apos;ll get back to you soon.
              </p>
            )}
            {status === 'error' && (
              <p className="text-sm font-medium text-red-500">{errorMessage}</p>
            )}
          </form>
        </motion.div>
      </div>
      <footer className="mt-10 border-t border-border">
        <div className="mx-auto w-full max-w-5xl px-0 py-6 text-xs text-muted-foreground sm:text-sm">
          <span>© 2026 Dewmith Mihisara. All rights reserved.</span>
        </div>
      </footer>
    </section>
  )
}
