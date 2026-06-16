import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { insights } from "../data/site";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import CtaBand from "../components/CtaBand";

export default function Insights() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(insights.map((p) => p.category)))],
    []
  );
  const [active, setActive] = useState("All");

  const [featured, ...rest] = insights;
  const filtered = active === "All" ? rest : rest.filter((p) => p.category === active);

  return (
    <>
      <PageHero
        eyebrow="Insights & Commentary"
        title="Clear thinking on the law that shapes business."
        intro="Briefings, analysis and practical guidance from across our practice — written for decision-makers, not just lawyers."
        crumbs={["Insights"]}
      />

      {/* Featured */}
      <section className="section section--tight">
        <div className="container container--wide">
          <Reveal>
            <Link to="/insights" className="ins-feature">
              <div className="ins-feature__media">
                <span className="ins-feature__badge">Featured</span>
              </div>
              <div className="ins-feature__body">
                <div className="ins-card__top">
                  <span className="ins-card__cat">{featured.category}</span>
                  <span className="ins-card__date">{featured.date}</span>
                </div>
                <h2 className="ins-feature__title">{featured.title}</h2>
                <p className="ins-feature__excerpt">{featured.excerpt}</p>
                <span className="tlink">
                  Read the briefing <ArrowRight size={15} />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Filter + grid */}
      <section className="section section--cream">
        <div className="container container--wide">
          <Reveal className="ins-filters">
            {categories.map((c) => (
              <button
                key={c}
                className={`chip ${active === c ? "chip--active" : ""}`}
                onClick={() => setActive(c)}
              >
                {c}
              </button>
            ))}
          </Reveal>

          <div className="ins-grid">
            {filtered.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 80}>
                <Link to="/insights" className="ins-card ins-card--light">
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

          {filtered.length === 0 && (
            <p className="center muted" style={{ marginTop: "2rem" }}>
              No articles in this category yet.
            </p>
          )}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
