import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

/** Slim, elegant hero for interior pages. */
export default function PageHero({ eyebrow, title, intro, crumbs = [] }) {
  return (
    <section className="pagehero">
      <div className="pagehero__glow" aria-hidden="true" />
      <div className="container container--wide pagehero__inner">
        <nav className="crumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c} className="crumbs__item">
              <ChevronRight size={13} /> {c}
            </span>
          ))}
        </nav>
        {eyebrow && <span className="eyebrow eyebrow--light">{eyebrow}</span>}
        <h1 className="pagehero__title display">{title}</h1>
        {intro && <p className="pagehero__intro lead">{intro}</p>}
      </div>
    </section>
  );
}
