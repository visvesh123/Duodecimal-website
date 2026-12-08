import { useState } from "react"
import { Link } from "react-router-dom"
import { PageIntro } from "../components"

const promise = [
  "Know who is present",
  "Verify every identity",
  "Frictionless, contactless, intelligent",
]

const capabilities = [
  {
    title: "AI-powered recognition",
    body: "Deep-learning facial recognition that holds in real-world lighting, angles, and crowds.",
    tags: ["Computer vision", "High-accuracy matching"],
  },
  {
    title: "Biometric verification",
    body: "One-to-one verification and one-to-many identification against enrolled identities.",
    tags: ["1:1 verification", "Identity assurance"],
  },
  {
    title: "Liveness detection",
    body: "Defense against photos, screens, masks, and replay attempts.",
    tags: ["Anti-spoofing", "Presentation attack detection"],
  },
  {
    title: "Contactless authentication",
    body: "Touch-free, hygienic, fast identity checks, without a queue.",
    tags: ["Zero-touch", "Frictionless"],
  },
  {
    title: "Location-aware presence",
    body: "Geo-fenced, site-aware presence for on-site, field, and mobile teams.",
    tags: ["Geo-fencing", "Hybrid workforce"],
  },
  {
    title: "Workforce intelligence",
    body: "Shifts, exceptions, live dashboards, and compliance-ready reporting.",
    tags: ["Real-time analytics", "Workforce intelligence"],
  },
]

const outcomes = [
  { title: "Verified identity", body: "Every person is who the record says they are." },
  { title: "Contactless by design", body: "Fast, hygienic authentication, at enterprise scale." },
  { title: "Operational intelligence", body: "Live insight into presence, exceptions, and the workforce." },
]

const industries = [
  {
    title: "Education",
    line: "A digital campus that knows who is present.",
    uses: ["Student and faculty verification", "Campus presence", "Smart campus operations"],
  },
  {
    title: "Corporate",
    line: "Identity for the hybrid workplace.",
    uses: ["Employee authentication", "Workplace presence", "Employee experience"],
  },
  {
    title: "Healthcare",
    line: "Workforce verification, with care for safety.",
    uses: ["Healthcare workforce verification", "Staff safety", "Regulatory compliance"],
  },
]

const questions = [
  {
    q: "Is Q-FACE only for attendance?",
    a: "No. Attendance is one application. Q-FACE is a biometric identity verification platform for authentication, presence, and workforce intelligence.",
  },
  {
    q: "Can someone use a photo or a screen?",
    a: "No. Liveness detection rejects photos, screens, masks, and replay attempts.",
  },
  {
    q: "What data is stored?",
    a: "A biometric template, never a portrait. Identity stays verifiable, and personal data stays to the minimum.",
  },
  {
    q: "Does it work for field and hybrid teams?",
    a: "Yes. Location-aware presence supports on-site, field, and mobile teams.",
  },
]

export default function QFace() {
  const [open, setOpen] = useState(0)

  return (
    <main id="main">
      <PageIntro
        image="/media/abstract-fold.jpg"
        title="Intelligent recognition. Verified identity."
        lede="An AI-powered biometric identity platform. Contactless, liveness-verified, enterprise-ready."
      />

      <section className="statement wrap">
        <div>
          <p className="eyebrow">Q-FACE</p>
          <h2>Know who is present. Verify every identity.</h2>
          <p>
            Q-FACE uses intelligent facial recognition and biometric verification to authenticate people and manage
            workforce presence. It delivers contactless, liveness-verified identity assurance and real-time operational
            intelligence, at the scale and security enterprises expect.
          </p>
        </div>
        <ul className="topic-points">
          {promise.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <section className="helps">
        <p className="watermark" aria-hidden="true">q-face</p>
        <div className="wrap">
          <h2>Biometric identity, built for the enterprise.</h2>
          <div className="steps">
            {capabilities.map((item, index) => (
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
          <p className="eyebrow">What changes</p>
          <h2>Frictionless. Contactless. Intelligent.</h2>
          <div className="cards">
            {outcomes.map((item) => (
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

      <section className="band">
        <div className="wrap">
          <p className="eyebrow">Industry applications</p>
          <h2>Identity that fits the work.</h2>
          <div className="cards">
            {industries.map((item) => (
              <article key={item.title} className="card plain">
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.line}</p>
                  <ul>
                    {item.uses.map((use) => (
                      <li key={use}>{use}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="faq wrap">
        <h2>Common questions.</h2>
        <div>
          {questions.map((item, i) => (
            <div key={item.q} className={open === i ? "faq-item open" : "faq-item"}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                {item.q}
              </button>
              {open === i ? <p>{item.a}</p> : null}
            </div>
          ))}
        </div>
      </section>

      <section className="band mist">
        <div className="wrap">
          <h2>Keep exploring.</h2>
          <div className="rows">
            <Link to="/products">
              <strong>Products</strong>
              <span>Every product we build.</span>
            </Link>
            <Link to="/products/q-tap">
              <strong>Q-TAP</strong>
              <span>A unified identity ecosystem.</span>
            </Link>
            <Link to="/products/mithr">
              <strong>MITHR</strong>
              <span>Your intelligent digital friend.</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="close-band">
        <div className="wrap">
          <h2>Verify every identity.</h2>
          <p>See Q-FACE in your environment: contactless, liveness-verified, and ready for the enterprise.</p>
          <Link className="pill" to="/contact">Talk to us</Link>
        </div>
      </section>
    </main>
  )
}
