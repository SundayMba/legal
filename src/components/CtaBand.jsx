import { Link } from "react-router-dom";
import { ArrowRight, Phone } from "lucide-react";
import { brand } from "../data/site";
import Reveal from "./Reveal";

export default function CtaBand() {
  return (
    <section className="cta">
      <div className="container container--wide">
        <Reveal className="cta__inner">
          <div className="cta__text">
            <span className="eyebrow eyebrow--light">Speak with counsel</span>
            <h2 className="h-section cta__title">
              When the stakes are high, the first call matters.
            </h2>
            <p className="cta__sub">
              Arrange a confidential consultation with a senior practitioner and get a clear,
              candid view of where you stand.
            </p>
          </div>
          <div className="cta__actions">
            <Link to="/contact" className="btn btn--gold">
              Book a consultation <ArrowRight size={16} />
            </Link>
            <a href={brand.phoneHref} className="btn btn--ghost-light">
              <Phone size={16} /> {brand.phone}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
