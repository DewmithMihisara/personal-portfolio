import { useSeo } from '../seo/useSeo'
import { pageMeta } from '../seo/site'
import { PageHeader } from '../components/PageHeader'
import { AboutSection } from '../sections/AboutSection'
import { AcademicSection } from '../sections/AcademicSection'
import { HowIWorkSection } from '../sections/HowIWorkSection'
import { ToolboxSection } from '../sections/ToolboxSection'
import { TrustedVoicesSection } from '../sections/TrustedVoicesSection'

export function AboutPage() {
  useSeo(pageMeta('about'))
  return (
    <>
      <PageHeader
        eyebrow="Profile"
        title="About me"
        description="Why I work across every layer, how I work, the tools I use, and what the people I’ve worked with say."
        illustration="about.png"
      />
      <AboutSection />
      <HowIWorkSection />
      <ToolboxSection />
      <AcademicSection />
      <TrustedVoicesSection />
    </>
  )
}
