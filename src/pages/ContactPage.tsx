import { useSeo } from '../seo/useSeo'
import { pageMeta } from '../seo/site'
import { PageHeader } from '../components/PageHeader'
import { ContactSection } from '../sections/ContactSection'

export function ContactPage() {
  useSeo(pageMeta('contact'))
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Hiring, or building something?"
        description="I’m open to full-time roles and to select freelance projects. Tell me which, and I usually reply within a day or two."
        illustration="contact.png"
      />
      <ContactSection />
    </>
  )
}
