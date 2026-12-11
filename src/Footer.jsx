import { Link } from "react-router-dom";
import "./Footer.css";

const NAV = [
  ["Home", "/"],
  ["About", "/about"],
  ["Services", "/services"],
  ["Products", "/products"],
  ["Contact", "/contact"],
];

export default function Footer() {
  return (
    <footer>
      <span className="logo">el-illumi</span>
      <nav>{NAV.map(([n, to]) => <Link key={n} to={to}>{n}</Link>)}</nav>
      <small>© 2026 el-illumi. All rights reserved.</small>
    </footer>
  );
}
