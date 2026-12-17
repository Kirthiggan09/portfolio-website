import { profile } from "@/app/portfolio-config";
import { withBase } from "@/lib/site-path";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-name">{profile.name}</p>
          <p className="footer-note">Built to solve real problems, one prototype at a time.</p>
        </div>
        <nav aria-label="Footer" className="footer-nav">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
          <a href={withBase(profile.resumePath)} download>Resume</a>
        </nav>
        <p className="footer-copy">© {year} {profile.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
