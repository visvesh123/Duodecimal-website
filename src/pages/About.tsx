import { Link } from "react-router-dom"
import { PageIntro } from "../components"
import { expertise, philosophy, practices, stages } from "../data/catalog"

const clients = [
  { name: "Mahindra University", src: "/clients/mahindra-university.png" },
  { name: "Dormakaba", src: "/clients/dormakaba.svg" },
  { name: "Deccan Tobacco", src: "/clients/deccan-tobacco.svg" },
  { name: "EMSE", src: "/clients/emse.png" },
  { name: "Murugappa", src: "/clients/murugappa.svg" },
]

const more = [
  { to: "/responsible-ai", label: "Responsible AI", line: "Six principles behind every system we build." },
  { to: "/ecosystem", label: "Ecosystem", line: "The clouds, models, and platforms we build on." },
  { to: "/careers", label: "Careers", line: "Join the team putting AI into real work." },
  { to: "/contact", label: "Contact", line: "A point of view, and a clear next step." },
]

export default function About() {
  return (
    <main id="main">
      <PageIntro
        image="/media/abstract-lattice.jpg"
        title="An enterprise AI company."
        lede="We put intelligence into the work. Grounded in your data. Ready for your systems. Held by your people."
      />

      <section className="statement wrap">
        <div>
          <p className="eyebrow">Who we are</p>
          <h2>AI that works where the business works.</h2>
          <p>
            Duodecimal helps enterprises turn AI into everyday results. We design, build, and run copilots, agents, and
            the data beneath them, inside the systems our clients already trust.
          </p>
        </div>
        <ul className="topic-points">
          <li>Operational resilience, built into the work</li>
          <li>Data-driven insights the business can act on</li>
          <li>Sustainable growth, release after release</li>
        </ul>
      </section>

      <section className="purpose wrap">
        <article>
          <p className="eyebrow">Vision</p>
          <h2>Empower futuristic technology into a new normal.</h2>
        </article>
        <article className="mission">
          <p className="eyebrow">Mission</p>
          <p>
            To be the catalyst that propels businesses to the forefront of technological excellence. Through enterprise
            AI, a commitment to innovation, and a client-first approach, we empower organizations to achieve operational
            resilience, data-driven insights, and sustainable growth.
          </p>
        </article>
      </section>

      <section className="helps" id="how">
        <p className="watermark" aria-hidden="true">how we work</p>
        <div className="wrap">
          <h2>
            From use case
            <br />
            to production.
          </h2>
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

      <section className="band" id="philosophy">
        <div className="wrap">
          <p className="eyebrow">What we believe</p>
          <h2>Three beliefs. Every engagement.</h2>
          <div className="cards">
            {philosophy.map((item) => (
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

      <section className="band mist">
        <div className="wrap">
          <p className="eyebrow">How we build</p>
          <h2>Built to last in production.</h2>
          <div className="cards">
            {practices.map((practice) => (
              <article key={practice.title} className="card plain">
                <div>
                  <h3>{practice.title}</h3>
                  <ul>
                    {practice.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="team">
        <div className="wrap">
          <p className="eyebrow">The team</p>
          <h2>The people behind the work.</h2>
          <div className="rows">
            {expertise.map((item) => (
              <div key={item.title} className="row-static">
                <strong>{item.title}</strong>
                <span>{item.body}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="logos wrap">
        <p className="eyebrow">Our clients</p>
        <h2>Trusted by leading organizations.</h2>
        <p className="logos-lede">Leaders in education, manufacturing, and engineering build with us.</p>
        <ul className="logo-row">
          {clients.map((client) => (
            <li key={client.name}><img src={client.src} alt={client.name} /></li>
          ))}
        </ul>
      </section>

      <section className="band mist">
        <div className="wrap">
          <h2>Explore Duodecimal.</h2>
          <div className="rows">
            {more.map((item) => (
              <Link key={item.to} to={item.to}>
                <strong>{item.label}</strong>
                <span>{item.line}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="close-band">
        <div className="wrap">
          <h2>Enterprise AI, for what comes next.</h2>
          <p>Tell us the work. We will show you where AI fits, and help you put it into production.</p>
          <Link className="pill" to="/contact">Talk to us</Link>
        </div>
      </section>
    </main>
  )
}
