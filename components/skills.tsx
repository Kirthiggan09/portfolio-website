import { skillGroups, strengths } from "@/app/portfolio-config";
import { SectionHeading } from "@/components/section-heading";

export function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading index="02" label="Skills" title="Technical toolkit.">
          Grouped by how I use them. Only tools and technologies from my resume and project work are listed.
        </SectionHeading>

        <div className="skill-grid">
          {skillGroups.map((group, i) => (
            <article key={group.title} className="skill-card">
              <p className="skill-number">0{i + 1}</p>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="strengths">
          <h3 className="strengths-title">Strengths</h3>
          <ul className="strengths-list">
            {strengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
