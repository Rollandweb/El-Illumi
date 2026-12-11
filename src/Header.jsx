import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

const NAV = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Products", "/products"],
  ["Contact", "/contact"],
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);   

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${scrolled ? " scrolled" : ""}${open ? " open" : ""}`}>
      <button className="burger" type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /></button>
      <nav onClick={() => setOpen(false)}>{NAV.map(([n, to]) => <Link key={n} to={to}>{n}</Link>)}</nav>
      <p className="logo">el-illumi</p>
      <span className="nav-r">Search · Bag (0)</span>
    </header>
  );
}
