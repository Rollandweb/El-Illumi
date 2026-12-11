import { useState } from "react";
import { Link } from "react-router-dom";
import chair from "../assets/chair.png";
import oak from "../assets/oak.png";
import lamp from "../assets/lamp.png";
import settee from "../assets/settee.png";
import armchair from "../assets/armchair.png";
import wingback from "../assets/wingback.png";
import hollow from "../assets/hollow.png";
import couch from "../assets/Couch.png";
import curve from "../assets/curve.png";
import useReveal from "../useReveal";

import "./Products.css";

const CATEGORIES = ["All", "Lounge", "Sofas", "Tables", "Lighting"];


const PRODUCTS = [
  { name: "Cove Armchair", img: armchair, cat: "Lounge", price: "#2,000,000", bg: "var(--navy)" },
  { name: "Oak Side Table", img: oak, cat: "Tables", price: "#700,000", bg: "var(--sage)" },
  { name: "Brass Reading Lamp", img: lamp, cat: "Lighting", price: "#510,000", bg: "var(--gold-soft)" },
  { name: "Velvet Settee", img: settee, cat: "Sofas", price: "#3,500,000", bg: "var(--stone)" },
  { name: "Wingback Chair", img: wingback, cat: "Lounge", price: "#2,300,000", bg: "var(--blue)" },
  { name: "Hollow Coffee Table", img: hollow, cat: "Tables", price: "#1,000,000", bg: "var(--stone)" },
  { name: "Arc Floor Lamp", img: curve, cat: "Lighting", price: "#720,000", bg: "var(--navy)" },
  { name: "Linen Sofa", img: couch, cat: "Sofas", price: "#3,800,000", bg: "var(--sage)" },
];

export default function Products() {
  useReveal();
  const [active, setActive] = useState("All");

  const shown = active === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.cat === active);

  return (
    <main>
      <section className="pr-intro">
        <p className="eyebrow reveal">The Collection</p>
        <h1 className="reveal" style={{ "--i": 1 }}>
          Pieces to <span>live with.</span>
        </h1>
      </section>

      <section className="pr-bar reveal" style={{ "--i": 2 }}>
        <div className="pr-filters">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              className={c === active ? "active" : ""}
              onClick={() => setActive(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <small>{shown.length} pieces</small>
      </section>

      <section className="pr-grid">
        {shown.map((p, i) => (
          <article key={p.name} className="pr-card" style={{ "--i": i }}>
            <div className="pr-thumb" style={{ background: p.bg }}>
              <img src={p.img} alt={p.name} />
            </div>
            <small>{p.cat}</small>
            <h3>{p.name}</h3>
            <div className="pr-meta">
              <span>{p.price}</span>
              <Link className="arrow" to="/contact">Enquire</Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
