import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Phone, Mail, Menu, X, ArrowRight } from "lucide-react";
import { brand, nav } from "../data/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation
  useEffect(() => setOpen(false), [location.pathname]);

  // Lock body scroll when the drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`nav ${scrolled ? "nav--solid" : ""}`}>
      <div className="nav__topbar">
        <div className="container container--wide nav__topbar-inner">
          <span className="nav__estd">Est. {brand.established} · Abuja</span>
          <div className="nav__topbar-links">
            <a href={brand.phoneHref}>
              <Phone size={14} /> {brand.phone}
            </a>
            <a href={brand.emailHref}>
              <Mail size={14} /> {brand.email}
            </a>
          </div>
        </div>
      </div>

      <div className="container container--wide nav__bar">
        <Link to="/" className="brand" aria-label={`${brand.name} home`}>
          <span className="brand__mark">
            <img src={brand.logo} alt="" />
          </span>
          <span className="brand__text">
            <span className="brand__name">{brand.name}</span>
            <span className="brand__tag">{brand.tagline}</span>
          </span>
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) => `nav__link ${isActive ? "is-active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link to="/contact" className="btn btn--gold nav__cta">
          Book a consultation <ArrowRight size={16} />
        </Link>

        <button
          className="nav__toggle"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div className={`drawer ${open ? "drawer--open" : ""}`} role="dialog" aria-modal="true">
        <nav className="drawer__links" aria-label="Mobile">
          {nav.map((item, i) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) => `drawer__link ${isActive ? "is-active" : ""}`}
              style={{ transitionDelay: `${0.06 * i + 0.05}s` }}
            >
              <span className="drawer__idx">0{i + 1}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="drawer__footer">
          <Link to="/contact" className="btn btn--gold">
            Book a consultation <ArrowRight size={16} />
          </Link>
          <a href={brand.phoneHref} className="drawer__contact">
            <Phone size={15} /> {brand.phone}
          </a>
          <a href={brand.emailHref} className="drawer__contact">
            <Mail size={15} /> {brand.email}
          </a>
        </div>
      </div>
      {open && <div className="drawer__scrim" onClick={() => setOpen(false)} />}
    </header>
  );
}
