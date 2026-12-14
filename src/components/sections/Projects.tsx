import { portfolio } from '@/data/portfolio';
import { ProjectCard } from '@/components/project/ProjectCard';
import { Section, SectionHeader } from '@/components/ui/SectionHeader';

export function Projects() {
  const { projects } = portfolio;
  return (
    <Section id="projects" className="mt-16 sm:mt-20">
      <SectionHeader id="projects" detail={`팀 프로젝트 ${projects.length}개`} />
      <div className="mt-5 space-y-6">
        {projects.map((project, position) => (
          <ProjectCard key={project.id} project={project} index={position + 1} />
        ))}
      </div>
    </Section>
  );
}
