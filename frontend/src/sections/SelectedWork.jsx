import Container from '../components/common/Container'
import SectionHeader from '../components/common/SectionHeader'
import MagneticButton from '../components/ui/MagneticButton'
import ProjectCard from '../components/ui/ProjectCard'
import { PROJECTS } from '../data/projects'

export default function SelectedWork() {
  const featuredProjects = PROJECTS.filter((project) => project.featured)

  return (
    <section aria-labelledby="selected-work-heading" className="py-14 sm:py-20 lg:py-24">
      <Container>
        <div data-gsap-reveal>
          <SectionHeader
            index="01"
            eyebrow="Selected Work"
            title="Crafted for impact,"
            serifAccent="built to endure."
            description="A curated selection of flagship digital products, editorial websites, and interactive design systems."
            action={
              <MagneticButton to="/work" variant="secondary" size="md">
                View All Projects ({PROJECTS.length})
              </MagneticButton>
            }
          />
        </div>

        <div
          data-gsap-stagger
          className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-2 lg:gap-7"
        >
          {featuredProjects.map((project) => (
            <div key={project.slug} data-gsap-item>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
