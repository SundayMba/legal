import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { practiceAreas } from "../data/site";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import CtaBand from "../components/CtaBand";

const processSteps = [
  { n: "01", title: "Listen & assess", text: "We begin by understanding your objective and the full context — commercial, legal and personal." },
  { n: "02", title: "Strategy & advice", text: "We set out the options with candour, recommend a path, and agree the plan before we act." },
  { n: "03", title: "Execute with rigour", text: "Partner-led teams drive the matter forward, preparing as if every issue will be contested." },
  { n: "04", title: "Resolve & protect", text: "We secure the outcome and put safeguards in place to protect your position going forward." },
];

export default function Practice() {
  return (
    <>
      <PageHero
        eyebrow="Practice Areas"
        title="Full-service counsel, delivered with depth."
        intro="Nine specialised practice groups work in concert — so whatever the question, you have a single firm with the range and the focus to answer it."
        crumbs={["Practice Areas"]}
      />

      <section className="section">
        <div className="container container--wide">
          <div className="pa-grid pa-grid--full">
            {practiceAreas.map((pa, i) => {
              const Icon = pa.icon;
              return (
                <Reveal key={pa.slug} delay={(i % 3) * 80}>
                  <article className="pa-card pa-card--detail">
                    <span className="pa-card__icon">
                      <Icon size={26} strokeWidth={1.4} />
                    </span>
                    <h3 className="pa-card__title">{pa.title}</h3>
                    <p className="pa-card__text">{pa.summary}</p>
                    <ul className="pa-card__points">
                      {pa.points.map((p) => (
                        <li key={p}>
                          <Check size={15} /> {p}
                        </li>
                      ))}
                    </ul>
                    <Link to="/contact" className="pa-card__more">
                      Discuss this area <ArrowRight size={15} />
                    </Link>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="section section--cream">
        <div className="container container--wide">
          <Reveal className="center sec-head--center">
            <span className="eyebrow eyebrow--center">How we work</span>
            <h2 className="h-section">A disciplined approach, from instruction to outcome.</h2>
          </Reveal>
          <div className="process">
            {processSteps.map((s, i) => (
              <Reveal key={s.n} className="process__step" delay={i * 80}>
                <span className="process__n">{s.n}</span>
                <h3 className="process__title">{s.title}</h3>
                <p className="process__text">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
