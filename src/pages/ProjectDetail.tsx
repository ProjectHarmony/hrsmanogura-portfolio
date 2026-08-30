import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import { Container } from '../components/Container'
import { Button, LinkButton } from '../components/Button'
import { NotFound } from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>()
  const project = projects.find((p) => p.slug === slug)

  if (!project) {
    return <NotFound />
  }

  return (
    <article className="py-16">
      <Container className="max-w-3xl">
        <Link to="/#projects" className="text-sm text-(--color-accent) hover:underline">
          ← Back to projects
        </Link>

        <h1 className="mt-4 text-3xl font-bold text-(--color-text) sm:text-4xl">
          {project.name}
        </h1>
        <p className="mt-3 text-lg text-(--color-text-muted)">{project.shortDescription}</p>

        <img
          src={project.image}
          alt={project.imageAlt}
          width={800}
          height={450}
          loading="eager"
          decoding="async"
          className="mt-8 aspect-video w-full rounded-lg border border-(--color-border) object-cover"
        />

        <div className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-(--color-border) px-2.5 py-1 font-mono text-xs text-(--color-text-muted)"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-10 space-y-8">
          <Section title="Problem" body={project.problem} />
          <Section title="My role" body={project.role} />
          <Section title="Solution" body={project.solution} />

          <div>
            <h2 className="mb-2 text-xl font-semibold text-(--color-text)">Key features</h2>
            <ul className="list-disc space-y-1.5 pl-5 text-(--color-text-muted)">
              {project.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          </div>

          <Section title="Performance & accessibility considerations" body={project.considerations} />
          <Section title="Challenges" body={project.challenges} />
          <Section title="What I learned" body={project.learnings} />
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          {project.liveUrl && (
            <LinkButton href={project.liveUrl} target="_blank" rel="noreferrer" variant="primary">
              Live demo
            </LinkButton>
          )}
          {project.githubUrl && (
            <LinkButton href={project.githubUrl} target="_blank" rel="noreferrer" variant="secondary">
              View on GitHub
            </LinkButton>
          )}
          <Link to="/#contact">
            <Button variant="secondary">Ask me about this</Button>
          </Link>
        </div>
      </Container>
    </article>
  )
}

function Section({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h2 className="mb-2 text-xl font-semibold text-(--color-text)">{title}</h2>
      <p className="text-(--color-text-muted)">{body}</p>
    </div>
  )
}
