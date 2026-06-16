import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="section notfound">
      <div className="container">
        <span className="eyebrow eyebrow--center" style={{ justifyContent: "center" }}>
          Error 404
        </span>
        <h1 className="notfound__code">Page not found</h1>
        <p className="lead mx-auto" style={{ textAlign: "center" }}>
          The page you are looking for may have been moved or no longer exists.
        </p>
        <Link to="/" className="btn btn--ink">
          <ArrowLeft size={16} /> Back to home
        </Link>
      </div>
    </section>
  );
}
