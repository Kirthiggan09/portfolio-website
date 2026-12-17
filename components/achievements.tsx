import { achievements } from "@/app/portfolio-config";
import { SectionHeading } from "@/components/section-heading";

export function Achievements() {
  return (
    <section id="achievements" className="section" aria-labelledby="achievements-title">
      <div className="container achievements-grid">
        <div className="sticky-col">
          <SectionHeading index="04" label="Achievements" title="Recognition along the way." />
        </div>
        <ol className="timeline" aria-label="Achievements">
          {achievements.map((item) => (
            <li key={item.title} className={`timeline-item tone-${item.tone}`}>
              {item.date ? <p className="timeline-date">{item.date}</p> : null}
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
