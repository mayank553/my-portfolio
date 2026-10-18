// All site copy lives here. Edit text in this file; components only render it.

export type Link = { label: string; href: string; external?: boolean };

// ---------------------------------------------------------------- identity

export const person = {
  name: "Mayank Bhardwaj",
  role: "Senior Business Analyst",
  city: "Gurugram",
  email: "mbhardwaj2323@gmail.com",
  linkedin: {
    label: "linkedin.com/in/mayank-bhardwaj0707",
    href: "https://www.linkedin.com/in/mayank-bhardwaj0707",
  },
  resume: "/Mayank_Bhardwaj_Resume.pdf",
};

export const meta = {
  title: "Mayank Bhardwaj · Senior Business Analyst",
  description: "I scope products, then build them.",
};

// ---------------------------------------------------------------- nav + footer

export const nav: Link[] = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Thinking", href: "/#thinking" },
  { label: "Contact", href: "/#contact" },
];

export const footer = {
  copyright: "© 2026 Mayank Bhardwaj",
  hint: "Press / to jump anywhere",
};

// ---------------------------------------------------------------- hero

export const hero = {
  eyebrow: ["Mayank Bhardwaj", "Senior Business Analyst · Gurugram"],
  headline: [
    { text: "Scope.", accent: false },
    { text: "Build.", accent: false },
    { text: "Ship.", accent: true },
  ],
  lede: "I scope products, then build them.",
  ledeMore: "Four years of turning messy business problems into clear specs, and lately into working prototypes.",
  actions: [
    { label: "See the work", href: "#work", variant: "solid" },
    { label: "Get in touch", href: "#contact", variant: "outline" },
  ] as const,
  portraitAlt: "Mayank Bhardwaj in a dark suit, arms crossed, smiling",
  tags: {
    unit: ["Unit MB-07", "Spec → Build"],
    certs: ["PSPO I", "Azure Fundamentals"],
  },
};

// ---------------------------------------------------------------- facts

export type Fact = { value: number; suffix: string; prefix?: string; label: string };

export const facts: Fact[] = [
  { value: 70, suffix: "+", label: "user stories, epics and PRDs written at Engagifii" },
  { value: 35, suffix: "%", label: "less manual work from the event duplication flow" },
  { value: 100, suffix: "+", label: "feature requests prioritised into roadmaps" },
  { value: 98, suffix: "%", label: "defect-free delivery (up to), after UAT I ran" },
];

// ---------------------------------------------------------------- pattern

export const pattern = {
  label: "The pattern",
  lead: "A system makes a promise. When it breaks,",
  accent: "the person relying on it pays.",
  tail: "I design for that person.",
  rows: [
    { area: "Courts", promise: "A hearing date", reality: "Moves without notice" },
    { area: "Travel", promise: "“3x refund”", reality: "Mostly voucher" },
    { area: "Streaming", promise: "“Search”", reality: "Can't find the scene you remember" },
    { area: "Appliances", promise: "A free warranty", reality: "Lost with the invoice" },
    { area: "Health", promise: "“30 minutes”", reality: "One to three days" },
  ],
};

// ---------------------------------------------------------------- experience

export type Job = {
  dates: string;
  title: string;
  company: string;
  city: string;
  points: string[];
};

export const experience = {
  index: "03",
  label: "Experience",
  title: "Where I've done it",
  jobs: [
    {
      dates: "Dec 2025 – Now",
      title: "Senior Business Analyst",
      company: "Engagifii",
      city: "Gurugram",
      points: [
        "Wrote 70+ user stories, epics, PRDs and feature specs, translating complex association workflows into clear requirements.",
        "Built the Events, Accreditation and Training modules end to end, including event duplication with custom copy options and editable credits and dates, cutting manual work 35%.",
        "Built working full-stack concepts on existing APIs to surface requirement gaps before development.",
      ],
    },
    {
      dates: "Jun 2025 – Aug 2025",
      title: "Solution Consultant",
      company: "Kapture CX",
      city: "Bangalore",
      points: [
        "Turned needs from enterprise clients such as Croma and Airtel Payments Bank into PRDs and user stories.",
        "Designed 20+ wireframes and chatbot flows with UX and engineering.",
        "Kept a 10+ person agile team aligned with clients across the SDLC.",
      ],
    },
    {
      dates: "Mar 2022 – Dec 2024",
      title: "Senior Business Analyst",
      company: "Crescerance India",
      city: "Noida",
      points: [
        "Led requirement gathering from customer feedback, product data and business needs.",
        "Prioritised 100+ feature requests with PMs and mapped dependencies, risks and timelines.",
        "Designed 100+ test scenarios and ran UAT, reaching up to 98% defect-free releases.",
      ],
    },
    {
      dates: "Sep 2019 – Jan 2020",
      title: "Intern",
      company: "Ministry of Electronics and IT (MeitY)",
      city: "New Delhi",
      points: [
        "Designed the Blood Bank feature in the UMANG app, used by citizens across India.",
        "Wrote the PRD and finalised requirements with 5+ ministries.",
      ],
    },
  ] satisfies Job[],
  columns: [
    { title: "Education", items: ["MBA, NMIMS University, Mumbai", "B.Tech, NMIMS University, Mumbai"] },
    {
      title: "Certifications",
      items: ["PSPO I (Scrum.org)", "Microsoft Certified: Azure Fundamentals", "Power Query and DAX (Udemy)"],
    },
    {
      title: "Toolkit",
      items: [
        "Jira, ADO, Asana, Miro, Figma, Draw.io",
        "SQL, Postman, Power BI",
        "JavaScript, Python, Cursor, Lovable, Google Stitch",
      ],
    },
  ],
};

// ---------------------------------------------------------------- thinking

export type Quote = { context: string; text: string; stat?: { value: string; label: string } };

export const thinking = {
  index: "04",
  label: "Thinking",
  title: "In my own words",
  intro: "Comments I've left on LinkedIn about AI, product work and the job itself.",
  quotes: [
    {
      context: "On AI agents breaching Indian systems",
      text: "Airlines do not get to decide whether a near miss is worth reporting. AI agents now operate inside banks and businesses, yet their failures surface only through voluntary admission.",
    },
    {
      context: "On PM job descriptions",
      text: "“Must be comfortable with ambiguity.” Translation: we have no roadmap, no PRD, and no idea what we're building. Good luck.",
      stat: { value: "17.9K", label: "impressions on a comment" },
    },
    {
      context: "On 1,500 AI agents rebuilding Slack",
      text: "Automating chaos doesn't create order. It just makes the chaos more expensive.",
    },
  ] satisfies Quote[],
};

// ---------------------------------------------------------------- contact

export const contact = {
  index: "05",
  label: "Contact",
  headline: "Have a problem worth",
  accent: "scoping?",
  line: "I write the spec and build the prototype. The fastest way to reach me is email.",
  copied: "Email copied",
  resumeLabel: "Download résumé",
};
