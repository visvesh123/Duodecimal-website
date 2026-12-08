export type Capability = {
  id: string
  label: string
  title: string
  body: string
  points: string[]
}

export type Industry = {
  name: string
  detail: string
  image: string
}

export const capabilities: Capability[] = [
  {
    id: "agentic",
    label: "Agentic AI",
    title: "Agents that finish the work.",
    body: "Autonomous agents, multi-agent systems, and intelligent task orchestration.",
    points: [
      "Agents that plan and complete tasks",
      "Multi-agent systems that coordinate",
      "Orchestration with people in control",
    ],
  },
  {
    id: "generative",
    label: "Generative AI",
    title: "Knowledge, on demand.",
    body: "LLM applications, enterprise knowledge assistants, and content intelligence.",
    points: [
      "Knowledge assistants grounded in your files",
      "LLM applications in your environment",
      "Content intelligence from your sources",
    ],
  },
  {
    id: "conversational",
    label: "Conversational AI",
    title: "A voice for the enterprise.",
    body: "Voice AI, virtual assistants, and natural language interfaces.",
    points: [
      "Voice and chat for customers and staff",
      "Virtual assistants that know the work",
      "Natural language as the interface",
    ],
  },
  {
    id: "vision",
    label: "Computer Vision",
    title: "Sight for the operation.",
    body: "Visual intelligence, object detection, tracking, and anomaly detection.",
    points: [
      "Detection and tracking in image and video",
      "Anomaly detection on the floor",
      "Visual identity and verification",
    ],
  },
  {
    id: "data",
    label: "Data Intelligence",
    title: "Data ready for AI.",
    body: "Data pipelines, integration, analytics, and enterprise data platforms.",
    points: [
      "Pipelines that feed models and people",
      "Integration across enterprise sources",
      "Analytics the business can act on",
    ],
  },
  {
    id: "mlops",
    label: "MLOps",
    title: "Models that stay in production.",
    body: "Model development, fine-tuning, deployment, and lifecycle management.",
    points: [
      "Models trained and fine-tuned for the work",
      "Deployment into your environment",
      "Monitoring, versioning, and control",
    ],
  },
  {
    id: "predictive",
    label: "Predictive Intelligence",
    title: "See what is coming.",
    body: "Predictive modelling, forecasting, and intelligent decision support.",
    points: [
      "Forecasts the business can plan on",
      "Early warning on the operation",
      "Decisions backed by the model",
    ],
  },
  {
    id: "edge",
    label: "AIoT & Edge",
    title: "Intelligence at the source.",
    body: "Connected intelligence, sensor analytics, and edge AI solutions.",
    points: [
      "Sensors and devices in the loop",
      "Analytics at the edge, in real time",
      "Intelligence where the work happens",
    ],
  },
  {
    id: "cloud",
    label: "Cloud-Native",
    title: "Built to scale.",
    body: "Scalable cloud applications, distributed systems, and cloud modernization.",
    points: [
      "Applications that scale with demand",
      "Distributed systems you can run",
      "Workloads modernized for cloud",
    ],
  },
  {
    id: "security",
    label: "Cybersecurity",
    title: "Access, under control.",
    body: "Identity intelligence, access management, and secure enterprise systems.",
    points: [
      "Identity and access in one place",
      "Secure systems for models and people",
      "A trace on every action",
    ],
  },
]

export const industries: Industry[] = [
  {
    name: "Aviation",
    detail: "Airlines, MRO, and airports",
    image: "/media/abstract-globe.jpg",
  },
  {
    name: "Healthcare",
    detail: "Hospitals, clinics, and care networks",
    image: "/media/abstract-slate-teal-2.jpg",
  },
  {
    name: "Manufacturing",
    detail: "Plants, quality, and supply chain",
    image: "/media/abstract-fold.jpg",
  },
  {
    name: "Education",
    detail: "Universities, schools, and learning",
    image: "/media/abstract-blue.jpg",
  },
  {
    name: "Structural engineering",
    detail: "Design, analysis, and asset health",
    image: "/media/abstract-lattice.jpg",
  },
]

export const stages = [
  {
    step: "01",
    title: "Discover",
    body: "The work, the data, and the outcome worth winning.",
  },
  {
    step: "02",
    title: "Design",
    body: "The use case, the architecture, and the guardrails.",
  },
  {
    step: "03",
    title: "Build",
    body: "Into your systems, with real users from the first release.",
  },
  {
    step: "04",
    title: "Scale",
    body: "Measured, improved, and extended across the enterprise.",
  },
] as const

export const philosophy = [
  {
    title: "Outcomes first",
    body: "Every engagement starts with the result the business wants, and AI follows.",
  },
  {
    title: "Built for production",
    body: "Real data, real users, and real controls from the first week.",
  },
  {
    title: "Trust by design",
    body: "Oversight, transparency, and security are part of every system we build.",
  },
] as const

export const products = [
  {
    title: "MITHR",
    body: "An AI-powered digital human. A lifelike 3D avatar that welcomes, guides, and assists, in voice and text, in many languages.",
  },
  {
    title: "AMELIO",
    body: "Walk through AMELIO with us on your own floor.",
  },
  {
    title: "Q-TAP",
    body: "An enterprise identity ecosystem. People, credentials, access, and services, on one platform.",
  },
  {
    title: "Q-FACE",
    body: "An AI-powered biometric identity platform. Contactless, liveness-verified, enterprise-ready.",
  },
] as const

export const practices = [
  {
    title: "Connected",
    points: [
      "AI inside the systems you already run",
      "One governed path to every model",
      "Integrations your teams can keep",
    ],
  },
  {
    title: "Governed",
    points: [
      "Risk tiers and approvals built in",
      "Evaluation before every release",
      "A full trace on every action",
    ],
  },
  {
    title: "Ready for what is next",
    points: [
      "Model-flexible by design",
      "Monitored and improved after launch",
      "Named owners on both sides",
    ],
  },
] as const

export const agentTraits = [
  {
    title: "Vertical by design",
    body: "Agents that know the process, the policy, and the language of your industry.",
  },
  {
    title: "Inside your systems",
    body: "They act in the systems of record you already run, with an audit trail on every step.",
  },
  {
    title: "People in control",
    body: "Routine work closes on its own. The decisions that matter stay with your people.",
  },
] as const

export const technologies = [
  {
    title: "Generative AI",
    body: "Answers grounded in your documents, your policy, and your record.",
  },
  {
    title: "Agentic workflows",
    body: "A step taken inside the tools you already run, with a person able to stop it.",
  },
  {
    title: "Copilots",
    body: "Help inside the application, for the person doing the work.",
  },
  {
    title: "Evaluation",
    body: "Quality you can read, before a model reaches the operation.",
  },
  {
    title: "Governance",
    body: "Policy, access, and a trace on every action.",
  },
  {
    title: "MLOps",
    body: "Monitoring and improvement after the system is live.",
  },
] as const

export const expertise = [
  {
    title: "AI engineering",
    body: "Engineers who build agents, copilots, and retrieval systems that hold up in production.",
  },
  {
    title: "Data and platforms",
    body: "Specialists who prepare the data, pipelines, and cloud foundations AI depends on.",
  },
  {
    title: "Solution architecture",
    body: "Architects who fit AI into complex enterprise estates, securely.",
  },
  {
    title: "Business and design",
    body: "Consultants and designers who keep every release tied to an outcome people feel.",
  },
] as const
