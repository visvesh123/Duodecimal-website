import { useEffect, useRef, useState } from "react"
import { Link, NavLink, useLocation } from "react-router-dom"
import { capabilities, industries, products } from "../data/catalog"
import { insightTopics, productSlug } from "../data/topics"
import { slugify } from "../lib/slug"
import { Logo } from "./Logo"

type MegaLink = { to: string; label: string; line?: string }
type MegaFeature = { to: string; image: string; title: string; line: string }

const nav = [
  {
    label: "What we do",
    to: "/capabilities",
    lead: "The work, made stronger.",
    lede: "Intelligence your teams can use from day one.",
    dense: true,
    columns: [
      {
        label: "Capabilities",
        links: capabilities.map((item): MegaLink => ({
          to: `/capabilities/${item.id}`,
          label: item.label,
        })),
      },
      {
        label: "Products",
        links: products.map((item): MegaLink => ({
          to: `/products/${productSlug[item.title]}`,
          label: item.title,
        })),
      },
    ],
    feature: {
      to: "/capabilities",
      image: "/media/mega-practice.jpg",
      title: "See the practice.",
      line: "Ready for the work you already run.",
    } satisfies MegaFeature,
  },
  {
    label: "Industries",
    to: "/industries",
    dense: false,
    lead: "Where the system meets the work.",
    lede: "We learn the work, then put intelligence where it belongs.",
    columns: [
      {
        label: "Sectors",
        links: industries.map((item) => ({
          to: `/industries/${slugify(item.name)}`,
          label: item.name,
          line: item.detail,
        })),
      },
    ],
    feature: {
      to: "/industries",
      image: "/media/mega-work.jpg",
      title: "In the work.",
      line: "The operation, seen whole.",
    } satisfies MegaFeature,
  },
  {
    label: "Who we are",
    to: "/about",
    dense: false,
    lead: "An enterprise AI company.",
    lede: "We put intelligence into the work your teams already run.",
    columns: [
      {
        label: "The practice",
        links: [
          { to: "/about", label: "About", line: "Who we are, and what we believe." },
          { to: "/about#how", label: "How we work", line: "From use case to production." },
          { to: "/responsible-ai", label: "Responsible AI", line: "Trust, built in." },
          { to: "/ecosystem", label: "Ecosystem", line: "Built on the platforms you run." },
          { to: "/careers", label: "Careers", line: "Build what comes next." },
          { to: "/contact", label: "Contact", line: "A point of view, and a next step." },
        ],
      },
    ],
    feature: {
      to: "/responsible-ai",
      image: "/media/mega-company.jpg",
      title: "Trust, built in.",
      line: "Responsible AI is how enterprise AI scales.",
    } satisfies MegaFeature,
  },
  {
    label: "Insights",
    to: "/insights",
    dense: false,
    lead: "Ideas worth holding.",
    lede: "Short positions on enterprise AI, the record, and work that keeps moving.",
    columns: [
      {
        label: "Ideas",
        links: insightTopics.map((item) => ({
          to: `/insights/${item.slug}`,
          label: item.label,
          line: item.lede,
        })),
      },
    ],
    feature: {
      to: "/insights/agentic-enterprise",
      image: "/media/mega-insights.jpg",
      title: "Agents are joining the workforce.",
      line: "Enterprise AI is moving from answers to action.",
    } satisfies MegaFeature,
  },
]

const company = ["/about", "/responsible-ai", "/ecosystem", "/careers", "/contact"]

function itemActive(to: string, path: string) {
  if (to === "/capabilities") return path.startsWith("/capabilities") || path.startsWith("/products")
  if (to === "/about") return company.includes(path)
  return path === to || path.startsWith(`${to}/`)
}

function exactLink(to: string) {
  return to.split("#")[0].split("/").filter(Boolean).length === 1
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [section, setSection] = useState<string | null>(null)
  const closeTimer = useRef<number | null>(null)
  const location = useLocation()

  const clearClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current)
    closeTimer.current = null
  }

  const openSection = (label: string) => {
    if (!window.matchMedia("(min-width: 981px)").matches) return
    clearClose()
    setSection(label)
  }

  const scheduleClose = () => {
    if (!window.matchMedia("(min-width: 981px)").matches) return
    clearClose()
    closeTimer.current = window.setTimeout(() => setSection(null), 220)
  }

  useEffect(() => {
    setMenuOpen(false)
    setSection(null)
  }, [location.pathname, location.hash])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setMenuOpen(false)
      setSection(null)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("keydown", onKey)
      if (closeTimer.current) window.clearTimeout(closeTimer.current)
    }
  }, [])

  const current = nav.find((item) => item.label === section)

  return (
    <header className="mast">
      <div
        className="mast-shell"
        onMouseEnter={clearClose}
        onMouseLeave={scheduleClose}
      >
        <div className="mast-bar">
          <Logo />
          <nav id="primary-nav" className={menuOpen ? "nav open" : "nav"} aria-label="Primary">
            {nav.map((item) => (
              <div
                className="nav-item"
                key={item.label}
                data-open={section === item.label ? "true" : "false"}
                onMouseEnter={() => openSection(item.label)}
              >
                <div className="nav-row">
                  <NavLink className={itemActive(item.to, location.pathname) ? "nav-top active" : "nav-top"} to={item.to}>
                    {item.label}
                    <span className="chev" aria-hidden="true" />
                  </NavLink>
                  <button
                    className="nav-toggle"
                    type="button"
                    aria-expanded={section === item.label}
                    aria-label={`${item.label} sections`}
                    onClick={() => setSection((open) => (open === item.label ? null : item.label))}
                  />
                </div>
                <div className="nav-sub">
                  {item.columns.flatMap((column) => column.links).map((link) => (
                    <NavLink key={link.to + link.label} to={link.to} end={exactLink(link.to)}>
                      {link.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            ))}
          </nav>
          <Link className="pill" to="/contact">
            Talk to us
          </Link>
          <button
            className="menu-btn"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            <span />
            <span />
          </button>
        </div>
        {current ? (
          <div className="mega" role="region" aria-label={current.label}>
            <div className="mega-lead">
              <p>{current.label}</p>
              <h2>{current.lead}</h2>
              <span>{current.lede}</span>
              <NavLink to={current.to}>Explore</NavLink>
            </div>
            <div className={`mega-cols${current.columns.length === 1 ? " single" : ""}${current.dense ? " dense" : ""}`}>
              {current.columns.map((column) => (
                <div key={column.label}>
                  <p>{column.label}</p>
                  {column.links.map((link) => (
                    <NavLink key={link.to + link.label} to={link.to} end={exactLink(link.to)}>
                      <strong>{link.label}</strong>
                      {link.line ? <span>{link.line}</span> : null}
                    </NavLink>
                  ))}
                </div>
              ))}
            </div>
            <NavLink className="mega-card" to={current.feature.to}>
              <img src={current.feature.image} alt="" />
              <strong>{current.feature.title}</strong>
              <span>{current.feature.line}</span>
            </NavLink>
          </div>
        ) : null}
      </div>
    </header>
  )
}
