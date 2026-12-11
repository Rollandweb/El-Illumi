import { Link } from "react-router-dom";
import useReveal from "../useReveal";
import "./Services.css";

const SERVICES = [
  ["I", "Interior Styling", "Room-by-room curation matched to your light, space and story.",
    ["Home or showroom consultation", "Mood board and layout plan", "Sourcing of matching pieces"]],
  ["II", "Bespoke Upholstery", "Choose the frame, the fabric and the finish. Made to order.",
    ["Fabric and leather swatches", "Custom sizes and legs", "Made by hand in 8–12 weeks"]],
  ["III", "White-Glove Delivery", "Placed, assembled and polished in your home.",
    ["Scheduled delivery window", "Placement in your room", "Packaging taken away"]],
  ["IV", "Restoration", "Vintage pieces revived by hand, kept true to their era.",
    ["Frame repair and refinishing", "Re-upholstery in period fabrics", "Free assessment and quote"]],
];

const STEPS = [
  ["01", "Consult", "Tell us about your space and the way you live."],
  ["02", "Design", "We present a plan, materials and a clear quote."],
  ["03", "Deliver", "Your pieces are made, delivered and set in place."],
];

export default function Services() {
  useReveal();

  return (
    <main>
      {/* INTRO */}
      <section className="sv-intro">
        <p className="eyebrow reveal">Our Services</p>
        <h1 className="reveal" style={{ "--i": 1 }}>
          More than <span>a showroom.</span>
        </h1>
        <p className="sv-lead reveal" style={{ "--i": 2 }}>
          From the first sketch of a room to the final placement of a lamp, we look after every step.
        </p>
      </section>

      {/* SERVICE LIST */}
      <section className="sv-list">
        {SERVICES.map(([n, t, d, items], i) => (
          <article key={t} className="sv-row reveal" style={{ "--i": i % 2 }}>
            <b>{n}</b>
            <div>
              <h2>{t}</h2>
              <p>{d}</p>
            </div>
            <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>
          </article>
        ))}
      </section>

      {/* HOW IT WORKS */}
      <section className="sv-how">
        <div className="reveal"><p className="eyebrow">How it works</p><h2>Three simple steps</h2></div>
        <div className="sv-steps">
          {STEPS.map(([n, t, d], i) => (
            <div key={t} className="sv-step reveal" style={{ "--i": i }}>
              <span>{n}</span><h3>{t}</h3><p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="reveal">
          <h2>Let's plan <em>your room</em></h2>
          <p>Book a free consultation. No pressure, just good ideas.</p>
          <Link className="btn arrow" to="/contact">Book a consultation</Link>
        </div>
      </section>
    </main>
  );
}
