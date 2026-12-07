import React from 'react';
import type { ProjectItem } from '@dave-kav/config';
import ExternalLink from '../ExternalLink';

interface ProjectsSectionProps {
  projects: ProjectItem[];
}

const ProjectsSection = ({ projects }: ProjectsSectionProps) => {
  if (projects.length === 0) return null;

  return (
    <section id="projects" className="home__projects" aria-labelledby="projects-heading">
      <h2 id="projects-heading" className="home__section-label">
        Projects
      </h2>
      <ul className="home__projects-list">
        {projects.map((project) => (
          <li key={project.id} className="home__project">
            <h3>
              {project.repo ? (
                <ExternalLink href={project.repo}>{project.title}</ExternalLink>
              ) : (
                project.title
              )}
            </h3>
            <p>{project.description}</p>
            {project.tech.length > 0 && <p className="home__tech">{project.tech.join(' · ')}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;
