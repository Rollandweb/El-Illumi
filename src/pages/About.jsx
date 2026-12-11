import { Link } from "react-router-dom";
import about from "../assets/about.png";
import useReveal from "../useReveal";
import "./About.css";

const STATS = [
  ["1987", "Year founded"],
  ["40+", "Artisans & makers"],
  ["12", "Countries delivered to"],
];

const VALUES = [
  ["I", "Honest materials", "Seasoned oak, solid brass and natural fabrics. Nothing hidden, nothing disposable."],
  ["II", "Made by hand", "Every frame is joined, sanded and finished by a person who signs the piece."],
  ["III", "Made to last", "Designed to be repaired, restored and handed down, not replaced."],
];

const STEPS = [
  ["01", "Sketch", "Each piece begins as a drawing inspired by vintage workshop classics."],
  ["02", "Source", "We choose timber, brass and fabric from small, trusted suppliers."],
  ["03", "Build", "Frames are joined and upholstered by hand in small batches."],
  ["04", "Finish", "Final polish, inspection and signing, then delivered to your door."],
];

export default function About() {
  useReveal();

  return (
    <main>
      {/* INTRO */}
      <section className="ab-intro">
        <div>
          <p className="eyebrow reveal">About el-illumi</p>
          <h1 className="reveal" style={{ "--i": 1 }}>
            Made slowly.<span>Kept forever.</span>
          </h1>
          <p className="ab-lead reveal" style={{ "--i": 2 }}>
            el-illumi pairs the warmth of vintage workshops with modern, quiet luxury. Soft curves, honest wood and brass that glows.
          </p>
        </div>
        <div className="ab-panel reveal" style={{ "--i": 2 }}>
          <img src={about} alt="Blue armchair with brass lamp" />
          <div className="ab-shadow" />
        </div>
      </section>

      {/* STORY + STATS */}
      <section className="ab-story">
        <h2 className="reveal">Our <em>story</em></h2>
        <div className="ab-story-text">
          <p className="reveal">We began in a small workshop with a simple belief: a chair should feel as good in thirty years as it does on the day it arrives. That idea still shapes everything we make.</p>
          <p className="reveal" style={{ "--i": 1 }}>Today our designers and makers work side by side, blending the proportions of mid-century classics with softer, more modern comfort. Each piece is built to be lived in.</p>
        </div>
        <div className="ab-stats">
          {STATS.map(([n, l], i) => (
            <div key={l} className="reveal" style={{ "--i": i }}><b>{n}</b><small>{l}</small></div>
          ))}
        </div>
      </section>

      {/* VALUES */}
      <section className="ab-values">
        <div className="reveal"><p className="eyebrow">What we stand for</p><h2>Our values</h2></div>
        <div className="ab-values-grid">
          {VALUES.map(([n, t, d], i) => (
            <div key={t} className="ab-value reveal" style={{ "--i": i }}>
              <b>{n}</b><h3>{t}</h3><p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="ab-process">
        <div className="reveal"><p className="eyebrow">How it's made</p><h2>From sketch to your home</h2></div>
        <div className="ab-steps">
          {STEPS.map(([n, t, d], i) => (
            <div key={t} className="ab-step reveal" style={{ "--i": i }}>
              <span>{n}</span><h3>{t}</h3><p>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="reveal">
          <h2>Come and <em>sit down</em></h2>
          <p>Visit the showroom and feel the difference in person.</p>
         <Link className="btn arrow" to="/contact">Book a visit</Link>
        </div>
      </section>
    </main>
  );
}
