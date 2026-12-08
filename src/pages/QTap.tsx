import { useState } from "react"
import { Link } from "react-router-dom"
import { PageIntro } from "../components"

const promise = [
  "One identity for every person and credential",
  "Policy-driven access across doors, zones, and services",
  "A single source of truth, across every site",
]

const capabilities = [
  {
    title: "RFID identity management",
    body: "A single, authoritative digital identity for every person and every credential.",
    tags: ["Digital identity", "Identity governance"],
  },
  {
    title: "Credential lifecycle",
    body: "Enroll, issue, activate, suspend, reissue, and retire credentials, end to end.",
    tags: ["Automated provisioning", "Audit-ready"],
  },
  {
    title: "Identity-linked access",
    body: "Role-based access to doors, zones, assets, and services, aligned with zero trust.",
    tags: ["RBAC", "Smart access"],
  },
  {
    title: "Presence and events",
    body: "Real-time capture of presence, usage, and service events across the estate.",
    tags: ["Event-driven", "Operational visibility"],
  },
  {
    title: "Cashless services",
    body: "Wallet-ready, cashless transactions across connected services, through APIs.",
    tags: ["Digital wallet", "API-first"],
  },
  {
    title: "Administration and analytics",
    body: "One console for policies, reporting, dashboards, and operational intelligence.",
    tags: ["Single pane of glass", "Data-driven insights"],
  },
  {
    title: "Multi-location identity",
    body: "Governance across campuses, offices, plants, and sites from one cloud-ready platform.",
    tags: ["Multi-site", "Enterprise scale"],
  },
]

const outcomes = [
  { title: "One source of truth", body: "People, credentials, and access, managed together." },
  { title: "Connected operations", body: "Access, services, and transactions on one platform." },
  { title: "Enterprise scale", body: "One identity ecosystem, across every location." },
]

const industries = [
  {
    title: "Education",
    line: "A smart campus, on one credential.",
    uses: ["Student and staff identity", "Campus services", "Connected learning"],
  },
  {
    title: "Corporate",
    line: "A smarter workplace for every employee.",
    uses: ["Workplace credentials", "Workplace services", "Employee experience"],
  },
  {
    title: "Healthcare",
    line: "Identity that keeps staff and patients moving.",
    uses: ["Staff and patient identity", "Service transactions", "Smart hospital operations"],
  },
]

const questions = [
  {
    q: "Is Q-TAP only for attendance?",
    a: "No. Attendance is one of many services on the platform. Q-TAP is a unified identity ecosystem for credentials, access, and connected operations.",
  },
  {
    q: "Can it run across multiple sites?",
    a: "Yes. One cloud-ready platform governs identity across campuses, offices, plants, and sites.",
  },
  {
    q: "How does access stay controlled?",
    a: "Policy-driven, role-based access to doors, zones, assets, and services, with a full audit trail.",
  },
  {
    q: "Does it connect to the systems we already run?",
    a: "Yes. Q-TAP is API-first, and designed to integrate with the operational systems you already trust.",
  },
]

export default function QTap() {
  const [open, setOpen] = useState(0)

  return (
    <main id="main">
      <PageIntro
        image="/media/abstract-lattice.jpg"
        title="One identity. Every door."
        lede="An enterprise identity ecosystem. People, credentials, access, and services, on one platform."
      />

      <section className="statement wrap">
        <div>
          <p className="eyebrow">Q-TAP</p>
          <h2>A unified identity ecosystem.</h2>
          <p>
            Q-TAP is an enterprise-grade, cloud-ready identity and credential platform. A single smart credential works
            across every touchpoint, so organizations manage identities from one source of truth and streamline everyday
            operations through one connected platform.
          </p>
        </div>
        <ul className="topic-points">
          {promise.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <section className="helps">
        <p className="watermark" aria-hidden="true">q-tap</p>
        <div className="wrap">
          <h2>Identity, governed in one place.</h2>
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
          <h2>One platform. Clearer operations.</h2>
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
            <Link to="/products/q-face">
              <strong>Q-FACE</strong>
              <span>Intelligent recognition. Verified identity.</span>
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
          <h2>Bring identity into one platform.</h2>
          <p>See how Q-TAP connects people, credentials, access, and services in your environment.</p>
          <Link className="pill" to="/contact">Talk to us</Link>
        </div>
      </section>
    </main>
  )
}
