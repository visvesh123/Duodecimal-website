import { useState } from "react"
import { Link } from "react-router-dom"
import { PageIntro } from "../components"

const principles = [
  { title: "Human oversight", body: "People set the goals, approve the decisions that matter, and can stop any action." },
  { title: "Transparency", body: "Answers show their sources. Actions leave a trace anyone can review." },
  { title: "Privacy and security", body: "Data stays governed, encrypted, and inside the boundaries you set." },
  { title: "Fairness", body: "Models are tested for bias on the people and cases they serve." },
  { title: "Reliability", body: "Every release is evaluated for accuracy, safety, and consistency." },
  { title: "Accountability", body: "Every system has a named owner and a clear path for review." },
]

const practice = [
  { title: "Risk assessment", body: "Each use case is tiered by impact, so oversight matches the stakes." },
  { title: "Guardrails", body: "Input and output filters, scoped permissions, and safe defaults on every agent." },
  { title: "Evaluation", body: "Automated tests for grounding, safety, and fairness before every release." },
  { title: "Audit trails", body: "Prompts, sources, and actions logged for audit and learning." },
  { title: "Data protection", body: "Access control, masking, and residency rules applied end to end." },
  { title: "AI policy", body: "A clear, practical policy your teams can follow every day." },
]

const frameworks = [
  { title: "NIST AI RMF", body: "A shared language to govern, map, measure, and manage AI risk." },
  { title: "ISO/IEC 42001", body: "The management-system standard for responsible AI." },
  { title: "EU AI Act", body: "Risk-based obligations for AI used in and for Europe." },
]

const faqs = [
  { q: "Does responsible AI slow delivery down?", a: "It speeds it up. Controls designed once are inherited by every new use case." },
  { q: "Who stays accountable for AI decisions?", a: "Your people. Every system has a named owner, and the important decisions keep a human approval." },
  { q: "How do you handle sensitive data?", a: "It stays in your environment, under your access rules, with residency and retention respected." },
  { q: "Do you hold these certifications?", a: "We design to the direction these frameworks set, and align with your own compliance program." },
]

export default function ResponsibleAI() {
  const [open, setOpen] = useState(0)

  return (
    <main id="main">
      <PageIntro
        image="/media/abstract-blue.jpg"
        title="Trust, built in."
        lede="Responsible AI is how enterprise AI scales. Safety, privacy, and accountability, from the first release."
      />

      <section className="statement wrap">
        <div>
          <p className="eyebrow">Responsible AI</p>
          <h2>Trust is the accelerator.</h2>
          <p>
            Enterprises that build trust into AI from the start move faster. Every new use case inherits the controls,
            and every decision has evidence behind it.
          </p>
        </div>
        <ul className="topic-points">
          <li>People stay in control</li>
          <li>Every answer shows its source</li>
          <li>Every action leaves a trace</li>
        </ul>
      </section>

      <section className="helps">
        <p className="watermark" aria-hidden="true">principles</p>
        <div className="wrap">
          <h2>Six principles. Every system.</h2>
          <div className="steps">
            {principles.map((item, index) => (
              <article key={item.title}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="eyebrow">In practice</p>
          <h2>How we put it to work.</h2>
          <div className="rows">
            {practice.map((item) => (
              <div key={item.title} className="row-static">
                <strong>{item.title}</strong>
                <span>{item.body}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band mist">
        <div className="wrap">
          <p className="eyebrow">Frameworks</p>
          <h2>Designed toward leading standards.</h2>
          <div className="cards">
            {frameworks.map((item) => (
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
          <h2>Build AI you can stand behind.</h2>
          <p>Tell us the use case. We will show you the controls that let it scale.</p>
          <Link className="pill" to="/contact">Talk to us</Link>
        </div>
      </section>
    </main>
  )
}
