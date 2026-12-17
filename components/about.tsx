import { profile } from "@/app/portfolio-config";
import { SectionHeading } from "@/components/section-heading";

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container about-grid">
        <div>
          <SectionHeading index="01" label="About" title="From the classroom to the field." />
        </div>
        <div className="prose">
          <p>
            I started my Bachelor of Artificial Intelligence (Honours) at Universiti Teknologi Malaysia in October 2024,
            after completing Science matriculation at Kelantan Matriculation College with a CGPA of 3.92. I am now in my
            final year, and I am aiming to keep my CGPA at 3.75 or higher.
          </p>
          <p>
            Most of my work sits where software meets the physical world: a leaf photographed in a chilli field, a sensor
            reading from a farm, a rover that has to inspect a block. I care whether a prototype holds up outside the lab.
            My rockmelon leaf disease model was deployed and tested in a real agricultural setting, and CropShield AI was
            built as a full ecosystem rather than a single model.
          </p>
          <p>
            I also enjoy the team side of building things. I led the Tamil Language Club as its President and served as
            Secretary of Kadet Remaja Sekolah, and I have been recognised in national and university-level
            competitions.
          </p>

          <dl className="facts">
            <div>
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
            </div>
            <div>
              <dt>Languages</dt>
              <dd>{profile.languages.join(", ")}</dd>
            </div>
            <div>
              <dt>Scholarship</dt>
              <dd>Maybank Group Scholarship Programme</dd>
            </div>
            <div>
              <dt>Current focus</dt>
              <dd>Computer vision, machine learning and IoT systems</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
