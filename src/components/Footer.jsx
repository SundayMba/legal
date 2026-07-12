import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { brand, nav, practiceAreas } from "../data/site";

export default function Footer() {
  const year = 2026;
  return (
    <footer className="footer">
      <div className="container container--wide">
        <div className="footer__top">
          <div className="footer__brand">
            <span className="brand__mark brand__mark--lg">
              <img src={brand.logo} alt="" />
            </span>
            <h3 className="footer__name">{brand.name}</h3>
            <p className="footer__tag">{brand.tagline}</p>
            <p className="footer__blurb">
              A full-service law firm built on integrity, commercial judgement and relentless
              preparation — counsel for the decisions that matter.
            </p>
            <div className="footer__socials">
              {brand.socials.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label}>
                  {s.label} <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Navigate</h4>
            <ul>
              {nav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__heading">Practice</h4>
            <ul>
              {practiceAreas.slice(0, 6).map((p) => (
                <li key={p.slug}>
                  <Link to="/practice-areas">{p.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col footer__col--contact">
            <h4 className="footer__heading">Get in touch</h4>
            <ul className="footer__contact">
              <li>
                <MapPin size={16} />
                <span>
                  {brand.address.line1}
                  <br />
                  {brand.address.line2}
                </span>
              </li>
              <li>
                <Phone size={16} />
                <a href={brand.phoneHref}>{brand.phone}</a>
              </li>
              <li>
                <Mail size={16} />
                <a href={brand.emailHref}>{brand.email}</a>
              </li>
              <li>
                <Clock size={16} />
                <span>{brand.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {year} {brand.name}. All rights reserved.
          </p>
          <div className="footer__legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Engagement</a>
            <a href="#">Legal Notices</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
