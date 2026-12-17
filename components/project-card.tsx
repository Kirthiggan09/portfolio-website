import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/app/portfolio-config";
import { Placeholder } from "@/components/placeholder";

const coverTones = ["cover-amber", "cover-teal", "cover-rose"] as const;

export function ProjectCover({ project, index, showTitle = false }: { project: Project; index: number; showTitle?: boolean }) {
  const tone = coverTones[index % coverTones.length];
  return (
    <div className={`project-cover ${tone}`}>
      {project.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.image} alt={`${project.title} preview`} loading="lazy" className="project-image" />
      ) : (
        <>
          <span className="cover-number" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          {showTitle ? <span className="cover-title">{project.title}</span> : null}
        </>
      )}
    </div>
  );
}

export function FeaturedProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <article className="project-card">
      <Link href={`/projects/${project.slug}`} className="project-card-link" aria-label={`View case study: ${project.title}`}>
        <ProjectCover project={project} index={index} />
      </Link>
      <div className="project-body">
        <p className="project-kicker">{project.kicker}</p>
        <h3 className="project-title">{project.title}</h3>
        {project.highlight ? <p className="badge">{project.highlight}</p> : null}
        <p className="project-summary">{project.summary}</p>
        <ul className="chips" aria-label="Technologies used">
          {project.tech.map((item) => (
            <li key={item}>{item.startsWith("TODO") ? <Placeholder text={item} /> : item}</li>
          ))}
        </ul>
        <Link href={`/projects/${project.slug}`} className="card-link">
          View case study
          <ArrowUpRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export function CompactProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <article className="more-row">
      <span className="more-index">{String(index + 1).padStart(2, "0")}</span>
      <div>
        <h3 className="more-title">
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>
        <p className="project-kicker">{project.kicker}</p>
      </div>
      <p className="more-summary">
        {project.summary.startsWith("TODO") ? <Placeholder text={project.summary} /> : project.summary}
      </p>
      <Link href={`/projects/${project.slug}`} className="more-link" aria-label={`View case study: ${project.title}`}>
        <ArrowUpRight size={20} aria-hidden="true" />
      </Link>
    </article>
  );
}
