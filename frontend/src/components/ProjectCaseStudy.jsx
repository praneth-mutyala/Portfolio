import { TextLink } from './Links'

function ProjectLinks({ liveUrl, githubUrl }) {
  if (!liveUrl && !githubUrl) return null

  return (
    <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm">
      {githubUrl && (
        <TextLink href={githubUrl} external className="inline-flex min-h-11 items-center">
          Source code
        </TextLink>
      )}
      {liveUrl && (
        <TextLink href={liveUrl} external className="inline-flex min-h-11 items-center">
          Live demo
        </TextLink>
      )}
    </div>
  )
}

function ProjectScreenshot({ title, image, imageAlt, className }) {
  return (
    <div className={`aspect-[4/3] w-full min-w-0 overflow-hidden rounded-[2px] border border-line bg-surface ${className}`}>
      {image ? (
        <img
          src={image}
          alt={imageAlt || `${title} application screenshot`}
          loading="lazy"
          className="h-full w-full object-contain"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center text-muted">
          <svg aria-hidden="true" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="1.5" />
            <circle cx="8" cy="8" r="1.5" />
            <path d="m3 17 5-5 4 4 4-6 5 7" />
          </svg>
          <p className="text-[0.8125rem]">Application screenshot placeholder</p>
        </div>
      )}
    </div>
  )
}

// Images lead in the DOM at every size; only desktop reverses even-numbered rows.
function ProjectCaseStudy({ project, number }) {
  const { id, category, title, description, stack, attribution, liveUrl, githubUrl, image, imageAlt } = project
  const titleId = `project-${id}-title`
  const reversed = number % 2 === 0

  return (
    <article aria-labelledby={titleId} className="reveal grid items-center gap-7 py-9 md:py-12 lg:grid-cols-2 lg:gap-12">
      <ProjectScreenshot title={title} image={image} imageAlt={imageAlt} className={reversed ? 'lg:order-2' : ''} />

      <div className={`min-w-0 ${reversed ? 'lg:order-1' : ''}`}>
        <p className="flex items-baseline gap-4 text-xs font-medium uppercase leading-relaxed tracking-[0.08em] text-muted">
          <span className="shrink-0 tabular-nums text-accent"><span className="sr-only">Project </span>{String(number).padStart(2, '0')}</span>
          <span>{category}</span>
        </p>
        <h3 id={titleId} className="mt-4 text-[clamp(2rem,3vw+0.5rem,3rem)] font-normal leading-[1.08] tracking-[-0.02em]">
          {title}
        </h3>
        <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-text">{description}</p>

        {stack.length > 0 && (
          <p className="mt-5 text-sm leading-relaxed text-muted">
            <span className="sr-only">Technologies: </span>{stack.join(' · ')}
          </p>
        )}

        {attribution && <p className="mt-5 max-w-[62ch] text-sm leading-relaxed text-muted">{attribution}</p>}

        <ProjectLinks liveUrl={liveUrl} githubUrl={githubUrl} />
      </div>
    </article>
  )
}

export default ProjectCaseStudy
