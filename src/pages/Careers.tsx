import { PageIntro } from "../components"
import { EMAIL } from "../lib/site"

const reasons = [
  { title: "Real problems", body: "AI that ships into live enterprises and changes how work gets done." },
  { title: "The modern stack", body: "Agents, retrieval, evaluation, and the latest models, in production." },
  { title: "Ownership", body: "Small teams, clear goals, and the trust to make decisions." },
]

const roles = [
  { title: "AI engineers", body: "Build agents, copilots, and retrieval systems that hold up in production." },
  { title: "Data engineers", body: "Prepare the data and knowledge pipelines AI depends on." },
  { title: "Solution architects", body: "Design how AI fits into complex enterprise estates." },
  { title: "Product designers", body: "Make AI clear, trusted, and easy to use." },
  { title: "Delivery leads", body: "Guide teams and clients from first idea to live system." },
]

const steps = [
  { n: "01", title: "Write to us", body: "Tell us about your work and what you want to build next." },
  { n: "02", title: "Conversation", body: "A relaxed talk about your experience and our work." },
  { n: "03", title: "Working session", body: "Solve a real problem together, the way we work every day." },
  { n: "04", title: "Welcome", body: "A clear offer and a team ready for you." },
]

export default function Careers() {
  return (
    <main id="main">
      <PageIntro
        image="/media/abstract-fold.jpg"
        title="Build what comes next."
        lede="Join a team putting AI into the work of real enterprises."
      />

      <section className="band">
        <div className="wrap">
          <p className="eyebrow">Why Duodecimal</p>
          <h2>Work that matters.</h2>
          <div className="cards">
            {reasons.map((item) => (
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
          <p className="eyebrow">The team</p>
          <h2>The people we look for.</h2>
          <div className="rows">
            {roles.map((item) => (
              <div key={item.title} className="row-static">
                <strong>{item.title}</strong>
                <span>{item.body}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="helps">
        <p className="watermark" aria-hidden="true">how we hire</p>
        <div className="wrap">
          <h2>How we hire.</h2>
          <div className="steps steps-4">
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

      <section className="close-band">
        <div className="wrap">
          <h2>Write to us.</h2>
          <p>Share your work and what you want to build. We read every message.</p>
          <a className="pill" href={`mailto:${EMAIL}?subject=Careers`}>{EMAIL}</a>
        </div>
      </section>
    </main>
  )
}
