import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Quote } from 'lucide-react';
import {
  brand,
  stats,
  practiceAreas,
  values,
  team,
  testimonials,
  insights,
  accolades,
  heroSlides,
} from '../data/site';
import Reveal from '../components/Reveal';
import CtaBand from '../components/CtaBand';

export default function Home() {
  return (
    <>
      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="hero__media" aria-hidden="true">
          {heroSlides.map((slide, i) => (
            <div
              key={slide.src}
              className="hero__slide"
              style={{
                backgroundImage: `url(${slide.src})`,
                animationDelay: `${i * 6}s`,
              }}
            />
          ))}
        </div>
        <div className="hero__bg" aria-hidden="true">
          <div className="hero__grid" />
          <div className="hero__glow" />
        </div>
        <div className="container container--wide hero__inner">
          <div className="hero__content">
            <span className="eyebrow eyebrow--light reveal is-visible">
              {brand.tagline}
            </span>
            <h1 className="hero__title">
              Principled counsel for the
              <em> decisions that define</em> your future.
            </h1>
            <p className="hero__lead">
              {brand.name} is a full-service firm of advocates and advisers. For
              over three decades we have represented enterprises, institutions
              and individuals through their most consequential matters — with
              rigour, discretion and resolve.
            </p>
            <div className="hero__actions">
              <Link to="/contact" className="btn btn--gold">
                Book a consultation <ArrowRight size={16} />
              </Link>
              <Link to="/practice-areas" className="btn btn--ghost-light">
                Explore our practice
              </Link>
            </div>
            <div className="hero__accolades">
              {accolades.map((a) => (
                <span key={a}>{a}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="hero__stats">
          <div className="container container--wide hero__stats-inner">
            {stats.map((s) => (
              <div className="hero__stat" key={s.label}>
                <span className="hero__stat-value">{s.value}</span>
                <span className="hero__stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FIRM STATEMENT ============ */}
      <section className="section intro">
        <div className="container container--wide intro__grid">
          <Reveal className="intro__left">
            <span className="eyebrow">The Firm</span>
            <h2 className="h-section">
              A practice defined by judgement, not just precedent.
            </h2>
          </Reveal>
          <Reveal className="intro__right" delay={120}>
            <p className="lead">
              Founded in {brand.established}, {brand.name} has grown from an
              Abuja litigation chambers into one of the region's most respected
              full-service firms.
            </p>
            <p className="muted">
              Our clients return to us not only for technical mastery, but for
              clarity under pressure. We translate complex legal questions into
              decisive commercial advice - and we stand with our clients from
              first instruction through to resolution.
            </p>
            <Link to="/about" className="tlink">
              More about us <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ============ PRACTICE AREAS ============ */}
      <section className="section section--cream practice">
        <div className="container container--wide">
          <Reveal className="sec-head">
            <span className="eyebrow">Practice Areas</span>
            <div className="sec-head__row">
              <h2 className="h-section">
                Counsel across every discipline that matters.
              </h2>
              <Link to="/practice-areas" className="tlink sec-head__link">
                View all areas <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <div className="pa-grid">
            {practiceAreas.slice(0, 6).map((pa, i) => {
              const Icon = pa.icon;
              return (
                <Reveal key={pa.slug} delay={(i % 3) * 90}>
                  <Link to="/practice-areas" className="pa-card">
                    <span className="pa-card__icon">
                      <Icon size={26} strokeWidth={1.4} />
                    </span>
                    <h3 className="pa-card__title">{pa.title}</h3>
                    <p className="pa-card__text">{pa.summary}</p>
                    <span className="pa-card__more">
                      Learn more <ArrowUpRight size={16} />
                    </span>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ VALUES / WHY US ============ */}
      <section className="section--ink section values">
        <div className="container container--wide values__grid">
          <Reveal className="values__intro">
            <span className="eyebrow eyebrow--light">
              Why clients choose us
            </span>
            <h2 className="h-section" style={{ color: 'var(--on-dark)' }}>
              The standards we are unwilling to compromise.
            </h2>
            <p className="lead">
              Reputations are built over decades and tested in moments. These
              principles govern how we work — on every matter, for every client.
            </p>
            <Link to="/about" className="tlink">
              Our approach <ArrowRight size={15} />
            </Link>
          </Reveal>
          <div className="values__list">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <Reveal key={v.title} className="value" delay={i * 80}>
                  <span className="value__icon">
                    <Icon size={22} strokeWidth={1.5} />
                  </span>
                  <div>
                    <h3 className="value__title">{v.title}</h3>
                    <p className="value__text">{v.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ TEAM PREVIEW ============ */}
      <section className="section team-preview">
        <div className="container container--wide">
          <Reveal className="sec-head">
            <span className="eyebrow">Our People</span>
            <div className="sec-head__row">
              <h2 className="h-section">
                Senior practitioners who lead from the front.
              </h2>
              <Link to="/team" className="tlink sec-head__link">
                Meet the team <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>

          <div className="team-grid team-grid--preview">
            {team.slice(0, 3).map((m, i) => (
              <Reveal key={m.name} delay={i * 90}>
                <Link to="/team" className="member">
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
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="section section--cream testimonials">
        <div className="container container--wide">
          <Reveal className="center sec-head--center">
            <span className="eyebrow eyebrow--center">In their words</span>
            <h2 className="h-section">
              Trusted on the matters that cannot go wrong.
            </h2>
          </Reveal>
          <div className="tst-grid">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} className="tst" delay={i * 90}>
                <Quote className="tst__mark" size={34} />
                <blockquote className="tst__quote">{t.quote}</blockquote>
                <div className="tst__meta">
                  <span className="tst__name">{t.name}</span>
                  <span className="tst__org">{t.org}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ INSIGHTS PREVIEW ============ */}
      <section className="section insights-preview">
        <div className="container container--wide">
          <Reveal className="sec-head">
            <span className="eyebrow">Insights</span>
            <div className="sec-head__row">
              <h2 className="h-section">Perspectives from the practice.</h2>
              <Link to="/insights" className="tlink sec-head__link">
                All insights <ArrowRight size={15} />
              </Link>
            </div>
          </Reveal>
          <div className="ins-grid ins-grid--preview">
            {insights.slice(0, 3).map((post, i) => (
              <Reveal key={post.slug} delay={i * 90}>
                <Link to="/insights" className="ins-card">
                  <div className="ins-card__top">
                    <span className="ins-card__cat">{post.category}</span>
                    <span className="ins-card__date">{post.date}</span>
                  </div>
                  <h3 className="ins-card__title">{post.title}</h3>
                  <p className="ins-card__excerpt">{post.excerpt}</p>
                  <span className="ins-card__foot">
                    <span className="ins-card__read">{post.read}</span>
                    <ArrowUpRight size={17} />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
