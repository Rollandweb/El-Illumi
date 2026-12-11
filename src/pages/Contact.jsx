import { useState } from "react";
import useReveal from "../useReveal";
import "./Contact.css";

const TOPICS = ["General enquiry", "A product", "Interior styling", "Bespoke order", "Restoration"];

export default function Contact() {
  useReveal();
  const [sent, setSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
  
    setSent(true);
  }

  return (
    <main>
      <section className="ct-intro">
        <p className="eyebrow reveal">Contact</p>
        <h1 className="reveal" style={{ "--i": 1 }}>
          Let's <span>talk.</span>
        </h1>
        <p className="ct-lead reveal" style={{ "--i": 2 }}>
          Questions, custom orders or a visit to the showroom: write to us and we'll reply within one working day.
        </p>
      </section>

      <section className="ct-wrap">
        <div className="ct-form reveal">
          {sent ? (
            <div className="ct-thanks">
              <h2>Thank <em>you.</em></h2>
              <p>Your message is on its way. We'll be in touch soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="ct-row">
                <label>
                  <small>Name</small>
                  <input type="text" name="name" required />
                </label>
                <label>
                  <small>Email</small>
                  <input type="email" name="email" required />
                </label>
              </div>
              <label>
                <small>Topic</small>
                <select name="topic" defaultValue={TOPICS[0]}>
                  {TOPICS.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
              <label>
                <small>Message</small>
                <textarea name="message" rows="6" required />
              </label>
              <button className="btn arrow" type="submit">Send message</button>
            </form>
          )}
        </div>

        <aside className="ct-info">
          <div className="reveal">
            <small>Showroom</small>
            <p>12 Heritage avenue<br />Ikeja, Lagos state. NIgeria</p>
          </div>
          <div className="reveal" style={{ "--i": 1 }}>
            <small>Opening hours</small>
            <p>Mon – Sat: 10am – 6pm<br />Sunday: by appointment</p>
          </div>
          <div className="reveal" style={{ "--i": 2 }}>
            <small>Get in touch</small>
            <p>rollandayoola065@gmil.com<br />+234 810 527 2064</p>
          </div>
        </aside>
      </section>
    </main>
  );
}
