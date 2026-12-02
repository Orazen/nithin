/**
 * Portfolio content based on Nithin's public profile and experience.
 * The animated cursors use the short tags in TEAM as technical workstreams.
 */
export const SITE = {
  logo: "nithin.",
  title: "Nithin Emmanuel | Python Developer and GenAI Engineer",
  description:
    "Nithin Emmanuel builds Python APIs, GenAI and LLM applications, RAG pipelines, and Text2SQL systems.",
  nav: ["Work", "About", "Services", "Process", "Contact"],
  talk: "Let's connect",
  first: "Nithin",
  name: "Nithin Emmanuel",
  hello: "Hi, I'm Nithin",
  line: ["I build [GenAI]", "for {real work.}"],
  intro:
    "Python developer building LLM applications, retrieval-augmented pipelines, Text2SQL systems, and tested backend APIs.",
  primary: { label: "Explore my work", href: "#work" },
  secondary: { label: "About me", href: "#about" },
  notes: ["RAG pipelines", "Text2SQL", "Python APIs"],
  available: "Hyderabad, India",
  stats: [
    { value: 2024, suffix: "", label: "Python Dev since" },
    { value: 4, suffix: "", label: "GenAI core tools" },
    { value: 2, suffix: "", label: "Python web frameworks" },
  ],
  portrait: "/images/nithin-cutout.png",
  version: "© 2026 Nithin Emmanuel",
  team: [
    { name: "Python" },
    { name: "RAG" },
    { name: "LLM" },
    { name: "SQL" },
    { name: "API" },
    { name: "Data" },
    { name: "Search" },
    { name: "Tests" },
  ],
  agents: 20,
  layers: 248,
};

export const TEAM = SITE.team;

/** Technologies listed in Nithin's public skills profile. */
export const CLIENTS = [
  "Python",
  "FastAPI",
  "Flask",
  "LangChain",
  "LlamaIndex",
  "Milvus",
  "PostgreSQL",
  "pytest",
  "Docker",
];

/**
 * Experience areas from the current Python Developer role at Solix Technologies.
 * These are presented as focus areas because the source portfolio does not publish
 * standalone project case studies.
 */
export const WORK = [
  {
    id: "retrieval",
    name: "RAG + hybrid retrieval",
    kind: "GenAI",
    what: "GenAI and RAG features with LangChain, LlamaIndex, and Milvus.",
    period: "2024 — Present",
    tone: 2,
    visual: "rag",
    stack: ["LangChain", "LlamaIndex", "Milvus"],
  },
  {
    id: "text2sql",
    name: "Text2SQL / NL2SQL",
    kind: "GenAI",
    what: "Natural-language-to-SQL pipelines for querying structured data.",
    period: "2024 — Present",
    tone: 4,
    visual: "sql",
    stack: ["Python", "LLMs", "SQL"],
  },
  {
    id: "backend",
    name: "APIs + async workers",
    kind: "Backend",
    what: "REST APIs and data-processing workers using Python, Flask, and FastAPI.",
    period: "2024 — Present",
    tone: 1,
    visual: "api",
    stack: ["Python", "FastAPI", "Flask", "pytest"],
  },
];

export const FILTERS = ["All", "GenAI", "Backend"];

/** Profile and education facts from Nithin's public About page. */
export const ABOUT = {
  photo: "/images/nithin-cutout.png",
  lead:
    "I'm Nithin Emmanuel, a Python Developer in Hyderabad. I build and maintain backend APIs and async data workers, and develop GenAI features across RAG, hybrid retrieval, and Text2SQL.",
  facts: [
    ["Based in", "Hyderabad, India"],
    ["Current role", "Python Developer · Solix Technologies"],
    ["M.Tech studies", "Computer Science · Vaagdevi College of Engineering"],
    ["B.Tech", "Cyber Security · 2020–2024"],
  ],
  tools: [
    "Python",
    "FastAPI",
    "Flask",
    "LangChain",
    "LlamaIndex",
    "Milvus",
    "PostgreSQL",
    "pytest",
    "Docker",
    "Postman",
    "Git",
    "Jira",
  ],
};

/** Capability areas derived from the published role and skills. */
export const SERVICES = [
  {
    title: "GenAI + retrieval",
    text: "RAG and hybrid retrieval features built around real data and user questions.",
    items: ["LangChain", "LlamaIndex", "Milvus"],
    tone: 2,
  },
  {
    title: "Text2SQL",
    text: "Natural-language-to-SQL pipelines that connect questions with structured data.",
    items: ["NL2SQL", "Python", "SQL"],
    tone: 3,
  },
  {
    title: "Backend systems",
    text: "API and async worker foundations for dependable application workflows.",
    items: ["FastAPI", "Flask", "pytest"],
    tone: 1,
  },
  {
    title: "Data workflows",
    text: "Async data processing with tests around the parts that need to stay dependable.",
    items: ["PostgreSQL", "pytest", "Docker"],
    tone: 5,
  },
];

/** A simple, practical path for taking an application from idea to reliable use. */
export const STEPS = [
  {
    title: "Understand",
    text: "Clarify the user question, the data available, and the constraints around the workflow.",
    out: "Problem · data · scope",
    tone: 5,
  },
  {
    title: "Design",
    text: "Choose the right retrieval or SQL path and define how the system should handle uncertainty.",
    out: "Flow · boundaries",
    tone: 6,
  },
  {
    title: "Build",
    text: "Connect the GenAI workflow to clear Python APIs and asynchronous services.",
    out: "API · pipeline",
    tone: 2,
  },
  {
    title: "Evaluate",
    text: "Add tests, inspect failures, and improve the system against real usage.",
    out: "Tests · iteration",
    tone: 1,
  },
];

/** Engineering principles, not client testimonials. */
export const QUOTES = [
  {
    label: "Workflow first",
    text: "Start with the user's question. Let the workflow decide where the model belongs.",
    tone: 2,
  },
  {
    label: "Retrieval should be visible",
    text: "A useful answer begins with data you can find, inspect, and trust.",
    tone: 4,
  },
  {
    label: "Keep the system grounded",
    text: "Put reliable APIs and meaningful tests around the clever part.",
    tone: 6,
  },
];

export const CONTACT = {
  big: ["Let's build", "something [useful]."],
  line:
    "Have a Python, GenAI, RAG, or Text2SQL project in mind? Send a note and let's talk through it.",
  email: "nithinpolepaka@gmail.com",
  zone: "Asia/Kolkata",
  city: "Hyderabad, India",
  socials: [
    ["GitHub", "https://github.com/nithinpolepaka"],
    [
      "LinkedIn",
      "https://www.linkedin.com/in/nithin-emmanuel-polepaka-2b026a352/",
    ],
  ],
};
