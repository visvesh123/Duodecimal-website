import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { useReducedMotion } from "framer-motion"

const flicks = ["matters", "counts", "drives growth", "moves business", "lasts"]

const slides = [
  {
    src: "/media/hero-c.jpg",
    video: "/media/hero-c-slow.mp4",
    title: "We solve what matters.",
    lead: "We solve what",
    lede: "Enterprise AI, inside the business you run.",
    cta: "Explore the practice",
    to: "#practice",
  },
  {
    src: "/media/abstract-slate-teal-2.jpg",
    title: "Intelligence that delivers.",
    lede: "Agents that do the work. Results you can measure.",
    cta: "See how we help",
    to: "#helps",
  },
  {
    src: "/media/abstract-fold.jpg",
    title: "Built to evolve.",
    lede: "From the problem to a system the enterprise can grow with.",
    cta: "Talk to us",
    to: "/about#contact",
  },
]

const notes = [
  { n: "01", tone: "red", title: "See it whole.", line: "The hard problem rarely lives in one system." },
  { n: "02", tone: "green", title: "Follow the problem.", line: "The technology follows the requirement." },
  { n: "03", tone: "ink", title: "Improve the operation.", line: "A system earns its place when the work gets better." },
]

const helps = [
  { n: "01", title: "Find the value", line: "The workflows where AI pays back first." },
  { n: "02", title: "Ground it in data", line: "Answers that start from a source the business trusts." },
  { n: "03", title: "Put agents to work", line: "AI that acts inside your systems, with people in control." },
  { n: "04", title: "Keep improving", line: "Measured in production. Better with every release." },
]

const stories = [
  {
    img: "/media/plant-subtle.jpg",
    alt: "A quiet blue wave on a deep field",
    kicker: "Manufacturing",
    title: "The autonomous plant.",
    line: "Predictive. On the edge. A copilot beside every operator.",
    cta: "See the floor",
    to: "/industries/manufacturing",
  },
  {
    img: "/media/abstract-blue.jpg",
    alt: "",
    kicker: "Agentic AI",
    title: "Agents that close the loop.",
    line: "Past chat. A digital workforce that plans, acts, and finishes.",
    cta: "See it in action",
    to: "/insights/agentic-enterprise",
  },
  {
    img: "/media/abstract-fold.jpg",
    alt: "",
    kicker: "Responsible AI",
    title: "Trust, at production scale.",
    line: "Human in the loop. Full trace. Safe to ship.",
    cta: "See the guardrails",
    to: "/responsible-ai",
  },
]

const ideas = [
  { img: "/media/idea-record.jpg", alt: "Three clear sheets stacked like a single record", kicker: "Data Intelligence", title: "A record the model can trust.", line: "The answer and the report share one source." },
  { img: "/media/idea-agent.jpg", alt: "A quiet staircase of blue light", kicker: "Agentic AI", title: "Intelligence that can take a step.", line: "Your documents, your policy, your systems." },
  { img: "/media/idea-copilot.jpg", alt: "Two soft lights overlapping", kicker: "Copilots", title: "Help, inside the work.", line: "In the application your teams already open." },
]

const faqs = [
  { q: "What does working with us feel like?", a: "We start with the work and the outcome. Then we design, build, and stay to improve it." },
  { q: "Where does the intelligence sit?", a: "Inside the operation. It reads your records, takes a step, and leaves a trace a person can stop." },
  { q: "Do you build in our environment?", a: "Yes. Into the systems and infrastructure you already run, with your controls." },
  { q: "Where do you build?", a: "Manufacturing, healthcare, education, aviation, and structural engineering, and the enterprises around them." },
  { q: "What happens after it is live?", a: "We optimize it. The system stays reliable, and able to change as the work evolves." },
]

const clients = [
  { name: "Mahindra University", src: "/clients/mahindra-university.png" },
  { name: "Dormakaba", src: "/clients/dormakaba.svg" },
  { name: "Deccan Tobacco", src: "/clients/deccan-tobacco.svg" },
  { name: "EMSE", src: "/clients/emse.png" },
  { name: "Murugappa", src: "/clients/murugappa.svg" },
]

export default function Home() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [note, setNote] = useState(0)
  const [open, setOpen] = useState(0)
  const [word, setWord] = useState(0)
  const slide = slides[index]
  const card = notes[note]

  useEffect(() => {
    setWord(0)
    if (reduce || !slide.lead) return
    const id = window.setInterval(() => setWord((n) => (n + 1) % flicks.length), 1600)
    return () => window.clearInterval(id)
  }, [reduce, slide.lead])

  useEffect(() => {
    if (reduce) return
    const hold = slides[index].lead ? flicks.length * 1600 + 600 : 8000
    const id = window.setTimeout(() => setIndex((n) => (n + 1) % slides.length), hold)
    return () => window.clearTimeout(id)
  }, [reduce, index])

  return (
    <main id="main">
      <section className="reel" aria-roledescription="carousel">
        {slide.video && !reduce ? (
          <video key={slide.video} className="reel-video" src={slide.video} poster={slide.src} autoPlay muted loop playsInline aria-hidden="true" />
        ) : (
          <img key={slide.src} src={slide.src} alt="" />
        )}
        <div className="reel-copy" key={slide.title}>
          {slide.lead ? (
            <h1>
              <span className="sr-only">{slide.title}</span>
              <span aria-hidden="true">
                {slide.lead}
                <br />
                <span className="flick" key={flicks[word]}>{flicks[word]}.</span>
              </span>
            </h1>
          ) : (
            <h1>{slide.title}</h1>
          )}
          <p>{slide.lede}</p>
          {slide.to.startsWith("#") ? (
            <a className="btn-outline" href={slide.to}>{slide.cta}</a>
          ) : (
            <Link className="btn-outline" to={slide.to}>{slide.cta}</Link>
          )}
        </div>
        <div className="reel-dots" role="tablist" aria-label="Featured">
          {slides.map((item, i) => (
            <button key={item.title} type="button" role="tab" aria-selected={i === index} aria-label={item.title} onClick={() => setIndex(i)} />
          ))}
        </div>
      </section>

      <div className="jump-wrap">
        <nav className="jump" aria-label="On this page">
          <a href="#practice">The practice</a>
          <a href="#stories">Stories</a>
          <a href="#helps">How we help</a>
          <a href="#ideas">Ideas</a>
        </nav>
      </div>

      <section className="statement wrap" id="practice">
        <div>
          <h2>Intelligence, in the work.</h2>
          <p>
            Agents, applications, and the data behind them. One practice.
          </p>
          <div className="pipes">
            <Link to="/about">Our practice</Link>
            <Link to="/capabilities">Capabilities</Link>
            <Link to="/industries">Industries</Link>
          </div>
        </div>
        <a className="watch" href="#helps">
          <img src="/media/abstract-blue.jpg" alt="" />
          <span>Watch</span>
        </a>
      </section>

      <section className="note" aria-roledescription="carousel">
        <div className="note-copy">
          <h2>
            An enterprise AI practice.
            <em>The problem, then the intelligence.</em>
          </h2>
          <div className="note-nav">
            <button type="button" aria-label="Previous" onClick={() => setNote((n) => (n + notes.length - 1) % notes.length)}>‹</button>
            <button type="button" aria-label="Next" onClick={() => setNote((n) => (n + 1) % notes.length)}>›</button>
          </div>
        </div>
        <article className={`note-panel tone-${card.tone}`} key={card.n}>
          <span>{card.n}</span>
          <h3>{card.title}</h3>
          <p>{card.line}</p>
        </article>
      </section>

      <section className="band stories" id="stories">
        <div className="wrap">
          <div className="stories-head">
            <div>
              <p className="eyebrow">Stories</p>
              <h2>The agentic shift.</h2>
            </div>
            <p>Predictive on the floor. Agents in the workflow. Trust before it ships.</p>
          </div>
          <div className="cards stories-cards">
            {stories.map((story) => (
              <Link key={story.title} className="card story" to={story.to}>
                <img src={story.img} alt={story.alt} />
                <div>
                  <small>{story.kicker}</small>
                  <h3>{story.title}</h3>
                  <p>{story.line}</p>
                  <em>{story.cta}</em>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="helps" id="helps">
        <p className="watermark" aria-hidden="true">how we help</p>
        <div className="wrap">
          <h2>
            How AI
            <br />
            pays back.
          </h2>
          <div className="steps steps-4">
            {helps.map((item) => (
              <article key={item.n}>
                <span>{item.n}</span>
                <h3>{item.title}</h3>
                <p>{item.line}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band" id="ideas">
        <div className="wrap">
          <p className="eyebrow">Ideas</p>
          <h2>Where intelligence belongs.</h2>
          <div className="cards">
            {ideas.map((idea) => (
              <article key={idea.title} className="card">
                <img src={idea.img} alt={idea.alt} />
                <div>
                  <small>{idea.kicker}</small>
                  <h3>{idea.title}</h3>
                  <p>{idea.line}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="logos wrap">
        <p className="eyebrow">Our clients</p>
        <h2>Trusted in the operation.</h2>
        <p className="logos-lede">Leaders in education, manufacturing, and engineering build with us.</p>
        <ul className="logo-row">
          {clients.map((client) => (
            <li key={client.name}><img src={client.src} alt={client.name} /></li>
          ))}
        </ul>
      </section>

      <section className="faq wrap">
        <h2>Ask us plainly.</h2>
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
          <h2>Bring us the problem.</h2>
          <p>You meet the people who put AI into the work. They stay while it evolves.</p>
          <Link className="pill" to="/about#contact">Talk to us</Link>
        </div>
      </section>
    </main>
  )
}
