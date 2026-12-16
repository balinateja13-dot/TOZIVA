import { ArrowUpRight, MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { site } from "../data/site";
import { publicAsset } from "../utils/publicAsset";

const footerLinks = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Industries", to: "/industries" },
  { label: "Venture Studio", to: "/venture-studio" },
  { label: "Insights", to: "/insights" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand-lockup" to="/" aria-label={`${site.name} home`}>
            <img className="brand-full" src={publicAsset("/logo/toziva-horizontal-dark.svg")} alt={site.name} />
          </Link>
          <p>{site.philosophy}</p>
        </div>
        <div className="footer-link-group">
          <span className="footer-label">Explore</span>
          {footerLinks.map(link => <Link key={link.to} to={link.to}>{link.label}</Link>)}
        </div>
        <div className="footer-link-group">
          <span className="footer-label">Connect</span>
          {site.contactEmail && <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>}
          {site.socialLinks.map(link => (
            <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
              {link.label} <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          ))}
          {!site.contactEmail && !site.socialLinks.length && <Link to="/contact">Use the enquiry form</Link>}
        </div>
        <Link className="footer-contact-link" to="/contact">Start a conversation <MoveUpRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <span>{site.tagline}</span>
        <div><Link to="/privacy-policy">Privacy</Link><Link to="/terms">Terms</Link></div>
      </div>
    </footer>
  );
}
