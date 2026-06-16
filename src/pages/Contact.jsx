import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Check, Loader2, AlertCircle } from "lucide-react";
import { brand, practiceAreas } from "../data/site";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";

const FORMSPREE_ENDPOINT = `https://formspree.io/f/${brand.formspreeId}`;

const EMPTY = { name: "", email: "", phone: "", area: "", message: "" };

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | submitting | error
  const [error, setError] = useState("");
  const [form, setForm] = useState(EMPTY);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    setError("");

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          area: form.area || "Not specified",
          message: form.message,
          _subject: `New enquiry from ${form.name} — ${brand.name} website`,
        }),
      });

      if (res.ok) {
        setSent(true);
        setStatus("idle");
        setForm(EMPTY);
      } else {
        const data = await res.json().catch(() => ({}));
        const msg = data?.errors?.map((x) => x.message).join(", ");
        throw new Error(msg || "Your message could not be sent.");
      }
    } catch (err) {
      setStatus("error");
      setError(
        err?.message ||
          "We couldn't reach the server. Please try again, or email us directly."
      );
    }
  };

  const submitting = status === "submitting";

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's discuss your matter."
        intro="Reach out for a confidential, no-obligation consultation. Tell us a little about your situation and the right practitioner will respond promptly."
        crumbs={["Contact"]}
      />

      <section className="section contact">
        <div className="container container--wide contact__grid">
          {/* Info column */}
          <Reveal className="contact__info">
            <span className="eyebrow">Our office</span>
            <h2 className="contact__heading">Speak with the firm directly.</h2>
            <ul className="contact__list">
              <li>
                <span className="contact__ic"><MapPin size={18} /></span>
                <div>
                  <strong>Visit us</strong>
                  {brand.address.line1}
                  <br />
                  {brand.address.line2}
                </div>
              </li>
              <li>
                <span className="contact__ic"><Phone size={18} /></span>
                <div>
                  <strong>Call us</strong>
                  <a href={brand.phoneHref}>{brand.phone}</a>
                </div>
              </li>
              <li>
                <span className="contact__ic"><Mail size={18} /></span>
                <div>
                  <strong>Email us</strong>
                  <a href={brand.emailHref}>{brand.email}</a>
                </div>
              </li>
              <li>
                <span className="contact__ic"><Clock size={18} /></span>
                <div>
                  <strong>Office hours</strong>
                  {brand.hours}
                </div>
              </li>
            </ul>
            <div className="contact__map" role="img" aria-label="Map location placeholder">
              <MapPin size={26} />
              <span>{brand.address.line2}</span>
            </div>
          </Reveal>

          {/* Form column */}
          <Reveal className="contact__form-wrap" delay={120}>
            {sent ? (
              <div className="contact__success">
                <span className="contact__success-ic">
                  <Check size={30} />
                </span>
                <h3>Thank you — your enquiry has been received.</h3>
                <p className="muted">
                  A member of our team will be in touch within one business day. For urgent
                  matters, please call {brand.phone}.
                </p>
                <button className="btn btn--outline" onClick={() => setSent(false)}>
                  Send another message
                </button>
              </div>
            ) : (
              <form className="form" onSubmit={submit}>
                <h3 className="form__title">Request a consultation</h3>
                <div className="form__row">
                  <label className="field">
                    <span>Full name *</span>
                    <input name="name" value={form.name} onChange={update} required placeholder="Jane Okafor" />
                  </label>
                  <label className="field">
                    <span>Email *</span>
                    <input type="email" name="email" value={form.email} onChange={update} required placeholder="jane@company.com" />
                  </label>
                </div>
                <div className="form__row">
                  <label className="field">
                    <span>Phone</span>
                    <input name="phone" value={form.phone} onChange={update} placeholder="+234 ..." />
                  </label>
                  <label className="field">
                    <span>Area of interest</span>
                    <select name="area" value={form.area} onChange={update}>
                      <option value="">Select a practice area</option>
                      {practiceAreas.map((p) => (
                        <option key={p.slug} value={p.title}>
                          {p.title}
                        </option>
                      ))}
                      <option value="Other">Other</option>
                    </select>
                  </label>
                </div>
                <label className="field">
                  <span>How can we help? *</span>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={update}
                    required
                    rows={5}
                    placeholder="Briefly describe your matter..."
                  />
                </label>
                {status === "error" && (
                  <p className="form__error" role="alert">
                    <AlertCircle size={16} /> {error}
                  </p>
                )}
                <p className="form__note">
                  Your enquiry is confidential. Submitting this form does not create a
                  lawyer–client relationship.
                </p>
                <button
                  type="submit"
                  className="btn btn--ink form__submit"
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <Loader2 size={16} className="spin" /> Submitting…
                    </>
                  ) : (
                    "Submit enquiry"
                  )}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
