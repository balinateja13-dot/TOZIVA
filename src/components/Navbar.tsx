import { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu } from "lucide-react";
import { navigation, site } from "../data/site";
import { publicAsset } from "../utils/publicAsset";
import { MobileNavbar } from "./MobileNavbar";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const light = pathname !== "/" &&
    !pathname.startsWith("/services/") &&
    pathname !== "/venture-studio" &&
    pathname !== "/contact";

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`site-header ${light ? "header-light" : "header-dark"}`}>
        <div className="nav-shell">
          <Link className="brand-lockup" to="/" aria-label={`${site.name} home`} onClick={closeMenu}>
            <img className="brand-full" src={publicAsset(`/logo/toziva-horizontal-${light ? "light" : "dark"}.svg`)} alt={site.name} />
            <img className="brand-compact" src={publicAsset("/logo/toziva-t-monogram.svg")} alt="" aria-hidden="true" />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(item => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
            <Link to="/contact" className="button button-gold nav-talk">Let’s talk <span aria-hidden="true">↗</span></Link>
          </nav>
          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(value => !value)}
          >
            <Menu size={23} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>
      </header>
      <div id="mobile-navigation">
        <MobileNavbar open={menuOpen} onClose={closeMenu} light={light} />
      </div>
    </>
  );
}
