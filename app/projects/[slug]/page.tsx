import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/brand-icons";
import { projects } from "@/app/portfolio-config";
import { Placeholder } from "@/components/placeholder";
import { ProjectCover } from "@/components/project-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project not found" };
  return {
    title: `${project.title} | Kirthiggan Saravanan`,
    description: project.summary,
  };
}

const isPlaceholder = (text: string) => text.startsWith("TODO");

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const project = projects[index];
  const pending = project.todo ?? [];

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <SiteHeader />
      <main id="main" className="case-study">
        <div className="container">
          <Link href="/#projects" className="back-link">
            <ArrowLeft size={18} aria-hidden="true" />
            All projects
          </Link>

          <header className="case-head">
            <p className="eyebrow">
              <span className="eyebrow-index">{String(index + 1).padStart(2, "0")}</span>
              {project.kicker}
            </p>
            <h1>{project.title}</h1>
            <p className="case-summary">
              {isPlaceholder(project.summary) ? <Placeholder text={project.summary} /> : project.summary}
            </p>
            {project.highlight ? <p className="badge">{project.highlight}</p> : null}
          </header>

          <div className="case-visual">
            <ProjectCover project={project} index={index} showTitle />
          </div>

          <div className="case-grid">
            <section>
              <h2 className="case-h">The problem</h2>
              <p>{isPlaceholder(project.problem) ? <Placeholder text={project.problem} /> : project.problem}</p>
            </section>
            <section>
              <h2 className="case-h">My role</h2>
              <p>{isPlaceholder(project.role) ? <Placeholder text={project.role} /> : project.role}</p>
            </section>
          </div>

          <section className="case-block">
            <h2 className="case-h">Key features</h2>
            <ul className="feature-list">
              {project.features.map((feature) => (
                <li key={feature}>{isPlaceholder(feature) ? <Placeholder text={feature} /> : feature}</li>
              ))}
            </ul>
          </section>

          <section className="case-block">
            <h2 className="case-h">Technologies</h2>
            <ul className="chips">
              {project.tech.map((item) => (
                <li key={item}>{isPlaceholder(item) ? <Placeholder text={item} /> : item}</li>
              ))}
            </ul>
          </section>

          <section className="case-block">
            <h2 className="case-h">Links</h2>
            <div className="cta-row">
              {project.repo ? (
                <a href={project.repo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <GithubIcon className="btn-icon" />
                  Source code
                </a>
              ) : null}
              {project.demo ? (
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Live demo
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              ) : null}
              {!project.repo && !project.demo ? (
                <p className="muted-note">No public repository or live demo is linked for this project yet.</p>
              ) : null}
            </div>
          </section>

          {pending.length > 0 ? (
            <aside className="pending-box" aria-label="Details still to be added">
              <p className="pending-title">Details still to be added</p>
              <ul>
                {pending.map((item) => (
                  <li key={item}>{item.replace(/^TODO:?\s*/, "")}</li>
                ))}
              </ul>
            </aside>
          ) : null}

          <nav className="case-pager" aria-label="Other projects">
            {projects.map((p, i) =>
              p.slug === slug ? null : (
                <Link key={p.slug} href={`/projects/${p.slug}`} className="pager-link">
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  {p.title}
                </Link>
              ),
            )}
          </nav>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
