import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { brand, milestones, values, stats, accolades } from "../data/site";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import CtaBand from "../components/CtaBand";

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About the firm"
        title="Three decades of standing where it counts."
        intro={`Since ${brand.established}, ${brand.name} has earned a reputation for sound judgement, discretion and an unflinching commitment to our clients' interests.`}
        crumbs={["About"]}
      />

      {/* Story */}
      <section className="section about-story">
        <div className="container container--wide about-story__grid">
          <Reveal className="about-story__media">
            <div className="about-story__frame">
              <img
                className="about-story__logo"
                src={brand.logo}
                alt={`${brand.name} logo`}
              />
              <span className="about-story__estd">Est. {brand.established}</span>
            </div>
          </Reveal>
          <Reveal className="about-story__text" delay={120}>
            <span className="eyebrow">Our story</span>
            <h2 className="h-section">From an Abuja chambers to a full-service firm.</h2>
            <p className="muted">
              {brand.name} began as a litigation chambers with a simple conviction: that careful
              preparation and absolute integrity win the trust of clients and the respect of the
              court. That conviction has never changed.
            </p>
            <p className="muted">
              Today we advise across nine practice groups — from boardroom transactions to
              high-stakes disputes — yet we remain, at heart, a firm of advocates. Every matter is
              led by a senior practitioner, and every client receives the candour that long
              relationships are built on.
            </p>
            <ul className="ticklist">
              <li>
                <Check size={18} /> Partner-led teams on every engagement
              </li>
              <li>
                <Check size={18} /> Sector depth across energy, finance and corporate
              </li>
              <li>
                <Check size={18} /> A litigation pedigree at the heart of the firm
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Stats band */}
      <section className="section--ink statband">
        <div className="container container--wide statband__grid">
          {stats.map((s, i) => (
            <Reveal key={s.label} className="statband__item" delay={i * 70}>
              <span className="statband__value">{s.value}</span>
              <span className="statband__label">{s.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section section--cream">
        <div className="container container--wide">
          <Reveal className="center sec-head--center">
            <span className="eyebrow eyebrow--center">Our principles</span>
            <h2 className="h-section">The values that guide every decision.</h2>
          </Reveal>
          <div className="vcards">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} className="vcard" delay={(i % 2) * 90}>
                  <span className="vcard__icon">
                    <Icon size={24} strokeWidth={1.5} />
                  </span>
                  <h3 className="vcard__title">{v.title}</h3>
                  <p className="vcard__text">{v.text}</p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section timeline-sec">
        <div className="container container--wide">
          <Reveal className="sec-head">
            <span className="eyebrow">Our journey</span>
            <h2 className="h-section">Milestones that shaped the firm.</h2>
          </Reveal>
          <div className="timeline">
            {milestones.map((m, i) => (
              <Reveal key={m.year} className="tl-item" delay={i * 70}>
                <span className="tl-item__year">{m.year}</span>
                <span className="tl-item__dot" />
                <p className="tl-item__text">{m.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Accolades */}
      <section className="section--ink section accolades-sec">
        <div className="container container--wide">
          <Reveal className="center sec-head--center">
            <span className="eyebrow eyebrow--center">Recognition</span>
            <h2 className="h-section" style={{ color: "var(--on-dark)" }}>
              Independently ranked. Consistently recommended.
            </h2>
          </Reveal>
          <div className="accolades">
            {accolades.map((a, i) => (
              <Reveal key={a} className="accolade" delay={i * 70}>
                {a}
              </Reveal>
            ))}
          </div>
          <div className="center" style={{ marginTop: "2.5rem" }}>
            <Link to="/team" className="btn btn--outline">
              Meet our people <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
