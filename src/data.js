// All site content lives here. Facts are sourced from the résumé (public/resume.pdf)
// and, for each project, its README. `**words**` in a string is set in bold.

export const profile = {
  name: "Kaustubh Tripathi",
  handle: "ktripathi2281",
  role: "Software & AI Engineer",
  now: "Product Engineer at TCS",
  location: "Bangalore, India",
  timeZone: "Asia/Kolkata",
  email: "tripathikaustubh2281@gmail.com",
  github: "https://github.com/ktripathi2281",
  linkedin: "https://www.linkedin.com/in/kaustubh-tripathi",
  resume: "/resume.pdf",
  source: "https://github.com/ktripathi2281/kaustubh-tripathi",
  site: "https://kauswhynot.vercel.app",
  availability: "Open to software & AI engineering roles",
  // Public Web3Forms access key for the contact form (safe to publish):
  // messages arrive in the inbox behind it.
  letterKey: "012be787-faa5-4745-90a7-27775d7a9ca8",
  lede: "I build dependable software, including language-model systems that hold their shape when the model doesn't.",
};

// The three lines under the name.
export const intro = [
  "Software & AI engineer. I build **dependable software**, including **language-model systems** that hold their shape when the model doesn't.",
  "**Product Engineer at Tata Consultancy Services**, keeping Java and Spring Boot services fast, correct and debuggable for a banking product.",
  "**Claude Certified Developer and Architect**, bringing the same production instincts to **agents, retrieval and LLM gateways**.",
];

// Newest first. `points` open from the row.
export const experience = [
  {
    org: "Tata Consultancy Services",
    mark: "TCS",
    role: "Product Engineer",
    where: "Bangalore",
    start: "Jun 2025",
    end: "Now",
    datetime: "2025-06",
    current: true,
    points: [
      "Backend modules in Java and Spring Boot for a fintech and banking product, built into legacy systems.",
      "SQL query tuning and indexing on critical processes.",
      "Production debugging from logs and API traces, code review, and Jenkins build automation.",
    ],
  },
  {
    org: "Madan Mohan Malaviya University of Technology",
    mark: "MMMUT",
    role: "B.Tech, Computer Science & Engineering",
    where: "Gorakhpur",
    start: "Oct 2020",
    end: "Jun 2024",
    datetime: "2020-10",
    points: ["Graduated in June 2024 with a CGPA of 7.9."],
  },
];

// Official details from each credential's public Open Badges record on
// Credly, in the order they were earned.
export const certificates = [
  {
    title: "Claude Certified Developer",
    issuer: "Anthropic",
    issued: "Sept 2026",
    href: "https://www.credly.com/badges/2e1ecb88-4f11-4f3c-b7cf-a10251856c05/public_url",
  },
  {
    title: "Claude Certified Architect",
    issuer: "Anthropic",
    issued: "Sept 2026",
    href: "https://www.credly.com/badges/2bfa241d-e6f9-4330-8f23-37c70505c45a/public_url",
  },
];

// One card each, in this order, with a drawing of how it works
// (components/Diagrams.jsx). The four older projects are described from the
// résumé; TracePilot, DeepResearch, Loop Detector and Tollgate from their
// READMEs (and Tollgate's docs/PROGRESS.md).
export const projects = [
  {
    id: "tracepilot",
    name: "TracePilot",
    type: "Incident investigation with counterfactual replay",
    summary: "Finds the root cause of an incident from traces, logs and metrics, then replays the recorded traffic with a fix applied.",
    tech: ["Claude", "Anthropic SDK", "TypeScript", "Zod", "SQLite", "Hono", "React"],
    points: [
      "The model only cites evidence IDs: tools write every fact, and a verifier re-reads each one from the store.",
      "Competing hypotheses are tested by the engine against predictions; a skeptic must run new queries against the leader.",
      "Replays the recorded workload through a deterministic simulator: byte-exact with no patch, with side effects flagged.",
    ],
    links: [{ label: "Source", href: "https://github.com/ktripathi2281/TracePilot" }],
  },
  {
    id: "kavach",
    name: "Kavach",
    type: "AI cybercrime support platform",
    summary: "One case file for cybercrime victims in India: ten deadline-tracked steps, 22 languages, voice or text.",
    tech: ["GPT-5", "GPT-4o-transcribe", "Next.js", "TypeScript", "Supabase", "IndexedDB"],
    context: "Build What Moves India Hackathon, 2-person team",
    points: [
      "Strict JSON-schema outputs on every route, through a provider-agnostic client with no SDK lock-in.",
      "Hybrid regex and LLM extraction of transaction IDs (UTRs), phone numbers and UPI IDs.",
      "A guardrail throws out any draft that contradicts facts the citizen has confirmed.",
    ],
    links: [
      { label: "Live", href: "https://cybercrime-assistant.vercel.app" },
      { label: "Source", href: "https://github.com/ashusnapx/hackathon" },
      { label: "Essay", href: "/essays/kavach/", internal: true },
    ],
  },
  {
    id: "deepresearch",
    name: "DeepResearch",
    type: "Research system with verified citations",
    summary: "Answers questions from a document corpus with verified citations, running locally with no paid APIs.",
    tech: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Ollama", "Next.js"],
    points: [
      "Hybrid retrieval: pgvector and BM25 fused by rank, then reranked by a local cross-encoder.",
      "Every cited claim is checked against the evidence it cites before the answer is shown.",
      "Says when evidence is missing or conflicting, instead of inventing an answer.",
    ],
    links: [{ label: "Source", href: "https://github.com/ktripathi2281/DeepResearch" }],
  },
  {
    id: "loopdetector",
    name: "Loop Detector",
    type: "Claude Code mod",
    summary: "Notices when Claude Code is stuck repeating itself, using deterministic checks and no model calls.",
    tech: ["TypeScript", "Claude Code hooks"],
    points: [
      "Turns every tool call into a record: its action, target, failure fingerprint and test results.",
      "Seven deterministic signals score the work since the last real progress: same history, same verdict.",
      "Never stops Claude on its own: Inspect, Rethink, Pause and Continue are buttons you press.",
    ],
    links: [{ label: "Source", href: "https://github.com/ktripathi2281/LoopDetector" }],
  },
  {
    id: "leetcode",
    name: "LeetCode Agent Tracker",
    type: "Interview-prep agents",
    summary: "Interview prep run by three agents: a planner, a Socratic tutor and a code reviewer.",
    tech: ["Gemini", "Function calling", "React", "Express", "MongoDB"],
    points: [
      "The planner acts only through four read-only tools, for at most eight turns.",
      "Leitner-style spaced repetition, topic heatmaps and company-readiness analytics.",
      "Every call is logged with its tool calls, reasoning trace and latency.",
    ],
    links: [
      { label: "Source", href: "https://github.com/ktripathi2281/LeetCode-Tracker" },
      { label: "Essay", href: "/essays/leetcode/", internal: true },
    ],
  },
  {
    id: "tollgate",
    name: "Tollgate",
    type: "LLM gateway in Go",
    summary: "An OpenAI-compatible LLM gateway in Go with payments-grade spend control.",
    // Until docs/PROGRESS.md in its repository says the project is complete.
    inProgress: true,
    tech: ["Go", "OpenAI-compatible API", "SSE"],
    points: [
      "Designed for per-key rate limits and hold-and-settle budgets in integer micro-USD.",
      "Built so far: chat completions streamed over SSE, with first-token, idle and total timeouts.",
      "Next: real providers, with retries, fallback and circuit breakers.",
    ],
    links: [{ label: "Source", href: "https://github.com/ktripathi2281/Tollgate" }],
  },
  {
    id: "rideradar",
    name: "Ride Radar",
    type: "Real-time group trip tracker",
    summary: "A live map for groups riding together, with battery, SOS and lost-signal handling.",
    tech: ["Socket.io", "React Leaflet", "OpenStreetMap", "Express", "MongoDB"],
    points: [
      "A rider who loses signal fades to their last known position instead of vanishing.",
      "JWT is checked at the socket handshake, and every event stays inside its trip's room.",
      "Trails are capped at 1,000 points per rider, so history stays a constant size.",
    ],
    links: [
      { label: "Live", href: "https://ride-radar-sand.vercel.app/" },
      { label: "Source", href: "https://github.com/ktripathi2281/RideRadar" },
    ],
  },
  {
    id: "skillbarter",
    name: "Skill Barter",
    type: "Peer-to-peer skill exchange",
    summary: "Trade skills without money. Matches are ranked by distance, and both sides must agree.",
    tech: ["React", "Express", "MongoDB 2dsphere", "Socket.io", "JWT"],
    points: [
      "Finds mutual matches and one-way interest, ranked by distance.",
      "Real-time chat, and a trade lifecycle that needs consent from both sides.",
      "Dual-token JWT with silent renewal, OTP email verification, rate limiting and CORS whitelisting.",
    ],
    links: [
      { label: "Live", href: "https://skill-barter-psi.vercel.app/" },
      { label: "Source", href: "https://github.com/ktripathi2281/Skill-Barter" },
    ],
  },
];

// From the résumé, plus what the projects above are built with (Go, Python,
// FastAPI, Ollama). Two rows that scroll past in opposite directions
// (components/Skills.jsx): [name, Simple Icons slug]; with no slug, a plain
// mark stands in for a logo.
export const skills = [
  [
    ["Java", "openjdk"],
    ["TypeScript", "typescript"],
    ["JavaScript", "javascript"],
    ["Python", "python"],
    ["Go", "go"],
    ["C++", "cplusplus"],
    ["SQL"],
    ["Spring Boot", "springboot"],
    ["Spring Security", "springsecurity"],
    ["Node.js", "nodedotjs"],
    ["Express", "express"],
    ["React", "react"],
    ["Next.js", "nextdotjs"],
    ["Tailwind CSS", "tailwindcss"],
    ["Socket.io", "socketdotio"],
    ["FastAPI", "fastapi"],
  ],
  [
    ["Claude", "claude"],
    ["GPT-5"],
    ["Gemini", "googlegemini"],
    ["Ollama", "ollama"],
    ["PostgreSQL", "postgresql"],
    ["MongoDB", "mongodb"],
    ["Redis", "redis"],
    ["MySQL", "mysql"],
    ["Supabase", "supabase"],
    ["Docker", "docker"],
    ["Git", "git"],
    ["GitHub Actions", "githubactions"],
    ["Jenkins", "jenkins"],
    ["Postman", "postman"],
    ["Vitest", "vitest"],
    ["Linux", "linux"],
  ],
];

// How I work with models, under the logos.
export const practices = ["Tool calling", "Agentic workflows", "Structured outputs", "Multi-model routing", "Guardrails & fallbacks", "Observability"];

// The essays, in order (each slug is a file in content/essays/).
export const essays = [
  { slug: "kavach", title: "Confidently wrong" },
  { slug: "leetcode", title: "Show your work" },
];
