import { projects } from "@/app/portfolio-config";
import { SectionHeading } from "@/components/section-heading";
import { FeaturedProjectCard, CompactProjectRow } from "@/components/project-card";

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const more = projects.filter((p) => !p.featured);
  const moreStart = featured.length;

  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading index="03" label="Projects" title="Selected work.">
          Projects I have designed and built, prioritised by technical depth and results. Each one has a case study with
          the problem, my role and the features.
        </SectionHeading>

        <div className="featured-grid">
          {featured.map((project, i) => (
            <FeaturedProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        <h3 className="more-heading">More work</h3>
        <div className="more-list">
          {more.map((project, i) => (
            <CompactProjectRow key={project.slug} project={project} index={moreStart + i} />
          ))}
        </div>
      </div>
    </section>
  );
}
