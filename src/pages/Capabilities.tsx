import { useState } from "react"
import { Link } from "react-router-dom"
import { PageIntro } from "../components"
import { agentTraits, capabilities, stages, technologies } from "../data/catalog"

const faqs = [
  { q: "Where should we start?", a: "With one process that matters and a clear owner. We help you choose it, then put it into production." },
  { q: "Do you work with our existing platforms?", a: "Yes. We build on your cloud, your data platforms, and the applications your teams already run." },
  { q: "How do you keep AI safe?", a: "Risk tiers, guardrails, evaluation before release, and a full audit trail on every action." },
  { q: "What happens after launch?", a: "We measure, monitor, and improve, so quality rises and costs stay predictable." },
]

export default function Capabilities() {
  const [activeId, setActiveId] = useState(capabilities[0].id)
  const [open, setOpen] = useState(0)
  const active = capabilities.find((item) => item.id === activeId) ?? capabilities[0]

  return (
    <main id="main">
      <PageIntro
        image="/media/capabilities-hero.jpg"
        title="Enterprise AI, done properly."
        lede="Intelligence your teams can use from day one."
      />

      <section className="statement wrap">
        <div>
          <p className="eyebrow">What we do</p>
          <h2>The work, made stronger.</h2>
          <p>
            Intelligence your teams can use from day one. Built for production, and improved every day.
          </p>
        </div>
        <ul className="topic-points">
          <li>A distinct kind of intelligence</li>
          <li>Built for production from week one</li>
          <li>Governed, measured, and improved</li>
        </ul>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="eyebrow">Capabilities</p>
          <h2>Choose where to begin.</h2>
          <div className="steps">
            {capabilities.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={item.id === active.id ? "step-btn on" : "step-btn"}
                onClick={() => setActiveId(item.id)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.label}</h3>
              </button>
            ))}
          </div>
          <article className="layer" key={active.id} aria-live="polite">
            <h3>{active.title}</h3>
            <p>{active.body}</p>
            <ul>
              {active.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <Link to={`/capabilities/${active.id}`}>Explore {active.label}</Link>
          </article>
        </div>
      </section>

      <section className="band mist">
        <div className="wrap">
          <p className="eyebrow">Vertical agentic AI</p>
          <h2>Agents that know your industry.</h2>
          <div className="cards">
            {agentTraits.map((item) => (
              <article key={item.title} className="card plain">
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="helps">
        <p className="watermark" aria-hidden="true">how we deliver</p>
        <div className="wrap">
          <h2>How we deliver.</h2>
          <div className="steps steps-4">
            {stages.map((stage) => (
              <article key={stage.step}>
                <span>{stage.step}</span>
                <h3>{stage.title}</h3>
                <p>{stage.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="eyebrow">Technologies</p>
          <h2>What we put in place.</h2>
          <div className="rows">
            {technologies.map((item) => (
              <div key={item.title} className="row-static">
                <strong>{item.title}</strong>
                <span>{item.body}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="faq wrap">
        <h2>Questions leaders ask.</h2>
        <div>
          {faqs.map((item, i) => (
            <div key={item.q} className={open === i ? "faq-item open" : "faq-item"}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                {item.q}
              </button>
              {open === i ? <p>{item.a}</p> : null}
            </div>
          ))}
        </div>
      </section>

      <section className="close-band">
        <div className="wrap">
          <h2>Start with the work.</h2>
          <p>Tell us the work. You get a point of view, and a first release worth building.</p>
          <Link className="pill" to="/contact">Talk to us</Link>
        </div>
      </section>
    </main>
  )
}
