import { Link } from 'react-router-dom'
import type { ProjectItem } from '../data/types'

export function ProjectCard({ project }: { project: ProjectItem }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-lg border border-(--color-border) bg-(--color-surface) transition-all duration-200 hover:-translate-y-1 hover:border-(--color-accent)/50 hover:shadow-[0_16px_36px_-16px_color-mix(in_srgb,var(--color-accent)_55%,transparent)]">
      {/* Stretched link: the whole card goes straight to the live site. Only
          falls back to the internal case-study page for a project with no
          live demo. */}
      {project.liveUrl ? (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="absolute inset-0 z-0"
          aria-label={`Visit live site: ${project.name}`}
        />
      ) : (
        <Link
          to={`/projects/${project.slug}`}
          className="absolute inset-0 z-0"
          aria-label={`View case study: ${project.name}`}
        />
      )}

      <div className="relative overflow-hidden">
        {/* Below-the-fold card image: lazy-loaded, with explicit dimensions so
            the browser reserves the space and nothing shifts when it loads. */}
        <img
          src={project.image}
          alt={project.imageAlt}
          width={800}
          height={450}
          loading="lazy"
          decoding="async"
          className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="pointer-events-none flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-(--color-text)">{project.name}</h3>
        <p className="mt-2 flex-1 text-sm text-(--color-text-muted)">
          {project.shortDescription}
        </p>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-full border border-(--color-border) px-2.5 py-1 font-mono text-xs text-(--color-text-muted)"
            >
              {tech}
            </li>
          ))}
        </ul>

        <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-(--color-accent)">
          {project.liveUrl ? 'Visit site' : 'Case study'}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
            {project.liveUrl ? '↗' : '→'}
          </span>
        </span>
      </div>
    </article>
  )
}
