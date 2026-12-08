import { useSeo } from '../seo/useSeo'
import { pageMeta } from '../seo/site'
import { PageHeader } from '../components/PageHeader'
import { ProjectsSection } from '../sections/ProjectsSection'

export function ProjectsPage() {
  useSeo(pageMeta('projects'))
  return (
    <>
      <PageHeader
        eyebrow="Featured Work"
        title="Proof across the stack."
        description="Products I built end to end, backend and cloud work, and tools with a point of view. Each card says what it proves."
        illustration="projects.png"
      />
      <ProjectsSection />
    </>
  )
}
