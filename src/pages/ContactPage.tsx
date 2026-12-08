import { Link } from "react-router-dom"
import { Contact, PageIntro } from "../components"
import { capabilities } from "../data/catalog"

const steps = [
  { n: "01", title: "We listen", body: "A conversation about the work, the goal, and the constraints." },
  { n: "02", title: "A point of view", body: "Where AI fits, what it takes, and what it returns." },
  { n: "03", title: "A first release", body: "A clear plan to put the first use case into production." },
]

export default function ContactPage() {
  return (
    <main id="main">
      <PageIntro
        image="/media/abstract-blue.jpg"
        title="Let's talk."
        lede="Tell us the work. You get a point of view and a clear next step."
      />

      <Contact />

      <section className="helps">
        <p className="watermark" aria-hidden="true">what happens next</p>
        <div className="wrap">
          <h2>What happens next.</h2>
          <div className="steps">
            {steps.map((item) => (
              <article key={item.n}>
                <span>{item.n}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="eyebrow">Topics</p>
          <h2>What we can help with.</h2>
          <div className="rows">
            {capabilities.map((item) => (
              <Link key={item.id} to={`/capabilities/${item.id}`}>
                <strong>{item.label}</strong>
                <span>{item.body}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
