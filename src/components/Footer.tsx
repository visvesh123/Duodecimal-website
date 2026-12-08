import { Link } from "react-router-dom"
import { industries } from "../data/catalog"
import { slugify } from "../lib/slug"
import { Logo } from "./Logo"

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-cta">
        <div>
          <p className="footer-kicker">Start a conversation</p>
          <h2>Let's build what's next.</h2>
        </div>
        <div className="footer-actions">
          <Link className="pill" to="/contact">Talk to us</Link>
        </div>
      </div>
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Logo />
          <p>
            Duodecimal is an enterprise AI solutions company.
            We put intelligence into the work your teams already run.
          </p>
          <p className="footer-place">Hyderabad, India</p>
        </div>
        <div>
          <h2>What we do</h2>
          <ul>
            <li><Link to="/capabilities">Capabilities</Link></li>
            <li><Link to="/capabilities/agentic">Agentic AI</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/insights">Insights</Link></li>
          </ul>
        </div>
        <div>
          <h2>Industries</h2>
          <ul>
            {industries.map((industry) => (
              <li key={industry.name}>
                <Link to={`/industries/${slugify(industry.name)}`}>{industry.name}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Company</h2>
          <ul>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/responsible-ai">Responsible AI</Link></li>
            <li><Link to="/ecosystem">Ecosystem</Link></li>
            <li><Link to="/careers">Careers</Link></li>
          </ul>
        </div>
        <div>
          <h2>Explore</h2>
          <ul>
            <li><Link to="/insights/agentic-enterprise">The agentic enterprise</Link></li>
            <li><Link to="/insights/responsible">Responsible by design</Link></li>
            <li><Link to="/products/mithr">MITHR</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
      </div>
      <p className="wrap footer-mark" aria-hidden="true">DU0DEC1MAL</p>
      <div className="wrap footer-base">
        <p>© {new Date().getFullYear()} Duodecimal Tech LLP</p>
        <nav aria-label="Legal">
          <Link to="/privacy-policy">Privacy Policy</Link>
          <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Back to top ↑
          </button>
        </nav>
      </div>
    </footer>
  )
}
