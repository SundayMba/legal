import { Link } from "react-router-dom";
import { Mail, ArrowRight } from "lucide-react";
import { team, brand } from "../data/site";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import CtaBand from "../components/CtaBand";

export default function Team() {
  return (
    <>
      <PageHero
        eyebrow="Our People"
        title="The advocates and advisers behind every result."
        intro="Our strength is our people — senior practitioners who combine technical mastery with the judgement that only experience earns."
        crumbs={["Our People"]}
      />

      <section className="section">
        <div className="container container--wide">
          <div className="team-grid">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={(i % 3) * 80}>
                <article className="member member--full">
                  <div className="member__photo">
                    {m.photo ? (
                      <img src={m.photo} alt={m.name} loading="lazy" />
                    ) : (
                      <span className="member__initials">{m.initials}</span>
                    )}
                  </div>
                  <div className="member__body">
                    <span className="member__focus">{m.focus}</span>
                    <h3 className="member__name">{m.name}</h3>
                    <p className="member__role">{m.role}</p>
                    <p className="member__bio">{m.bio}</p>
                    <a
                      href={brand.emailHref}
                      className="member__contact"
                      aria-label={`Email ${m.name}`}
                    >
                      <Mail size={15} /> Contact
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Careers note */}
      <section className="section--ink section join">
        <div className="container container--wide join__inner">
          <Reveal>
            <span className="eyebrow eyebrow--light">Build your career with us</span>
            <h2 className="h-section" style={{ color: "var(--on-dark)" }}>
              We are always seeking exceptional legal minds.
            </h2>
            <p className="lead">
              If you are driven by rigour, integrity and the pursuit of mastery, we would like to
              hear from you. We invest deeply in the practitioners who join us.
            </p>
            <Link to="/contact" className="btn btn--gold">
              Get in touch <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
