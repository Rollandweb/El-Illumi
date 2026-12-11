import { Link } from "react-router-dom";
import chair from "../assets/chair.png";
import oak from "../assets/oak.png";
import lamp from "../assets/lamp.png";
import settee from "../assets/settee.png";
import armchair from "../assets/armchair.png";
import useReveal from "../useReveal";
import "./Home.css";

const PRODUCTS = [
  { name: "Cove Armchair", img: armchair, tag: "Lounge", price: "#2,000,000", bg: "var(--navy)" },
  { name: "Oak Side Table", img: oak, tag: "Tables", price: "#700,000", bg: "var(--sage)" },
  { name: "Brass Reading Lamp", img: lamp, tag: "Lighting", price: "#510,000", bg: "var(--gold-soft)" },
  { name: "Velvet Settee", img: settee, tag: "Sofas", price: "#3,500,000", bg: "var(--stone)" },
];

const SERVICES = [
  ["I", "Interior Styling", "Room-by-room curation matched to your light, space and story."],
  ["II", "Bespoke Upholstery", "Choose the frame, the fabric and the finish. Made to order."],
  ["III", "White-Glove Delivery", "Placed, assembled and polished in your home."],
  ["IV", "Restoration", "Vintage pieces revived by hand, kept true to their era."],
];

const NOTES = [
  ["Hand-finished", "Every piece is sanded, stained and signed by hand."],
  ["Slow made", "Small batches. Seasoned oak. Nothing rushed."],
  ["Made to last", "Built for decades, repairable for generations."],
];

export default function Home() {
  useReveal();

  return (
    <main className="home">
      <div className="slash" />

      {/* HERO */}
      <section className="hero" id="home">
        <div className="ghost-clip">
          <div className="ghost">
            <div className="ghost-track">
              {Array.from({ length: 4 }).map((_, i) => <span key={i}>LUXURY</span>)}
            </div>
          </div>
        </div>

        <aside className="hero-l">
          <small>Furniture<br />Lit Well<br />Since 1987</small>
          <h1><span className="c-navy">Quietly</span><span className="c-gold">Timeless</span></h1>
          <p>Heirloom design.<br />Modern comfort.<br />Made for the rooms you love.</p>
          <Link className="btn arrow" to="/products">Explore Collection</Link>
        </aside>

        <div className="stage">
          <div className="chair-wrap">
            <img src={chair} alt="Blue velvet armchair with brass lamp and oak side table" />
            <div className="floor-shadow" />
          </div>
        </div>

        <aside className="hero-r">
          <small>Rooted in craft<br />Built for tomorrow</small>
          <div className="thumbs"><span /><span /><span /></div>
          <small>Details that<br />make a difference</small>
        </aside>
      </section>

      {/* ABOUT */}
      <section className="about" id="about">
        <p className="eyebrow reveal">Our House</p>
        <h2 className="reveal blend" style={{ "--i": 1 }}>Furniture with <em>a past</em> and a long future.</h2>
        <p className="reveal blend" style={{ "--i": 2 }}>el-illumi pairs the warmth of vintage workshops with modern, quiet luxury. Soft curves, honest wood, brass that glows. Each piece is designed to be lived in, and loved for decades.</p>
        <div className="notes ">
          {NOTES.map(([t, d], i) => (
            <div key={t}>
              <h4 className="reveal blend" style={{ "--i": i }}>{t}</h4>
              <p className="reveal blend" style={{ "--i": i }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="products" id="products">
        <div className="sec-head blend"><p className="eyebrow reveal">The Collection</p><h2 className="reveal blend" style={{ "--i": 1 }}>Featured Pieces</h2></div>
        <div className="grid">
          {PRODUCTS.map((p, i) => (
            <article key={p.name} className="card">
              <div className="thumb reveal" style={{ background: p.bg, "--i": i }}>
                <img src={p.img} alt={p.name} />
              </div>
              <small>{p.tag}</small>
              <h3 className="reveal blend" style={{ "--i": i }}>{p.name}</h3>
              <span className="reveal blend" style={{ "--i": i }}>{p.price}</span>
            </article>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="services" id="services">
        <div className="sec-head reveal"><p className="eyebrow">Services</p><h2>More than a showroom</h2></div>
        <div className="svc-list">
          {SERVICES.map(([n, t, d], i) => (
            <div key={t} className="svc reveal" style={{ "--i": i }}><b>{n}</b><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="quote">
        <p className="reveal blend">“The armchair arrived like a piece of jewellery. The whole room felt finished.”</p>
        <small className="reveal blend" style={{ "--i": 1 }}>— Amelia R., Interior Client</small>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="reveal">
          <h2>Visit the <em>showroom</em></h2>
          <p>Book a private appointment, or join the list for new arrivals.</p>
          <form onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Your email" aria-label="Email" />
            <button className="btn" type="submit">Subscribe</button>
          </form>
        </div>
      </section>
    </main>
  );
}
