import { Link } from "react-router-dom"
import { PageIntro } from "../components"
import { industries } from "../data/catalog"
import { findTopic } from "../data/topics"
import { slugify } from "../lib/slug"

const spots = [
  { img: "/media/abstract-globe.jpg", kicker: "Aviation", title: "Every aircraft, ready to fly.", line: "Predictive maintenance, MRO copilots, and audit-ready records.", to: "/industries/aviation" },
  { img: "/media/abstract-blue.jpg", kicker: "Education", title: "Learning, personalized.", line: "AI tutors, faculty copilots, and campus agents.", to: "/industries/education" },
  { img: "/media/abstract-lattice.jpg", kicker: "Structural engineering", title: "Designs that stand.", line: "Generative design, code checks, and structural health monitoring.", to: "/industries/structural-engineering" },
]

const approach = [
  { n: "01", title: "Learn the sector", body: "The processes, regulations, and language of your industry." },
  { n: "02", title: "Find the value", body: "The workflows where AI pays back first." },
  { n: "03", title: "Build it in", body: "Agents and copilots inside the systems you already run." },
]

export default function Industries() {
  return (
    <main id="main">
      <PageIntro
        image="/media/abstract-fold.jpg"
        title="AI for the industries we know."
        lede="Aviation, healthcare, manufacturing, education, and structural engineering."
      />

      <section className="band">
        <div className="wrap">
          <p className="eyebrow">Featured</p>
          <h2>Where AI is changing the work.</h2>
          <div className="cards">
            {spots.map((spot) => (
              <Link key={spot.title} className="card" to={spot.to}>
                <img src={spot.img} alt="" />
                <div>
                  <small>{spot.kicker}</small>
                  <h3>{spot.title}</h3>
                  <p>{spot.line}</p>
                  <em>Read more</em>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="helps">
        <p className="watermark" aria-hidden="true">vertical ai</p>
        <div className="wrap">
          <h2>Vertical AI, by design.</h2>
          <div className="steps">
            {approach.map((item) => (
              <article key={item.n}>
                <span>{item.n}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band mist">
        <div className="wrap">
          <p className="eyebrow">Industries</p>
          <h2>Every sector we serve.</h2>
          <div className="rows">
            {industries.map((industry) => {
              const slug = slugify(industry.name)
              return (
                <Link key={industry.name} to={`/industries/${slug}`}>
                  <strong>{industry.name}</strong>
                  <span>{findTopic("industry", slug)?.lede ?? industry.detail}</span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="close-band">
        <div className="wrap">
          <h2>Bring us your sector.</h2>
          <p>We learn the work, then put intelligence where it pays back.</p>
          <Link className="pill" to="/contact">Talk to us</Link>
        </div>
      </section>
    </main>
  )
}
