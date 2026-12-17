import { ArrowRight, Download, Mail } from "lucide-react";
import { profile } from "@/app/portfolio-config";
import { withBase } from "@/lib/site-path";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { HeroPipeline } from "@/components/hero-pipeline";

export function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow rise" style={{ "--d": "0ms" } as React.CSSProperties}>
            Aspiring AI engineer · Final-year AI student, UTM
          </p>
          <h1 id="hero-title" className="rise" style={{ "--d": "80ms" } as React.CSSProperties}>
            {profile.name}
          </h1>
          <p className="hero-headline rise" style={{ "--d": "160ms" } as React.CSSProperties}>
            {profile.headline}
          </p>
          <p className="hero-intro rise" style={{ "--d": "240ms" } as React.CSSProperties}>
            {profile.intro}
          </p>

          <div className="cta-row rise" style={{ "--d": "320ms" } as React.CSSProperties}>
            <a href="#projects" className="btn btn-primary">
              Explore projects
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={withBase(profile.resumePath)} download className="btn btn-ghost">
              <Download size={18} aria-hidden="true" />
              Download resume
            </a>
          </div>

          <ul className="social-row rise" aria-label="Profiles" style={{ "--d": "400ms" } as React.CSSProperties}>
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="social-link">
                <GithubIcon className="social-icon" />
                GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="social-link">
                <LinkedinIcon className="social-icon" />
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} className="social-link">
                <Mail size={18} aria-hidden="true" />
                Email
              </a>
            </li>
          </ul>

          <ul className="focus-tags rise" aria-label="Focus areas" style={{ "--d": "480ms" } as React.CSSProperties}>
            {profile.focus.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="rise" style={{ "--d": "260ms" } as React.CSSProperties}>
          <HeroPipeline />
        </div>
      </div>
    </section>
  );
}
