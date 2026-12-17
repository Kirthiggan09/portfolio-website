import { certifications, education } from "@/app/portfolio-config";
import { SectionHeading } from "@/components/section-heading";

export function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading index="05" label="Education" title="Academic path." />

        <ol className="edu-list" aria-label="Education timeline">
          {education.map((item) => (
            <li key={item.title} className="edu-item">
              <p className="edu-period">{item.period}</p>
              <div>
                <h3>{item.title}</h3>
                <p className="edu-place">{item.place}</p>
                <ul className="edu-details">
                  {item.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        <div className="cert-grid">
          <div>
            <h3 className="sub-title">Certifications & training</h3>
            <ul className="cert-list">
              {certifications.map((item) => (
                <li key={item.title}>
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="sub-title">Beyond the classroom</h3>
            <ul className="cert-list">
              <li>
                <strong>President, Tamil Language Club</strong>
                <span>2021 – 2022</span>
              </li>
              <li>
                <strong>Secretary, Kadet Remaja Sekolah</strong>
                <span>2022</span>
              </li>
              <li>
                <strong>MSSD participant</strong>
                <span>Football, futsal, ping pong and athletics · 2016 – 2022</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
