import { useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, X } from "lucide-react";
import { navigation, site } from "../data/site";
import { publicAsset } from "../utils/publicAsset";

interface MobileNavbarProps {
  open: boolean;
  onClose: () => void;
  light: boolean;
}

export function MobileNavbar({ open, onClose, light }: MobileNavbarProps) {
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (open) firstLink.current?.focus();
  }, [open]);

  return (
    <div className={`mobile-nav-panel ${light ? "mobile-nav-light" : ""} ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <div className="mobile-nav-head">
        <Link to="/" onClick={onClose} aria-label={`${site.name} home`}>
          <img src={publicAsset(`/logo/toziva-horizontal-${light ? "light" : "dark"}.svg`)} alt="" />
        </Link>
        <button type="button" className="mobile-close" aria-label="Close navigation" onClick={onClose}>
          <X size={21} />
        </button>
      </div>
      <nav aria-label="Mobile navigation">
        {navigation.map((item, index) => (
          <NavLink
            key={item.to}
            to={item.to}
            ref={index === 0 ? firstLink : undefined}
            onClick={onClose}
            className={({ isActive }) => `mobile-nav-link ${isActive ? "active" : ""}`}
          >
            <span>{item.label}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </NavLink>
        ))}
        <Link className="button button-gold mobile-talk" to="/contact" onClick={onClose}>
          Let’s talk <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </nav>
    </div>
  );
}
