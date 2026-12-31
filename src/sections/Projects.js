import { FiArrowUpRight } from 'react-icons/fi';
import { PROJECTS } from '../content';

export default function Projects() {
  return (
    <section className="wrap section" id="projects">
      <h2>Other projects</h2>
      <div className="projects">
        {PROJECTS.map((project) => (
          <article key={project.name} className={project.image ? 'project' : 'project project-plain'}>
            <div className="project-text">
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <p className="muted">{project.stack}</p>
              {project.live && (
                <a className="text-link" href={project.live} target="_blank" rel="noreferrer">
                  Open {project.name} <FiArrowUpRight aria-hidden="true" />
                </a>
              )}
              {project.demo && <p className="muted demo">Demo login: {project.demo}</p>}
            </div>
            {project.image && (
              <img src={project.image} alt={project.alt} width="1400" height="680" loading="lazy" />
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
