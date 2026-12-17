import { ArrowRight, Download, Mail } from "lucide-react";
import { profile } from "@/app/portfolio-config";
import { withBase } from "@/lib/site-path";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { CopyEmailButton } from "@/components/copy-email-button";
import { SectionHeading } from "@/components/section-heading";

export function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading index="06" label="Contact" title="Let's build something useful." />
        <p className="contact-lead">
          Whether you are a recruiter, a scholarship organisation, or a developer working on something similar, I would be
          glad to hear from you. Email is the fastest way to reach me.
        </p>

        <a href={`mailto:${profile.email}`} className="contact-email">
          {profile.email}
          <ArrowRight size={36} aria-hidden="true" />
        </a>

        <div className="cta-row">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">
            <Mail size={18} aria-hidden="true" />
            Send an email
          </a>
          <CopyEmailButton email={profile.email} />
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <LinkedinIcon className="btn-icon" />
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            <GithubIcon className="btn-icon" />
            GitHub
          </a>
          <a href={withBase(profile.resumePath)} download className="btn btn-ghost">
            <Download size={18} aria-hidden="true" />
            Resume (PDF)
          </a>
        </div>
      </div>
    </section>
  );
}
