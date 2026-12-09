import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { useReducedMotion } from "framer-motion"

const languages = [
  { name: "English", code: "en", word: "Hello", say: "Hello" },
  { name: "Mandarin", code: "zh", word: "你好", say: "Nǐ hǎo" },
  { name: "Hindi", code: "hi", word: "नमस्ते", say: "Namaste" },
  { name: "Spanish", code: "es", word: "Hola", say: "Hola" },
  { name: "Arabic", code: "ar", word: "مرحبا", say: "Marhaba" },
  { name: "French", code: "fr", word: "Bonjour", say: "Bonjour" },
]

type Persona = {
  id: string
  role: string
  setting: string
  thumb: string
  media: { kind: "video"; src: string; poster: string } | { kind: "cutout" | "portrait"; src: string }
  greeting: string
  chats: { q: string; a: string }[]
}

const personas: Persona[] = [
  {
    id: "concierge",
    role: "Concierge",
    setting: "Airports and hospitality",
    thumb: "/mithr/concierge-face.jpg",
    media: { kind: "video", src: "/mithr/concierge.mp4", poster: "/mithr/concierge.jpg" },
    greeting: "Welcome! I'm MITHR, your concierge. How can I help you today?",
    chats: [
      { q: "Where is gate 24?", a: "Gate 24 is a five-minute walk. Take the escalator on your left and follow the blue signs. Have a pleasant flight!" },
      { q: "Can you help me check in?", a: "Of course. Scan your boarding pass or share your booking reference, and I'll guide you step by step." },
      { q: "Where can I get a coffee?", a: "There's a café just past security on your right, open around the clock. Enjoy!" },
    ],
  },
  {
    id: "guide",
    role: "Campus guide",
    setting: "Universities and schools",
    thumb: "/mithr/guide-face.jpg",
    media: { kind: "cutout", src: "/mithr/guide.png" },
    greeting: "Hi there! I'm MITHR, your campus guide. What would you like to know?",
    chats: [
      { q: "How do I apply for admission?", a: "Applications are online. I can walk you through eligibility, documents, and key dates, one step at a time." },
      { q: "Where is the library?", a: "The library is in the central block, just two minutes ahead. I'll show you the way on the map." },
      { q: "When do classes start?", a: "The academic calendar is on the student portal. Shall I show you this term's key dates?" },
    ],
  },
  {
    id: "host",
    role: "Corporate host",
    setting: "Offices and enterprise",
    thumb: "/mithr/host.jpg",
    media: { kind: "portrait", src: "/mithr/host.jpg" },
    greeting: "Good morning, and welcome. I'm MITHR. How may I assist you today?",
    chats: [
      { q: "I'm here for a meeting.", a: "Welcome! Share your host's name and I'll let them know you've arrived. Your visitor pass will be ready in a moment." },
      { q: "Tell me about your services.", a: "We help enterprises put AI to work. Would you like a quick overview, or a brochure sent to your email?" },
      { q: "Where is the meeting room?", a: "Your meeting is on the third floor. Take the lift on your right, and I'll notify your host." },
    ],
  },
]

function useTyped(text: string, run: boolean, instant: boolean) {
  const words = text.split(" ")
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!run) return setCount(0)
    if (instant) return setCount(words.length)
    setCount(1)
    const id = window.setInterval(() => {
      setCount((n) => {
        if (n >= words.length) window.clearInterval(id)
        return Math.min(n + 1, words.length)
      })
    }, 70)
    return () => window.clearInterval(id)
  }, [text, run, instant, words.length])
  return words.slice(0, count).join(" ")
}

function MithrDemo() {
  const reduce = useReducedMotion() ?? false
  const [pick, setPick] = useState(0)
  const [asked, setAsked] = useState(-1)
  const [thinking, setThinking] = useState(false)
  const persona = personas[pick]
  const chat = asked >= 0 ? persona.chats[asked] : null
  const greeting = useTyped(persona.greeting, true, reduce)
  const answer = useTyped(chat?.a ?? "", Boolean(chat) && !thinking, reduce)

  useEffect(() => {
    if (!thinking) return
    const id = window.setTimeout(() => setThinking(false), reduce ? 0 : 900)
    return () => window.clearTimeout(id)
  }, [thinking, reduce])

  const choose = (i: number) => {
    setPick(i)
    setAsked(-1)
    setThinking(false)
  }

  const ask = (i: number) => {
    setAsked(i)
    setThinking(true)
  }

  return (
    <section className="mithr-demo band" id="meet">
      <div className="wrap mithr-demo-grid">
        <div className={`mithr-stage stage-${persona.media.kind}`}>
          {persona.media.kind === "video" ? (
            <video
              key={persona.id}
              src={persona.media.src}
              poster={persona.media.poster}
              autoPlay={!reduce}
              muted
              loop
              playsInline
              aria-hidden="true"
            />
          ) : (
            <img key={persona.id} src={persona.media.src} alt="" />
          )}
          <span className="mithr-live">
            <i /> {persona.role}
          </span>
          <div className="mithr-chat" aria-live="polite">
            <p className="bubble bot">{greeting}</p>
            {chat ? <p className="bubble you">{chat.q}</p> : null}
            {chat && thinking ? (
              <p className="bubble bot typing" aria-label="MITHR is typing">
                <i /><i /><i />
              </p>
            ) : null}
            {chat && !thinking ? <p className="bubble bot">{answer}</p> : null}
          </div>
        </div>

        <div className="mithr-panel">
          <p className="eyebrow">Interactive preview</p>
          <h2>Meet your MITHR.</h2>
          <p className="mithr-panel-lede">Choose a digital human, then ask a question. Every persona fits your brand and your space.</p>

          <div className="mithr-personas" role="tablist" aria-label="Choose a persona">
            {personas.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={pick === i}
                className={`persona-${item.id}`}
                onClick={() => choose(i)}
              >
                <img src={item.thumb} alt="" />
                <span>
                  <strong>{item.role}</strong>
                  <small>{item.setting}</small>
                </span>
              </button>
            ))}
          </div>

          <p className="mithr-ask">Ask MITHR</p>
          <div className="mithr-chips">
            {persona.chats.map((item, i) => (
              <button key={item.q} type="button" aria-pressed={asked === i} onClick={() => ask(i)}>
                {item.q}
              </button>
            ))}
          </div>
          <p className="mithr-note">Sample conversations for illustration. Live deployments answer from your own knowledge.</p>
        </div>
      </div>
    </section>
  )
}

function MithrLanguages() {
  const reduce = useReducedMotion()
  const [index, setIndex] = useState(0)
  const [held, setHeld] = useState(false)
  const lang = languages[index]

  useEffect(() => {
    if (reduce || held) return
    const id = window.setInterval(() => setIndex((n) => (n + 1) % languages.length), 2400)
    return () => window.clearInterval(id)
  }, [reduce, held])

  return (
    <section className="mithr-lang">
      <div className="wrap mithr-lang-grid">
        <div>
          <p className="eyebrow">Multilingual</p>
          <h2>Speaks your visitors' language.</h2>
          <p className="mithr-lang-lede">
            One digital human, many languages. MITHR greets, guides, and answers in the language each visitor is most
            comfortable with.
          </p>
          <div className="mithr-lang-pills" role="tablist" aria-label="Choose a language">
            {languages.map((item, i) => (
              <button
                key={item.code}
                type="button"
                role="tab"
                aria-selected={index === i}
                onClick={() => {
                  setIndex(i)
                  setHeld(true)
                }}
              >
                {item.name}
              </button>
            ))}
          </div>
          <p className="mithr-lang-note">Languages are configured for each deployment.</p>
        </div>

        <div className="lang-card" aria-live="polite">
          <div className="lang-card-head">
            <img src="/mithr/concierge-face.jpg" alt="" />
            <span>
              <strong>MITHR</strong>
              <small>Speaking {lang.name}</small>
            </span>
            <span className={reduce ? "wave still" : "wave"} aria-hidden="true">
              <i /><i /><i /><i /><i />
            </span>
          </div>
          <p key={lang.code} className="lang-word" lang={lang.code} dir={lang.code === "ar" ? "rtl" : "ltr"}>
            {lang.word}
          </p>
          <p className="lang-say">
            {lang.say !== lang.word ? `${lang.say} · ` : ""}
            {lang.name}
          </p>
          <div className="lang-progress" aria-hidden="true">
            {languages.map((item, i) => (
              <i key={item.code} className={i === index ? "on" : ""} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function MithrHero() {
  const reduce = useReducedMotion()

  return (
    <section className="mithr-hero">
      <div className="mithr-hero-media">
        {reduce ? (
          <img src="/mithr/reveal-end.jpg" alt="" />
        ) : (
          <video src="/mithr/reveal.mp4" poster="/mithr/reveal.jpg" autoPlay muted playsInline aria-hidden="true" />
        )}
      </div>
      <div className="wrap mithr-hero-copy">
        <img className="mithr-logo" src="/mithr/logo-white.png?v=2" alt="MITHR" />
        <h1>Your intelligent digital friend.</h1>
        <p>An AI-powered digital human that welcomes, guides, and assists. In voice and text, in the languages people speak.</p>
        <div className="mithr-actions">
          <a className="pill" href="#meet">Meet MITHR</a>
          <Link className="btn-outline" to="/contact">Book a demo</Link>
        </div>
      </div>
    </section>
  )
}

const promise = [
  "Welcomes every visitor with warmth",
  "Guides people to the right place, first time",
  "Assists with answers from your own knowledge",
  "Engages in the language people speak",
]

const features = [
  {
    title: "Lifelike 3D digital human",
    body: "An expressive avatar that brings a warm, human presence to every screen.",
  },
  {
    title: "Natural conversation",
    body: "Voice and text, understood the way people speak. No menus, no scripts.",
  },
  {
    title: "Grounded in your knowledge",
    body: "Generative AI that answers from your approved content, accurate and on brand.",
  },
  {
    title: "Multilingual by design",
    body: "Serves diverse audiences in their own language, inclusive from the first hello.",
  },
  {
    title: "Always on",
    body: "Ready around the clock, with the same clear, consistent answer every time.",
  },
  {
    title: "Deploy anywhere",
    body: "Kiosks, reception desks, interactive displays, and digital channels, connected to your systems.",
  },
]

const flow = [
  { title: "Listens", body: "Hears the question in voice or text, in natural speech." },
  { title: "Understands", body: "Finds the intent and the answer in your trusted knowledge." },
  { title: "Responds", body: "Speaks back with expression, guidance, and a clear next step." },
]

const sectors = [
  {
    title: "Aviation & airports",
    line: "A calm guide for every traveller.",
    uses: ["Passenger assistance", "Multilingual wayfinding", "Check-in guidance", "Services and travel support"],
  },
  {
    title: "Hospitality",
    line: "A concierge that never clocks off.",
    uses: ["Virtual concierge", "Guest services and requests", "Facility discovery", "Personalized engagement"],
  },
  {
    title: "Healthcare",
    line: "A reassuring first point of contact.",
    uses: ["Patient navigation", "Appointment guidance", "Visitor assistance", "Process orientation"],
  },
  {
    title: "Banking & financial services",
    line: "A welcoming face for every branch.",
    uses: ["Product information", "Onboarding assistance", "Service guidance", "Common questions"],
  },
  {
    title: "Education",
    line: "A campus guide for every student.",
    uses: ["Campus navigation", "Admissions guidance", "Student information", "Learning support"],
  },
  {
    title: "Retail & customer experience",
    line: "A sales assistant on every floor.",
    uses: ["Product discovery", "Virtual sales assistance", "Store navigation", "Promotions and queries"],
  },
]

const benefits = [
  { title: "Engagement", body: "Interactive experiences that draw people in and keep them coming back." },
  { title: "Availability", body: "Information and assistance beyond conventional service hours." },
  { title: "Efficiency", body: "Repetitive enquiries handled, so your teams focus on what matters." },
  { title: "Consistency", body: "Knowledge-driven answers, the same at every touchpoint." },
  { title: "Inclusion", body: "Multilingual, personalized experiences for every audience." },
  { title: "Integration", body: "Intelligent engagement inside the operations you already run." },
]

const questions = [
  {
    q: "What powers MITHR?",
    a: "Conversational and generative AI, grounded in the knowledge you approve, brought to life through a 3D digital human.",
  },
  {
    q: "Where does MITHR get its answers?",
    a: "From your enterprise knowledge and structured content, so every answer stays accurate, current, and on brand.",
  },
  {
    q: "Where can MITHR be deployed?",
    a: "Kiosks, reception areas, service desks, interactive displays, and digital platforms.",
  },
  {
    q: "Can it work with our existing systems?",
    a: "Yes. MITHR integrates with your existing business ecosystem and content sources.",
  },
  {
    q: "How do we get started?",
    a: "Book a demo. We show MITHR with your content, in your space, and plan the first deployment together.",
  },
]

export default function Mithr() {
  const [open, setOpen] = useState(0)

  return (
    <main id="main">
      <MithrHero />

      <section className="statement wrap">
        <div>
          <p className="eyebrow">MITHR means friend</p>
          <h2>More than an interface. A digital presence.</h2>
          <p>
            MITHR combines conversational AI with a lifelike 3D avatar. It turns screens and kiosks into experiences
            that talk, guide, and respond naturally, bringing a human touch to every digital interaction.
          </p>
        </div>
        <ul className="topic-points">
          {promise.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>

      <MithrDemo />

      <MithrLanguages />

      <section className="helps">
        <p className="watermark" aria-hidden="true">mithr</p>
        <div className="wrap">
          <h2>Intelligence, with a human face.</h2>
          <div className="steps">
            {features.map((item, index) => (
              <article key={item.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <p className="eyebrow">How it works</p>
          <h2>From a question to a conversation.</h2>
          <div className="cards">
            {flow.map((item) => (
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
          <p className="eyebrow">Where MITHR makes a difference</p>
          <h2>One digital presence. Every front door.</h2>
          <div className="cards">
            {sectors.map((item) => (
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

      <section className="band">
        <div className="wrap">
          <p className="eyebrow">Why MITHR</p>
          <h2>Designed for enterprise. Built for people.</h2>
          <div className="rows">
            {benefits.map((item) => (
              <div key={item.title} className="row-static">
                <strong>{item.title}</strong>
                <span>{item.body}</span>
              </div>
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

      <section className="close-band">
        <div className="wrap">
          <h2>Bring your digital human to life.</h2>
          <p>A new dimension of customer engagement starts here. See MITHR with your content, in your space.</p>
          <Link className="pill" to="/contact">Book a demo</Link>
        </div>
      </section>
    </main>
  )
}
