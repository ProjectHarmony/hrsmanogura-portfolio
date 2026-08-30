import { projects } from '../data/projects'
import { Container } from '../components/Container'
import { SectionHeading } from '../components/SectionHeading'
import { ProjectCard } from '../components/ProjectCard'
import { useInViewAnimation } from '../hooks/useInViewAnimation'

export function Projects() {
  const { ref, className } = useInViewAnimation<HTMLElement>()

  return (
    <section
      id="projects"
      ref={ref}
      aria-labelledby="projects-heading"
      className={`border-b border-(--color-border) py-20 ${className}`}
    >
      <Container>
        <SectionHeading eyebrow="Selected work" title="Projects" id="projects-heading" />
        {projects.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <p className="text-(--color-text-muted)">Projects coming soon.</p>
        )}
      </Container>
    </section>
  )
}
