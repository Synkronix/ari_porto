import { projects, site } from '../data/portfolio';
import { ProjectCard } from './ProjectCard';
import { SectionHeader } from './ui/SectionHeader';

export function ProjectsSection() {
  return (
    <section id="work" className="container-page section-y" aria-labelledby="projects-title">
      <SectionHeader
        id="projects-title"
        eyebrow={site.projects.eyebrow}
        title={site.projects.title}
        description={site.projects.description}
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
