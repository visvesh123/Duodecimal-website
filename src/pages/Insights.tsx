import { Link } from "react-router-dom"
import { PageIntro } from "../components"
import { insightTopics } from "../data/topics"

const trends = [
  { title: "Agentic AI", body: "Agents that plan, use tools, and complete work inside enterprise systems." },
  { title: "Retrieval and grounding", body: "Answers drawn from your own sources, with citations people trust." },
  { title: "Model choice", body: "Commercial and open-weight models, routed by task for quality and cost." },
  { title: "AI governance", body: "Risk tiers, evaluation, and audit trails that let AI scale safely." },
  { title: "MLOps", body: "Model development, deployment, and lifecycle management in production." },
]

export default function Insights() {
  const [lead, ...rest] = insightTopics

  return (
    <main id="main">
      <PageIntro
        image="/media/abstract-fold.jpg"
        title="Ideas that move AI forward."
        lede="Clear positions on enterprise AI, agents, data, and trust."
      />

      <section className="statement wrap">
        <div>
          <p className="eyebrow">Featured</p>
          <h2>{lead.title}</h2>
          <p>{lead.intro}</p>
          <div className="pipes">
            <Link to={`/insights/${lead.slug}`}>Read the position</Link>
          </div>
        </div>
        <Link className="watch" to={`/insights/${lead.slug}`}>
          <img src={lead.image} alt="" />
          <span>Read</span>
        </Link>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="eyebrow">Insights</p>
          <h2>More positions.</h2>
          <div className="cards">
            {rest.map((item) => (
              <Link key={item.slug} to={`/insights/${item.slug}`} className="card">
                <img src={item.image} alt="" />
                <div>
                  <small>{item.label}</small>
                  <h3>{item.title}</h3>
                  <p>{item.lede}</p>
                  <em>Read more</em>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band mist">
        <div className="wrap">
          <p className="eyebrow">What is shaping enterprise AI</p>
          <h2>Five shifts to watch.</h2>
          <div className="rows">
            {trends.map((item) => (
              <div key={item.title} className="row-static">
                <strong>{item.title}</strong>
                <span>{item.body}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="close-band">
        <div className="wrap">
          <h2>Turn the idea into a plan.</h2>
          <p>Tell us the work. You get a point of view and a clear next step.</p>
          <Link className="pill" to="/contact">Talk to us</Link>
        </div>
      </section>
    </main>
  )
}
