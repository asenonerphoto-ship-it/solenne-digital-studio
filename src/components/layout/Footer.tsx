/** Navy site footer: link columns, newsletter signup, social links and legal row. */
import { Link } from "@tanstack/react-router";
import { Instagram } from "lucide-react";
import { footerColumns, legalLinks } from "@/data/navigation";
import { footerCopy, newsletterCopy } from "@/data/site";
import { Logo } from "./Logo";
import { NewsletterForm } from "./NewsletterForm";

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24" className="icon-sm" fill="currentColor" aria-hidden>
      <path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9a7.4 7.4 0 0 0 4.3 1.4V7.3a4.3 4.3 0 0 1-3.2-1.5Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div>
          <Logo className="site-footer__logo" />
          <nav className="footer-nav" aria-label="Footer">
            {footerColumns.map((c) => (
              <section key={c.title}>
                <h3>{c.title}</h3>
                <ul>
                  {c.links.map((l) => <li key={l.label}><Link to={l.to}>{l.label}</Link></li>)}
                </ul>
              </section>
            ))}
          </nav>
        </div>
        <section className="newsletter" aria-labelledby="newsletter-title">
          <h2 id="newsletter-title" className="newsletter__title">{newsletterCopy.title}</h2>
          <p className="newsletter__lead">{newsletterCopy.lead}</p>
          <NewsletterForm />
          <ul className="social-links">
            {footerCopy.social.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                  {s.icon === "instagram" ? <Instagram className="icon-sm" /> : <TikTokIcon />}
                </a>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <div className="site-footer__legal">
        <div className="site-footer__legal-inner">
          <p>© {new Date().getFullYear()} {footerCopy.legal}</p>
          <nav aria-label="Legal">
            <ul>{legalLinks.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
