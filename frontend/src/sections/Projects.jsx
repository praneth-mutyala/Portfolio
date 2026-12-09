import Container from '../components/Container'
import ProjectCaseStudy from '../components/ProjectCaseStudy'
import { projects } from '../data/projects'

function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <Container>
        <div className="border-t border-line py-[clamp(4rem,7vw,6rem)]">
          <header className="reveal max-w-3xl">
            <p className="text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-muted">Selected projects</p>
            <h2 id="projects-title" className="mt-3 text-[clamp(1.75rem,2vw+1rem,2.5rem)]">Things I've built.</h2>
            <p className="mt-4 max-w-[60ch] text-muted">
              A selection of projects exploring artificial intelligence, machine learning, and software engineering.
            </p>
          </header>

          <div className="mt-10 divide-y divide-line border-t border-line md:mt-12">
            {projects.map((project, index) => (
              <ProjectCaseStudy key={project.id} project={project} number={index + 1} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Projects
