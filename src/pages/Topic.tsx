import { useState } from "react"
import { Link, Navigate, useParams } from "react-router-dom"
import { PageIntro } from "../components"
import { findTopic, relatedTopics, topicPath, type TopicKind } from "../data/topics"

const parent = {
  capability: { to: "/capabilities", label: "Capabilities", line: "Every way we put AI to work." },
  industry: { to: "/industries", label: "Industries", line: "Every sector we serve." },
  product: { to: "/products", label: "Products", line: "Every product we build." },
  insight: { to: "/insights", label: "Insights", line: "Every position we hold." },
} as const

const headings = {
  capability: {
    intro: "The opportunity.",
    offers: "What we deliver.",
    outcomes: "What changes.",
    uses: "Where to start.",
    faqs: "Questions leaders ask.",
    close: "Put this capability to work.",
  },
  industry: {
    intro: "The opportunity.",
    offers: "Where AI helps.",
    outcomes: "What changes.",
    uses: "Where to start.",
    faqs: "Questions leaders ask.",
    close: "Bring us your sector.",
  },
  product: {
    intro: "The product.",
    offers: "What it does.",
    outcomes: "What changes.",
    uses: "Where it fits.",
    faqs: "Common questions.",
    close: "See it with your team.",
  },
  insight: {
    intro: "The position.",
    offers: "What we believe.",
    outcomes: "What leaders can do now.",
    uses: "Where to start.",
    faqs: "Common questions.",
    close: "Turn the idea into a plan.",
  },
} as const

export default function Topic({ kind }: { kind: TopicKind }) {
  const { slug } = useParams()
  const [open, setOpen] = useState(0)
  const topic = findTopic(kind, slug)
  if (!topic) return <Navigate to={parent[kind].to} replace />
  const related = relatedTopics(topic)
  const text = headings[kind]

  return (
    <main id="main">
      <PageIntro image={topic.image} title={topic.title} lede={topic.lede} />

      <section className="statement wrap">
        <div>
          <p className="eyebrow">{topic.label}</p>
          <h2>{text.intro}</h2>
          <p>{topic.intro}</p>
        </div>
        <ul className="topic-points">
          {topic.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <section className="helps">
        <p className="watermark" aria-hidden="true">{topic.label.toLowerCase()}</p>
        <div className="wrap">
          <h2>{text.offers}</h2>
          <div className={topic.offers.length === 4 ? "steps steps-4" : "steps"}>
            {topic.offers.map((item, index) => (
              <article key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band mist">
        <div className="wrap">
          <p className="eyebrow">Outcomes</p>
          <h2>{text.outcomes}</h2>
          <div className="cards">
            {topic.outcomes.map((item) => (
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

      {topic.uses.length ? (
        <section className="band">
          <div className="wrap">
            <p className="eyebrow">First steps</p>
            <h2>{text.uses}</h2>
            <div className="rows">
              {topic.uses.map((item) => (
                <div key={item.title} className="row-static">
                  <strong>{item.title}</strong>
                  <span>{item.body}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {topic.faqs.length ? (
        <section className="faq wrap">
          <h2>{text.faqs}</h2>
          <div>
            {topic.faqs.map((item, i) => (
              <div key={item.q} className={open === i ? "faq-item open" : "faq-item"}>
                <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                  {item.q}
                </button>
                {open === i ? <p>{item.a}</p> : null}
              </div>
            ))}
          </div>
        </section>
      ) : null}

      <section className="band mist">
        <div className="wrap">
          <h2>Keep exploring.</h2>
          <div className="rows">
            <Link to={parent[kind].to}>
              <strong>{parent[kind].label}</strong>
              <span>{parent[kind].line}</span>
            </Link>
            {related.map((item) => (
              <Link key={item.slug} to={topicPath(item.kind, item.slug)}>
                <strong>{item.label}</strong>
                <span>{item.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="close-band">
        <div className="wrap">
          <h2>{text.close}</h2>
          <p>Tell us the work. You get a point of view and a clear next step.</p>
          <Link className="pill" to="/contact">Talk to us</Link>
        </div>
      </section>
    </main>
  )
}
