import { Link } from "react-router-dom"
import { PageIntro } from "../components"

const layers = [
  { title: "Cloud platforms", body: "Microsoft Azure, Amazon Web Services, and Google Cloud, plus private and hybrid infrastructure." },
  { title: "Foundation models", body: "Leading commercial models and open-weight models, chosen per task." },
  { title: "Data platforms", body: "Lakehouse, warehouse, and vector databases for analytics and retrieval." },
  { title: "Agent frameworks", body: "Orchestration frameworks and the Model Context Protocol for governed tool use." },
  { title: "Enterprise applications", body: "ERP, CRM, HCM, ITSM, and collaboration suites your teams already run." },
  { title: "Observability and security", body: "Evaluation, monitoring, identity, and policy tooling across the stack." },
]

const principles = [
  { n: "01", title: "Fit", body: "The platform that suits your estate, your skills, and your controls." },
  { n: "02", title: "Portability", body: "Designs that let you adopt better models as they arrive." },
  { n: "03", title: "Cost", body: "The right-sized model and service for every task." },
  { n: "04", title: "Control", body: "Your data, your tenancy, your rules." },
]

export default function Ecosystem() {
  return (
    <main id="main">
      <PageIntro
        image="/media/abstract-lattice.jpg"
        title="Built on the platforms you run."
        lede="Leading clouds, models, and enterprise platforms, brought together for your business."
      />

      <section className="statement wrap">
        <div>
          <p className="eyebrow">Ecosystem</p>
          <h2>The best tool for each job.</h2>
          <p>
            Enterprise AI moves fast. We stay close to the leading platforms and choose what fits your estate, so you
            benefit from every advance with confidence.
          </p>
        </div>
        <ul className="topic-points">
          <li>Platform-flexible by design</li>
          <li>Ready for the next model</li>
          <li>Built inside your controls</li>
        </ul>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="eyebrow">The stack</p>
          <h2>Where we build.</h2>
          <div className="rows">
            {layers.map((item) => (
              <div key={item.title} className="row-static">
                <strong>{item.title}</strong>
                <span>{item.body}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="helps">
        <p className="watermark" aria-hidden="true">how we choose</p>
        <div className="wrap">
          <h2>How we choose.</h2>
          <div className="steps steps-4">
            {principles.map((item) => (
              <article key={item.n}>
                <span>{item.n}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="close-band">
        <div className="wrap">
          <h2>Start from what you have.</h2>
          <p>Tell us your estate. We will show you the fastest path to AI on it.</p>
          <Link className="pill" to="/contact">Talk to us</Link>
        </div>
      </section>
    </main>
  )
}
