import { capabilities, industries, products } from "./catalog"
import { slugify } from "../lib/slug"

export type TopicKind = "capability" | "industry" | "product" | "insight"

export type Item = { title: string; body: string }
export type Faq = { q: string; a: string }

export type Topic = {
  kind: TopicKind
  slug: string
  label: string
  title: string
  lede: string
  intro: string
  points: string[]
  image: string
  offers: Item[]
  outcomes: Item[]
  uses: Item[]
  faqs: Faq[]
}

type Detail = Omit<Topic, "kind" | "slug" | "label" | "image">

type Pair = [string, string]

const items = (pairs: Pair[]): Item[] => pairs.map(([title, body]) => ({ title, body }))
const faqs = (pairs: Pair[]): Faq[] => pairs.map(([q, a]) => ({ q, a }))

const images = ["/media/abstract-lattice.jpg", "/media/abstract-blue.jpg", "/media/abstract-fold.jpg"]

export const productSlug: Record<string, string> = {
  MITHR: "mithr",
  AMELIO: "amelio",
  "Q-TAP": "q-tap",
  "Q-FACE": "q-face",
}

const capabilityDetail: Record<string, Omit<Detail, "title" | "lede" | "points">> = {
  agentic: {
    intro:
      "Autonomous agents that plan, use tools, and complete work. We design multi-agent systems that orchestrate tasks inside your enterprise, with people in control.",
    offers: items([
      ["Task agents", "Agents that complete a defined job end to end, like triage, reconciliation, or onboarding."],
      ["Multi-agent systems", "Specialist agents that coordinate across a full process."],
      ["Task orchestration", "Plans, hand-offs, and completions across the work."],
      ["Tool and API use", "Secure actions in your ERP, CRM, ITSM, and internal systems."],
      ["Human in the loop", "Approvals, escalation, and review at the steps that matter."],
      ["Agent observability", "Every plan, tool call, and outcome traced and auditable."],
    ]),
    outcomes: items([
      ["Throughput", "Routine work closes around the clock."],
      ["Consistency", "Every case follows policy, every time."],
      ["Focus", "Your people spend their time on exceptions and decisions."],
    ]),
    uses: items([
      ["IT service desk", "Common tickets resolved, the rest routed with context."],
      ["Finance operations", "Invoice matching, reconciliation, and close support."],
      ["Customer operations", "Orders, claims, and cases updated end to end."],
    ]),
    faqs: faqs([
      ["How is an agent different from a chatbot?", "An agent plans, uses tools, and completes the task, within the controls you set."],
      ["How do you keep agents safe?", "Scoped permissions, approval steps, guardrails on every action, and a full audit trail."],
      ["Which steps stay with people?", "The ones you choose. We design the hand-off points with your process owners."],
    ]),
  },
  generative: {
    intro:
      "LLM applications that work from your knowledge. We build assistants, content intelligence, and generative systems grounded in the documents and policy you already own.",
    offers: items([
      ["Knowledge assistants", "Answers from your approved documents, with a citation to the source."],
      ["LLM applications", "Generative systems designed for a role, a process, and your environment."],
      ["Content intelligence", "Drafts, summaries, and comparison across contracts, reports, and records."],
      ["Enterprise search", "Retrieval-augmented answers grounded in your knowledge."],
      ["Document intelligence", "Extraction and understanding across forms, files, and archives."],
      ["Grounded generation", "Every output tied to a source the business trusts."],
    ]),
    outcomes: items([
      ["Speed", "Knowledge found and used in the moment it is needed."],
      ["Quality", "Consistent answers, with the source a click away."],
      ["Adoption", "Tools people choose to use every day."],
    ]),
    uses: items([
      ["Policy assistant", "HR, IT, and policy questions answered from approved sources."],
      ["Contract review", "Clauses found, compared, and flagged for a person."],
      ["Report generation", "Drafts built from your records, ready for review."],
    ]),
    faqs: faqs([
      ["Which models do you use?", "The right one for the task. We work across leading commercial and open-weight models, and design so you can switch."],
      ["How do answers stay accurate?", "Retrieval from approved sources, citations on every answer, and evaluation before each release."],
      ["Can it run in our environment?", "Yes. In your cloud tenancy or private infrastructure, under your controls."],
    ]),
  },
  conversational: {
    intro:
      "Voice AI and virtual assistants that people can talk to. We design natural language interfaces for customers and staff, in the languages the work needs.",
    offers: items([
      ["Voice AI", "Spoken interfaces for service, operations, and the floor."],
      ["Virtual assistants", "Conversation for employees and customers, grounded in your knowledge."],
      ["Natural language interfaces", "Talk to the system the way people already speak."],
      ["Multilingual conversation", "The languages your teams and customers use."],
      ["Contact centre assistants", "Draft replies, next steps, and context for every case."],
      ["In-app conversation", "Chat inside the tools people already open."],
    ]),
    outcomes: items([
      ["Access", "Anyone can reach the system in their own words."],
      ["Speed", "Routine questions close without a ticket."],
      ["Experience", "A clear, human conversation with the enterprise."],
    ]),
    uses: items([
      ["Employee assistant", "HR, IT, and policy, by voice or chat."],
      ["Customer service", "Questions answered, cases opened, with a person on the exception."],
      ["Floor and field", "Hands-busy work, spoken to the system."],
    ]),
    faqs: faqs([
      ["Voice, chat, or both?", "The channel the work needs. We design one conversation across voice and text."],
      ["Which languages?", "The ones your people and customers use. We add languages as the work expands."],
      ["Does it know our business?", "Yes. Grounded in your documents, your policy, and your systems."],
    ]),
  },
  vision: {
    intro:
      "Visual intelligence from images and video. We build detection, tracking, and anomaly systems that watch the operation and flag what needs a person.",
    offers: items([
      ["Object detection", "People, assets, and objects found in image and video."],
      ["Tracking", "Movement followed across cameras and time."],
      ["Anomaly detection", "What looks wrong, raised in the moment."],
      ["Video analytics", "Live and recorded video turned into signals the operation can use."],
      ["Visual verification", "Identity and presence confirmed from the camera."],
      ["Quality inspection", "Defects and exceptions seen before they travel."],
    ]),
    outcomes: items([
      ["Awareness", "The operation can see what is happening, as it happens."],
      ["Safety", "Exceptions raised while there is still time to act."],
      ["Proof", "A visual record of what occurred."],
    ]),
    uses: items([
      ["Plant and floor", "Quality, safety, and flow watched in real time."],
      ["Identity and access", "A face confirmed, a presence recorded."],
      ["Infrastructure", "Assets and sites inspected from image and video."],
    ]),
    faqs: faqs([
      ["Does it run on our cameras?", "Yes. We work with the video and image sources you already have."],
      ["Where does the video stay?", "Where you decide. On your infrastructure, under your controls."],
      ["What needs a person?", "The exceptions you choose. Detection raises them. People decide."],
    ]),
  },
  data: {
    intro:
      "Data pipelines, platforms, and analytics that make enterprise information ready for AI. We integrate sources, govern access, and feed models and people from one trusted estate.",
    offers: items([
      ["Data pipelines", "Documents, records, and events prepared for models and analytics."],
      ["Data integration", "Sources joined into one estate the business can use."],
      ["Enterprise data platforms", "Lakehouse and warehouse foundations for analytics and AI together."],
      ["Analytics", "Measures and views the operation can act on."],
      ["Data governance", "Lineage, ownership, and access rules applied at the source."],
      ["Knowledge pipelines", "Content parsed, indexed, and ready for retrieval."],
    ]),
    outcomes: items([
      ["Trust", "One source for the answer and the report."],
      ["Speed", "New use cases launch on data that is already prepared."],
      ["Control", "Sensitive data stays governed, end to end."],
    ]),
    uses: items([
      ["Knowledge base for AI", "Policies, manuals, and records ready for retrieval."],
      ["Customer 360", "One view of the customer for people and agents."],
      ["Operational data", "Live events and records a model or agent can act on."],
    ]),
    faqs: faqs([
      ["Do we need perfect data before we start?", "Start with the data one use case needs. Quality improves as value grows."],
      ["How is sensitive data protected?", "Access control, masking, and residency rules travel with the data into every pipeline."],
      ["Structured or unstructured?", "Both. Most enterprise value sits in documents, email, and records together."],
    ]),
  },
  mlops: {
    intro:
      "Model development, fine-tuning, deployment, and lifecycle management. We take models into production and keep them accurate as the work changes.",
    offers: items([
      ["Model development", "Models chosen, trained, and fitted to the work."],
      ["Fine-tuning", "Foundation models adapted to your domain, your language, and your policy."],
      ["Deployment", "Models released into your environment, under your controls."],
      ["Evaluation", "Automated tests for accuracy, grounding, safety, and tone before every release."],
      ["Monitoring", "Live quality, latency, cost, and drift in one view."],
      ["Lifecycle management", "Versioned prompts, models, and pipelines with repeatable releases."],
    ]),
    outcomes: items([
      ["Reliability", "Models the business can depend on, every day."],
      ["Control", "Spend, quality, and versions in view."],
      ["Improvement", "Quality that rises release after release."],
    ]),
    uses: items([
      ["Production readiness", "A clear checklist before a model meets real users."],
      ["Evaluation harness", "Your own tests, run on every change."],
      ["Model operations", "Named owners, a cadence, and a system that keeps getting better."],
    ]),
    faqs: faqs([
      ["How do you know a model is working?", "Defined metrics, automated evaluation, and live monitoring against the business outcome."],
      ["What happens when models change?", "New models are tested against your evaluation suite before they replace the current one."],
      ["Who owns it after launch?", "Named owners on both sides, with a regular cadence for review and improvement."],
    ]),
  },
  predictive: {
    intro:
      "Predictive modelling, forecasting, and decision support. We turn history and live signals into a view of what is likely next, so leaders can act early.",
    offers: items([
      ["Predictive modelling", "Models fitted to the process, the asset, and the outcome you track."],
      ["Forecasting", "Demand, load, and capacity seen ahead of the day."],
      ["Decision support", "Options ranked, with the evidence beside them."],
      ["Early warning", "Exceptions raised while there is still time to act."],
      ["Scenario planning", "What happens if the work changes, before it does."],
      ["Operational scoring", "Risk and priority scored for the people who decide."],
    ]),
    outcomes: items([
      ["Foresight", "The operation sees what is coming."],
      ["Timing", "Action taken while it still counts."],
      ["Confidence", "Decisions sit on a model and a record."],
    ]),
    uses: items([
      ["Demand forecast", "Volume and mix for the period ahead."],
      ["Asset health", "Failure risk on the equipment that matters."],
      ["Workforce planning", "Load and coverage seen before the shift."],
    ]),
    faqs: faqs([
      ["How far ahead can we see?", "As far as the data supports. We set the horizon with your process owners."],
      ["Does the model decide?", "It recommends. People decide, with the evidence in view."],
      ["What data do we need?", "The history of the process, and the live signals you already collect."],
    ]),
  },
  edge: {
    intro:
      "Connected intelligence, sensor analytics, and edge AI. We put models next to the device, the line, and the site, so decisions happen where the work happens.",
    offers: items([
      ["Edge AI", "Models that run on-device and on-site, with low latency."],
      ["Sensor analytics", "Signals from machines, cameras, and the environment, turned into action."],
      ["Connected intelligence", "Devices, gateways, and the cloud in one loop."],
      ["On-site inference", "Detection and decision without a round trip."],
      ["Fleet and device management", "Models and software kept current at the edge."],
      ["Hybrid edge-cloud", "What must be local stays local. The rest goes to cloud."],
    ]),
    outcomes: items([
      ["Speed", "A decision in the moment, at the source."],
      ["Resilience", "The site keeps working when the link does not."],
      ["Reach", "Intelligence on the floor, in the field, and at the gate."],
    ]),
    uses: items([
      ["Plant floor", "Quality and safety signals acted on at the line."],
      ["Field assets", "Health and events from equipment in the open."],
      ["Sites and campuses", "Presence, flow, and exceptions at the edge."],
    ]),
    faqs: faqs([
      ["Does it need a constant cloud link?", "The decisions that must be local run locally. Cloud is used for training, fleet, and history."],
      ["What hardware do you support?", "The gateways, cameras, and devices you already run, plus the ones the work needs."],
      ["Where does the data stay?", "Where you decide. Sensitive inference can stay on-site."],
    ]),
  },
  cloud: {
    intro:
      "Scalable cloud applications, distributed systems, and cloud modernization. We design and run platforms that carry AI and the operation, on the cloud you choose.",
    offers: items([
      ["Cloud applications", "Services designed to scale, recover, and change."],
      ["Distributed systems", "Work split across regions, clusters, and teams, with a clear contract."],
      ["Cloud modernization", "Existing workloads moved, refit, and made ready for AI."],
      ["Platform engineering", "A path for teams to ship, with security and cost in view."],
      ["Containers and orchestration", "Workloads packed, scheduled, and observed."],
      ["Multi-cloud and hybrid", "The platform that fits the data, the control, and the region."],
    ]),
    outcomes: items([
      ["Scale", "Capacity that follows demand."],
      ["Speed", "Releases that land without a freeze."],
      ["Control", "Cost, access, and health in one view."],
    ]),
    uses: items([
      ["AI platform", "A landing zone for models, data, and applications."],
      ["Application uplift", "A core system moved and made ready for the next decade."],
      ["Hybrid estate", "Sensitive work on private infrastructure, the rest in cloud."],
    ]),
    faqs: faqs([
      ["Which cloud?", "The one that fits your data, your controls, and your teams. We work across the major clouds."],
      ["Do you replace what we have?", "We modernize what should move, and connect what should stay."],
      ["How is cost managed?", "Right-sized services, observability, and a clear owner for spend."],
    ]),
  },
  security: {
    intro:
      "Identity intelligence, access management, and secure enterprise systems. We put identity, permission, and a trace around every model, agent, and person.",
    offers: items([
      ["Identity intelligence", "Who is acting, in the system and in the model."],
      ["Access management", "Roles, entitlements, and least privilege on every AI action."],
      ["Secure enterprise systems", "Models and applications under the controls you already run."],
      ["Single sign-on", "One identity into copilots, agents, and tools."],
      ["Audit and trace", "Every call, prompt, and action recorded."],
      ["AI security", "Guardrails, evaluation, and monitoring against misuse."],
    ]),
    outcomes: items([
      ["Trust", "Leaders can see who did what, and why."],
      ["Control", "Access follows role, not habit."],
      ["Assurance", "Security and AI share one set of rules."],
    ]),
    uses: items([
      ["AI access control", "Who may call which model, on which data."],
      ["Identity for agents", "A machine identity with a scope and a trace."],
      ["Security review", "A path to production that security can sign."],
    ]),
    faqs: faqs([
      ["How does this sit with our IAM?", "We use the identity and access you already run. AI inherits it."],
      ["Can agents have their own identity?", "Yes. Scoped, logged, and revocable, like any other principal."],
      ["Where does Responsible AI fit?", "Policy and risk live here and on our Responsible AI practice. They are designed together."],
    ]),
  },
}

const capabilityTopics: Topic[] = capabilities.map((item, index) => ({
  kind: "capability",
  slug: item.id,
  label: item.label,
  title: item.title,
  lede: item.body,
  points: [...item.points],
  image: images[index % images.length],
  ...capabilityDetail[item.id],
}))

const industryDetail: Record<string, Detail> = {
  Aviation: {
    title: "Every aircraft, ready to fly.",
    lede: "AI for airlines, MRO, and airports. Safer fleets, smoother operations.",
    intro:
      "Aviation runs on precision, records, and timing. We bring AI to maintenance, operations, and the passenger journey, so aircraft stay airworthy, schedules hold, and every decision is backed by the record.",
    points: [
      "Faults predicted before they ground an aircraft",
      "Maintenance records searchable in seconds",
      "Disruptions recovered with clear options",
    ],
    offers: items([
      ["Predictive maintenance", "Aircraft health and sensor data turned into early warnings on components."],
      ["MRO copilot", "Manuals, task cards, and fleet history answered for technicians in seconds."],
      ["Records intelligence", "Logbooks and work packages digitized, checked, and ready for audit."],
      ["Operations recovery", "Crew, aircraft, and schedule options proposed when disruption hits."],
    ]),
    outcomes: items([
      ["Availability", "More aircraft in service, fewer AOG events."],
      ["Compliance", "Airworthiness records complete and audit-ready."],
      ["On time", "Turnarounds and recoveries move faster."],
    ]),
    uses: items([
      ["Technical records", "Digitize and index maintenance history for one fleet type."],
      ["Technician assistant", "Grounded answers from the manuals your engineers already use."],
      ["Component reliability", "Early warning on one high-impact component family."],
    ]),
    faqs: faqs([
      ["Does AI make airworthiness decisions?", "No. Certified engineers sign off. AI prepares the evidence and surfaces what matters."],
      ["Can it work with our MRO system?", "Yes. We integrate with maintenance, planning, and records systems through APIs."],
      ["How is regulatory compliance handled?", "Every answer cites its source document, with a full audit trail aligned to DGCA, EASA, and FAA expectations."],
    ]),
  },
  Healthcare: {
    title: "More time for care.",
    lede: "AI that gives clinicians time back and keeps the patient at the center.",
    intro:
      "Care teams carry a heavy administrative load. We build AI that handles documentation, coordination, and administration, so clinicians spend their time with patients.",
    points: [
      "Clinical notes drafted as the visit happens",
      "Patients answered around the clock",
      "Privacy built into every step",
    ],
    offers: items([
      ["Ambient documentation", "Visit notes and discharge summaries drafted for clinician review."],
      ["Patient access agents", "Appointments, intake, and questions handled in every language."],
      ["Revenue cycle", "Coding, claims, and prior authorization prepared by AI."],
      ["Care coordination", "Referrals, follow-ups, and handoffs tracked across teams."],
    ]),
    outcomes: items([
      ["Time", "Clinicians return to the patient."],
      ["Accuracy", "Records are complete and consistent."],
      ["Access", "Patients get answers when they need them."],
    ]),
    uses: items([
      ["Documentation", "Ambient notes in one department, reviewed by clinicians."],
      ["Front desk", "A patient assistant for scheduling and common questions."],
      ["Claims", "Coding support and denial prevention on one service line."],
    ]),
    faqs: faqs([
      ["How is patient data protected?", "Privacy controls, access rules, and data residency are built into every deployment, aligned with HIPAA and the DPDP Act."],
      ["Who makes clinical decisions?", "Clinicians. AI prepares, summarizes, and supports."],
      ["Does it work with our EHR?", "Yes. We integrate with EHR and hospital systems through standards such as HL7 FHIR."],
    ]),
  },
  Manufacturing: {
    title: "The plant, as a system.",
    lede: "AI for the floor, the line, and the supply chain.",
    intro:
      "Manufacturers already have the data. AI turns it into action on the floor. We connect machines, people, and systems so quality rises, downtime falls, and every plant runs smarter.",
    points: [
      "Machines that warn before they stop",
      "Defects caught on the line",
      "Operators guided by voice or text",
    ],
    offers: items([
      ["Predictive maintenance", "Machine data turned into early warnings and planned work."],
      ["Vision quality inspection", "Computer vision that spots defects at line speed."],
      ["Operator copilot", "Work instructions and troubleshooting by voice or text."],
      ["Supply chain agents", "Demand, supply, and supplier signals turned into faster decisions."],
    ]),
    outcomes: items([
      ["Uptime", "More hours of productive running."],
      ["Quality", "Fewer defects reach the customer."],
      ["Agility", "Plans adjust as demand shifts."],
    ]),
    uses: items([
      ["One critical line", "Predictive maintenance on the assets that stop production."],
      ["One inspection point", "Vision AI where defects cost the most."],
      ["One plant copilot", "SOPs and machine manuals answered on the shop floor."],
    ]),
    faqs: faqs([
      ["Does this need new sensors?", "Often not. We start with the data your machines and systems already produce."],
      ["Can it run at the edge?", "Yes. Models run on the plant floor for speed and resilience."],
      ["Does it connect to our ERP and MES?", "Yes. We integrate with ERP, MES, and historian systems you already run."],
    ]),
  },
  Education: {
    title: "Learning, personalized.",
    lede: "AI for universities and schools. Better outcomes for every learner.",
    intro:
      "Every student learns differently, and every institution runs on people and process. We build AI that supports learners, frees faculty for teaching, and makes campus operations simple.",
    points: [
      "A tutor available to every student",
      "Faculty time returned to teaching",
      "Students supported before they fall behind",
    ],
    offers: items([
      ["AI tutors", "Course-grounded tutors that guide students at their own pace."],
      ["Faculty copilot", "Course design, assessments, and feedback prepared in minutes."],
      ["Student success", "Early signals that help advisors reach students in time."],
      ["Campus agents", "Admissions, fees, and student services answered instantly."],
    ]),
    outcomes: items([
      ["Outcomes", "Students learn more and stay on track."],
      ["Time", "Faculty focus on teaching and research."],
      ["Experience", "Every question answered, day or night."],
    ]),
    uses: items([
      ["One course", "A grounded AI tutor built on your course material."],
      ["Admissions", "An assistant for applicants, in every language they use."],
      ["Accreditation", "Evidence and reports assembled for NAAC, NBA, and NIRF."],
    ]),
    faqs: faqs([
      ["How do you protect academic integrity?", "Tutors guide reasoning without handing out answers, with policies set by your faculty."],
      ["Does it work with our LMS?", "Yes. We integrate with Moodle, Canvas, and the student systems you already run."],
      ["Is student data safe?", "Student data stays in your environment, with access controls and consent built in."],
    ]),
  },
  "Structural engineering": {
    title: "Designs that stand.",
    lede: "AI for design, analysis, and the health of every structure.",
    intro:
      "Structural engineering combines judgment, codes, and data. We bring AI to the design office and the site, so engineers explore more options, check faster, and keep every structure safe over its life.",
    points: [
      "More design options in less time",
      "Code checks prepared in minutes",
      "Structures monitored in real time",
    ],
    offers: items([
      ["Generative design", "Structural options explored and compared for weight, cost, and carbon."],
      ["Code compliance", "Designs checked against IS, Eurocode, and ACI provisions for engineer review."],
      ["Drawing and BIM intelligence", "Drawings and models read, compared, and quantified automatically."],
      ["Structural health monitoring", "Sensor and drone data turned into early warnings on cracks and fatigue."],
    ]),
    outcomes: items([
      ["Speed", "Designs and reviews complete faster."],
      ["Safety", "Issues found early, across the asset's life."],
      ["Efficiency", "Leaner designs with less material and carbon."],
    ]),
    uses: items([
      ["Design review", "Automated checks on one project type, reviewed by your engineers."],
      ["Quantity takeoff", "Quantities extracted from drawings and BIM models."],
      ["Inspection", "Vision AI on drone imagery for one bridge or building portfolio."],
    ]),
    faqs: faqs([
      ["Who is responsible for the design?", "The engineer of record. AI prepares options and checks for professional review."],
      ["Does it work with our analysis tools?", "Yes. We integrate with ETABS, STAAD, Revit, and Tekla workflows."],
      ["Can it use our past projects?", "Yes. Your project library becomes a searchable knowledge base for your team."],
    ]),
  },
}

const industryTopics: Topic[] = industries.map((item) => ({
  kind: "industry" as const,
  slug: slugify(item.name),
  label: item.name,
  image: item.image,
  ...industryDetail[item.name],
}))

const productDetail: Record<string, Detail> = {
  MITHR: {
    title: "Meet MITHR.",
    lede: "Your intelligent digital friend. An AI-powered digital human for every front door.",
    intro:
      "MITHR is built for the questions people ask all day. They ask the way they speak, and MITHR answers from your own systems and documents.",
    points: ["Natural-language questions", "Answers grounded in your sources", "A clear view of where the answer came from"],
    offers: items([
      ["Natural language", "People ask the way they already speak."],
      ["Grounded answers", "Responses drawn from your approved sources."],
      ["Connected to your systems", "Answers from the records your teams already use."],
      ["Visible sources", "Every answer shows where it came from."],
    ]),
    outcomes: items([
      ["Time back", "Fewer searches, fewer hand-offs."],
      ["Consistency", "Everyone gets the same, current answer."],
      ["Adoption", "A colleague people are glad to ask."],
    ]),
    uses: items([
      ["Employee questions", "Policy, process, and how-to, answered instantly."],
      ["Operational lookups", "The status and the record, in one question."],
      ["Onboarding", "New joiners find their way on day one."],
    ]),
    faqs: faqs([
      ["Where does MITHR get its answers?", "From the systems and documents you connect, under your access rules."],
      ["How do we start?", "We connect a first set of sources and show MITHR to your team."],
    ]),
  },
  AMELIO: {
    title: "See it on your floor.",
    lede: "Walk through AMELIO with your people, in the environment it will run in.",
    intro:
      "AMELIO is best understood in person. We walk through it with your team, in your operation, so you see exactly how it fits before any rollout.",
    points: ["Shown in your operation", "Seen first by the people who will use it", "A next step agreed together"],
    offers: items([
      ["On-site walkthrough", "AMELIO shown on your floor."],
      ["Your people, your process", "The team that will use it sees it first."],
      ["Fit assessment", "Together we map where AMELIO belongs in the operation."],
      ["A clear next step", "A plan you can act on, agreed with your team."],
    ]),
    outcomes: items([
      ["Clarity", "Everyone sees the same thing, in the same place."],
      ["Confidence", "Decisions made on what you have seen."],
      ["Alignment", "Leaders and teams agree on the path."],
    ]),
    uses: [],
    faqs: faqs([
      ["Why a walkthrough?", "The best place to judge a product is the place it will run."],
      ["How do we book one?", "Write to us. We will arrange a time with your team."],
    ]),
  },
  "Q-TAP": {
    title: "One identity. Every door.",
    lede: "An enterprise identity ecosystem. People, credentials, access, and services, on one platform.",
    intro:
      "Q-TAP turns the credential people already carry into a single tap for attendance and access. Every tap updates both records together.",
    points: ["One tap for attendance and access", "Offline taps that still count", "One record for HR and security"],
    offers: items([
      ["Card and phone", "Use the credential people already carry."],
      ["Attendance and access together", "One tap updates both records."],
      ["Offline resilience", "Taps taken offline sync when the network returns."],
      ["One record", "Presence data ready for the teams that need it."],
    ]),
    outcomes: items([
      ["Accuracy", "Attendance that matches reality."],
      ["Simplicity", "One tap for everyone."],
      ["Resilience", "Every tap counts, online or off."],
    ]),
    uses: items([
      ["Campuses", "Students and staff marked present in one tap."],
      ["Offices", "Entry and attendance in a single step."],
      ["Plants and sites", "Shift presence captured at the gate."],
    ]),
    faqs: faqs([
      ["What happens if the network drops?", "Taps are stored and sync automatically when it returns."],
      ["How does it fit our existing setup?", "We review your environment and show how Q-TAP fits."],
    ]),
  },
  "Q-FACE": {
    title: "Intelligent recognition. Verified identity.",
    lede: "An AI-powered biometric identity platform. Contactless, liveness-verified, enterprise-ready.",
    intro:
      "Q-FACE makes attendance as simple as walking past a camera. Liveness checks reject photos and screens, and what is stored is a template, not a portrait.",
    points: ["Attendance without a queue", "Liveness that rejects photos and screens", "A template stored, never a portrait"],
    offers: items([
      ["Walk-by attendance", "People are marked present as they pass."],
      ["Liveness detection", "Photos and screens are rejected."],
      ["Privacy by design", "Only a template is stored."],
      ["Unified record", "Attendance flows into the systems that need it."],
    ]),
    outcomes: items([
      ["Speed", "No queues at the start of the day."],
      ["Integrity", "Attendance that belongs to a real person."],
      ["Privacy", "Personal data kept to the minimum."],
    ]),
    uses: items([
      ["Campuses", "Classes and halls with walk-by attendance."],
      ["Manufacturing sites", "Shift attendance at the entrance."],
      ["Offices", "A smooth start to every working day."],
    ]),
    faqs: faqs([
      ["Can someone use a photo?", "No. Liveness detection rejects photos and screens."],
      ["What data is stored?", "A template, never a portrait."],
    ]),
  },
}

const productTopics: Topic[] = products.map((item, index) => ({
  kind: "product" as const,
  slug: productSlug[item.title],
  label: item.title,
  image: images[index % images.length],
  ...productDetail[item.title],
}))

export const insightTopics: Topic[] = [
  {
    kind: "insight",
    slug: "agentic-enterprise",
    label: "The agentic enterprise",
    title: "Agents are joining the workforce.",
    lede: "Enterprise AI is moving from answers to action.",
    intro:
      "The first wave of generative AI answered questions. The next wave completes work. Agents plan, use tools, and finish multi-step tasks inside enterprise systems, with people setting the goals and the guardrails.",
    points: ["From answers to action", "Agents inside real systems", "People set the goals and guardrails"],
    offers: items([
      ["Start with a job", "The best agents own one clear job, with a clear definition of done."],
      ["Connect with standards", "Protocols like MCP give agents safe, governed access to enterprise tools."],
      ["Design the hand-off", "Agents handle the routine. People own the judgment calls."],
      ["Observe everything", "Every plan and action is traced, so trust can grow with evidence."],
    ]),
    outcomes: items([
      ["Pick one process", "Choose a high-volume workflow with a clear owner."],
      ["Set the guardrails", "Decide what an agent may do alone, and what needs approval."],
      ["Measure the outcome", "Track the business result, then scale what works."],
    ]),
    uses: [],
    faqs: [],
    image: "/media/abstract-blue.jpg",
  },
  {
    kind: "insight",
    slug: "intelligence",
    label: "Intelligence, in the work",
    title: "Intelligence, in the work.",
    lede: "AI earns its place inside the workflow.",
    intro:
      "The AI that changes a business lives where the work happens: in the application, the process, and the decision. Value follows when intelligence meets people at the moment they need it.",
    points: ["AI where the work happens", "Grounded in your record", "Held by your people"],
    offers: items([
      ["Meet people in their tools", "Copilots inside familiar applications drive daily use."],
      ["Ground every answer", "Retrieval from approved sources keeps answers accurate and current."],
      ["Show the source", "Citations turn a confident answer into a trusted one."],
    ]),
    outcomes: items([
      ["Map the moments", "Find where people search, wait, or repeat work."],
      ["Embed the help", "Put AI into the tool they already use."],
      ["Listen and improve", "Feedback becomes the next release."],
    ]),
    uses: [],
    faqs: [],
    image: "/media/abstract-lattice.jpg",
  },
  {
    kind: "insight",
    slug: "record",
    label: "One record",
    title: "Great AI runs on great data.",
    lede: "The answer and the report deserve the same source.",
    intro:
      "Every AI answer is only as strong as the data beneath it. Enterprises that unify their data for analytics and AI move faster, because each new use case starts on ground that is already prepared.",
    points: ["One source for people and models", "Quality checked before it travels", "Governance that moves with the data"],
    offers: items([
      ["Unify the foundation", "A modern data platform serves dashboards and models together."],
      ["Treat knowledge as data", "Documents, policies, and manuals deserve pipelines too."],
      ["Govern at the source", "Access, lineage, and residency rules travel with the data."],
    ]),
    outcomes: items([
      ["Start with one use case", "Prepare the data it needs, and do it well."],
      ["Reuse what you build", "Each pipeline makes the next use case faster."],
      ["Name the owners", "Every important dataset has someone accountable."],
    ]),
    uses: [],
    faqs: [],
    image: "/media/abstract-fold.jpg",
  },
  {
    kind: "insight",
    slug: "responsible",
    label: "Responsible by design",
    title: "Trust is the accelerator.",
    lede: "Governance is how enterprise AI scales.",
    intro:
      "Enterprises that build trust into AI from the start move faster, because every new use case inherits the controls. Responsible AI is a design discipline, and it pays back with every release.",
    points: ["Controls designed in", "Risk matched to oversight", "Evidence for every decision"],
    offers: items([
      ["Tier the risk", "Match oversight to impact, so low-risk work moves quickly."],
      ["Test before release", "Evaluate accuracy, safety, and fairness on your own data."],
      ["Keep the trail", "Log prompts, sources, and actions for audit and learning."],
    ]),
    outcomes: items([
      ["Write the policy", "A short, clear AI policy the whole company can follow."],
      ["Build the gate", "One review path every use case passes through."],
      ["Align to frameworks", "Design toward NIST AI RMF, ISO/IEC 42001, and the EU AI Act."],
    ]),
    uses: [],
    faqs: [],
    image: "/media/abstract-blue.jpg",
  },
  {
    kind: "insight",
    slug: "production",
    label: "Pilot to production",
    title: "Value lives in production.",
    lede: "The goal of a pilot is a system people use every day.",
    intro:
      "AI value is realized in production, with real users, real data, and real controls. The fastest programs design for production from the first week, then scale what works.",
    points: ["Real users from week one", "Evaluation as a habit", "Scale built on evidence"],
    offers: items([
      ["Design for production", "Build on real data, real systems, and real controls from the start."],
      ["Evaluate continuously", "Automated tests guard quality with every change."],
      ["Operate as a product", "Owners, roadmaps, and feedback keep AI improving."],
    ]),
    outcomes: items([
      ["Define done", "Agree the business outcome before the build."],
      ["Ship small, ship often", "Frequent releases build trust and momentum."],
      ["Fund what works", "Scale the use cases that prove their value."],
    ]),
    uses: [],
    faqs: [],
    image: "/media/abstract-lattice.jpg",
  },
  {
    kind: "insight",
    slug: "operation",
    label: "Living systems",
    title: "AI that keeps getting better.",
    lede: "The best AI systems learn from every day in the operation.",
    intro:
      "Models improve, costs fall, and the business keeps changing. Enterprises that run AI as a living system, measured and tuned in production, capture those gains release after release.",
    points: ["Measured in production", "Tuned for cost and quality", "Ready for the next model"],
    offers: items([
      ["Measure what matters", "Quality, latency, cost, and business outcome in one view."],
      ["Stay model-flexible", "An AI gateway lets you adopt better models with confidence."],
      ["Close the loop", "User feedback becomes the next improvement."],
    ]),
    outcomes: items([
      ["Build the harness", "An evaluation suite that runs on every change."],
      ["Watch the spend", "Route each task to the right-sized model."],
      ["Review regularly", "A steady cadence keeps AI aligned with the business."],
    ]),
    uses: [],
    faqs: [],
    image: "/media/abstract-fold.jpg",
  },
]

const allTopics = [...capabilityTopics, ...industryTopics, ...productTopics, ...insightTopics]

export function findTopic(kind: TopicKind, slug: string | undefined) {
  return allTopics.find((item) => item.kind === kind && item.slug === slug)
}

export function relatedTopics(topic: Topic) {
  return allTopics.filter((item) => item.kind === topic.kind && item.slug !== topic.slug).slice(0, 3)
}

export function topicPath(kind: TopicKind, slug: string) {
  const base = {
    capability: "/capabilities",
    industry: "/industries",
    product: "/products",
    insight: "/insights",
  }[kind]
  return `${base}/${slug}`
}
