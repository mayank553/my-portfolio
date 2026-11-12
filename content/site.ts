// All site text lives here, taken only from CONTENT.md (the source of truth).
// Components render it; they hold no copy of their own.
// Any string wrapped in {{ }} is a visible placeholder for Mayank to fill.

export type Link = { label: string; href: string; external?: boolean };

export const isPlaceholder = (s: string) => /^\{\{.*\}\}$/.test(s.trim());

// ---------------------------------------------------------------- 1. identity

export const person = {
  name: "Mayank Bhardwaj",
  role: "Senior Business Analyst",
  location: "Gurugram, India",
  email: "mbhardwaj2323@gmail.com",
  linkedin: {
    label: "linkedin.com/in/mayank-bhardwaj0707",
    href: "https://www.linkedin.com/in/mayank-bhardwaj0707",
  },
  resume: "/Mayank_Bhardwaj_Resume.pdf",
};

const headline = "From requirement to working product: I write the PRD, then ship the prototype that proves it.";
const supportingLine =
  "Four years of turning messy business problems into clear specs, and lately into working prototypes.";

export const meta = {
  title: `${person.name} · ${person.role}`,
  description: supportingLine,
  /** text drawn on the share (OG) image */
  og: { name: person.name, role: person.role, headline },
};

// ---------------------------------------------------------------- functional UI labels

export const ui = {
  skipLink: "Skip to content",
  homeLabel: `${person.name}, home`,
  primaryNav: "Primary",
  command: "Command",
  footerHint: "Press / to open the command menu",
  copyright: `© 2026 ${person.name}`,
  notFound: { code: "404", title: "Page not found.", back: "Back to home" },
  emailCopied: "Email copied",
  emailSelected: "Selected. Press Ctrl+C to copy",
  copyEmail: "Copy email",
  downloadResume: "Download résumé",
  readCase: "Read the case study",
  caseIndex: "Case study index",
  allWork: "All case studies",
  nextCase: "Next case study",
  swipeHint: "Swipe for all columns →",
  imageTags: { before: "Before", after: "After" },
  portraitAlt: "Mayank Bhardwaj in a dark suit, arms crossed, smiling",
};

// ---------------------------------------------------------------- nav

export const nav: Link[] = [
  { label: "Case studies", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "In my own words", href: "/#thinking" },
  { label: "Contact", href: "/#contact" },
];

// ---------------------------------------------------------------- 2. hero

export const hero = {
  headline,
  supportingLine,
  primary: { label: "See the work", href: "#work" },
  secondary: { label: "Get in touch", href: "#contact" },
};

// ---------------------------------------------------------------- 3. at a glance

export const glance = {
  title: "At a glance",
  items: [
    { value: "70+", label: "user stories, epics and PRDs written at Engagifii" },
    { value: "35%", label: "less manual work from the event duplication flow" },
    { value: "100+", label: "feature requests prioritised into roadmaps" },
    { value: "Up to 98%", label: "defect-free releases after UAT" },
  ],
};

// ---------------------------------------------------------------- 4.6 theme across the work

export const theme = {
  title: "Theme across the work",
  statement: "A system makes a promise. When it breaks, the person relying on it pays. I design for that person.",
  rows: [
    { area: "Courts", promise: "a hearing date", reality: "moves without notice" },
    { area: "Travel", promise: '"3x refund"', reality: "mostly voucher" },
    { area: "Streaming", promise: '"search"', reality: "can't find the scene you remember" },
    { area: "Appliances", promise: "a free warranty", reality: "lost with the invoice" },
    { area: "Health", promise: '"30 minutes"', reality: "one to three days" },
  ],
};

/** "Courts: a hearing date → moves without notice" — each case's one-line hook */
const themeLine = (area: string) => {
  const row = theme.rows.find((r) => r.area === area)!;
  return `${row.area}: ${row.promise} → ${row.reality}`;
};

// ---------------------------------------------------------------- 4. case studies

export type PillKind = "shipped" | "improvement" | "concept" | "teardown";

export type SolutionStep = { title: string; caption: string; images: string[] };

/** One numbered section on a case page. Each case lists only the blocks CONTENT.md supports. */
export type CaseBlock =
  | { type: "text"; title: string; paragraphs: string[]; images?: string[] }
  | { type: "list"; title: string; items: string[] }
  | { type: "table"; title: string; columns: string[]; rows: string[][] }
  | { type: "steps"; title: string; steps: SolutionStep[] }
  | { type: "callout"; title: string; text: string }
  | { type: "metrics"; title: string; label: string; items: string[] };

export type CaseStudy = {
  slug: string;
  index: string;
  title: string;
  pill: { label: string; kind: PillKind };
  hook: string;
  meta: { label: string; value: string }[];
  cta?: Link;
  blocks: CaseBlock[];
};

const targetLabel = "Target metrics, not results.";

export const work = {
  title: "Case studies",
};

export const cases: CaseStudy[] = [
  {
    slug: "adalattrack",
    index: "01",
    title: "AdalatTrack",
    pill: { label: "Shipped", kind: "shipped" },
    hook: themeLine("Courts"),
    meta: [
      { label: "For", value: "Indian litigants, advocates, and legal-aid NGOs" },
      { label: "Role", value: "Scoped through a phased PRD; built end to end" },
      {
        label: "Stack",
        value:
          "React + TypeScript frontend; Supabase backend (PostgreSQL with row-level security, Edge Functions, scheduled jobs); eCourts partner API; Twilio (SMS); Anthropic API (summaries)",
      },
    ],
    cta: { label: "Open AdalatTrack", href: "{{TODO: ADALATTRACK_URL}}", external: true },
    blocks: [
      {
        type: "text",
        title: "Problem",
        paragraphs: [
          "Litigants and advocates in India track cases across a fragmented court system — district courts, High Courts, the Supreme Court, NCLT, NCLAT, and consumer forums — each with its own portal and no unified view. Hearing dates shift with little notice, and missing one can set a case back months. Court orders arrive in dense legal language that ordinary litigants can't easily parse, leaving them dependent on their advocate for even a basic read on what just happened.",
        ],
      },
      {
        type: "text",
        title: "What it does",
        paragraphs: [
          "Pulls live case data from the national eCourts system into one dashboard to follow cases across every major forum, from district courts up to the Supreme Court and tribunals.",
        ],
        images: ["{{IMAGE: AdalatTrack dashboard}}"],
      },
      {
        type: "steps",
        title: "Flagship features",
        steps: [
          {
            title: "Automated SMS reminders",
            caption:
              "Automated SMS reminders ahead of each hearing, so a shifting date doesn't become a missed appearance.",
            images: ["{{IMAGE: SMS reminder on a phone}}"],
          },
          {
            title: "AI-generated order summaries",
            caption:
              "AI-generated order summaries that explain what was decided and what it means for the litigant, in plain language.",
            images: ["{{IMAGE: AI order summary screen}}"],
          },
        ],
      },
      {
        type: "list",
        title: "MVP ships",
        items: [
          "Case tracking",
          "Nightly auto-refresh of case status",
          "Hearing-history timelines",
          "Cause-list search",
          "Automated SMS reminders",
          "AI-generated order summaries",
        ],
      },
      {
        type: "callout",
        title: "Product decision",
        text: "Free and unlimited for individual users; billing deferred to a later phase.",
      },
    ],
  },
  {
    slug: "makemytrip",
    index: "02",
    title: "MakeMyTrip",
    pill: { label: "Product improvement", kind: "improvement" },
    hook: themeLine("Travel"),
    meta: [
      { label: "Scope", value: "MakeMyTrip trains, buses, and Myra AI assistant" },
      { label: "Research", value: "Dated Play Store reviews, creator videos, live app flows" },
    ],
    blocks: [
      {
        type: "text",
        title: "Problem",
        paragraphs: [
          'Reviews repeat three stories — refunds smaller than expected ("3x refund" that is mostly voucher), an AI assistant with no way out to a human, and buses leaving late with no warning.',
        ],
        images: ["{{IMAGE: Play Store reviews, reviewer names and photos blurred}}"],
      },
      {
        type: "list",
        title: "Prioritised persona",
        items: ["Families booking as a group — Nilesh & Kavita Sharma, Pune", "{{TODO: confirm persona name/city}}"],
      },
      {
        type: "steps",
        title: "The fixes",
        steps: [
          {
            title: "Refund clarity",
            caption:
              'Show the ₹2,595 figure split into cash vs voucher; tag the plan "Ideal for solo passengers"; short explainer at purchase.',
            images: ["{{IMAGE: refund screen, before}}", "{{IMAGE: refund split, after}}"],
          },
          {
            title: "Way out of the AI loop",
            caption:
              'When Myra detects a complex or repeated issue, offer "Talk to a Travel Expert" (live chat or guaranteed callback) with booking context attached.',
            images: ["{{IMAGE: Myra chat, before}}", "{{IMAGE: Myra handoff to a Travel Expert, after}}"],
          },
          {
            title: "Bus reliability",
            caption:
              'Per-operator on-time departure %, on-time arrival %, average delay, cancellations, and a "Tracking available" filter.',
            images: ["{{IMAGE: bus listing, before}}", "{{IMAGE: operator punctuality card, after}}"],
          },
        ],
      },
      {
        type: "callout",
        title: "Data idea",
        text: 'Two one-tap prompts — "Has your bus departed?" and "Have you reached?" — create punctuality data MakeMyTrip doesn\'t have.',
      },
      {
        type: "metrics",
        title: "Target metrics",
        label: targetLabel,
        items: [
          "−30% refund-related tickets in 2 months",
          "CSAT ≥ 4.3 after human handoff",
          "35%+ prompt participation in 3 months",
          "+15% bookings for high on-time operators",
        ],
      },
    ],
  },
  {
    slug: "scenesense",
    index: "03",
    title: "SceneSense",
    pill: { label: "Product improvement", kind: "improvement" },
    hook: themeLine("Streaming"),
    meta: [{ label: "Product", value: "Netflix" }],
    cta: { label: "Open the prototype", href: "{{TODO: SCENESENSE_PROTOTYPE_URL}}", external: true },
    blocks: [
      {
        type: "text",
        title: "Problem",
        paragraphs: [
          '"I remember the scene but can\'t find it." Viewers recall a line or moment, not an episode number, and leave Netflix to search elsewhere.',
        ],
      },
      {
        type: "text",
        title: "How it works",
        paragraphs: [
          'Titles split into scenes; dialogue/subtitles, characters, actions and visual cues become one embedding per scene; the viewer types or speaks a memory; closest scene returned with episode, timestamp, thumbnail and "play this scene".',
          'Example query: "250 rupaye ka vada pav" (Hinglish, dialogue-based).',
        ],
        images: ["{{IMAGE: prototype search screen}}"],
      },
      {
        type: "table",
        title: "MVP and Phase 2",
        columns: ["Capability", "Phase"],
        rows: [
          ["Dialogue search", "MVP"],
          ["Character + context search", "MVP"],
          ["Jump-to-scene playback", "MVP"],
          ["Single result", "MVP"],
          ["Emotion search", "Phase 2"],
          ["Multi-scene playlists", "Phase 2"],
          ["Tone/intent queries", "Phase 2"],
        ],
      },
      {
        type: "callout",
        title: "Product decision",
        text: "Dialogue search ships first; viewer behaviour then produces the labels Phase 2 (emotion search) needs.",
      },
      {
        type: "metrics",
        title: "Target metrics",
        label: targetLabel,
        items: ["−40% exits to Google/YouTube", "+20% scene replays", "−60% time to find a scene"],
      },
    ],
  },
  {
    slug: "surety-plus",
    index: "04",
    title: "Surety Plus",
    pill: { label: "Product design concept", kind: "concept" },
    hook: themeLine("Appliances"),
    meta: [
      { label: "What", value: "A smart digital warranty locker for India's after-sales ecosystem." },
      { label: "Context", value: "Product Space sprint" },
    ],
    blocks: [
      {
        type: "text",
        title: "Problem",
        paragraphs: [
          "Invoices get misplaced; warranty and AMC deadlines are missed; consumers lose claims and pay for repairs that should be free.",
        ],
      },
      {
        type: "table",
        title: "MVP and Phase 2",
        columns: ["Capability", "Phase"],
        rows: [
          ["Invoice capture (Gmail, SMS, photos with OCR)", "MVP"],
          ["Device cards coloured active/expiring/expired", "MVP"],
          ["WhatsApp and push reminders 30, 7 and 1 day before expiry", "MVP"],
          ["Secure invoice locker", "MVP"],
          ["OEM integration and service booking", "Phase 2"],
          ["AMC/extended-warranty upsells", "Phase 2"],
          ["B2B white-label", "Phase 2"],
        ],
      },
      {
        type: "callout",
        title: "Product decision",
        text: "Solve one problem well; neutral across every brand and channel.",
      },
    ],
  },
  {
    slug: "tata-1mg",
    index: "05",
    title: "Tata 1mg",
    pill: { label: "Teardown", kind: "teardown" },
    hook: themeLine("Health"),
    meta: [],
    blocks: [
      {
        type: "text",
        title: "Problem",
        paragraphs: [
          "Despite strong brand trust, gaps in delivery reliability, diagnostics access, consultation transparency and post-purchase trust reduce confidence, repeat usage and retention.",
        ],
      },
      {
        type: "text",
        title: "Goal",
        paragraphs: ['Evolve from a healthcare app into a "trust-first digital health partner".'],
      },
      {
        type: "list",
        title: "Personas",
        items: [
          "Sunita (45, homemaker)",
          "Paritosh (30, working professional)",
          "Ramesh (67, elderly dependent)",
          "Atharv (21, student)",
          "Prerna (30, new parent)",
        ],
      },
      {
        type: "table",
        title: "Top pain points (RICE)",
        columns: ["Rank", "Pain point"],
        rows: [
          ["1", 'Delivery promise mismatch ("30 min" shown, 1–3 days actual)'],
          ["2", "Delivery delays"],
          ["3", "Delayed refunds (5–7 days)"],
          ["4", "Faulty medical devices"],
          ["5", "Lab access & delayed collections"],
          ["6", "Doctor auto-assignment without profiles"],
          ["7", "Confusing report sharing"],
        ],
      },
      {
        type: "list",
        title: "Proposed solutions",
        items: [
          "Dynamic ETA system",
          "Smart refills & local inventory matching",
          "Lab expansion + at-home scans",
          "Guaranteed time-slot booking",
          "Doctor choice layer",
          "Integrated health records",
          "Instant refunds & quality seal",
          "Priority for Gold members",
        ],
      },
      {
        type: "callout",
        title: "North star",
        text: "% of users completing refills/tests without disruption (on-time delivery, correct stock, valid consult)",
      },
      {
        type: "list",
        title: "Supporting metrics",
        items: [
          "Fewer ETA gaps and support tickets",
          "More auto-refills and repeat purchases",
          "Higher diagnostic-to-consult conversion",
          "Higher NPS and retention",
          "Better cross-sell (medicines → diagnostics → consults)",
        ],
      },
    ],
  },
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);

// ---------------------------------------------------------------- 5. experience + 6. education

export type Job = { title: string; company: string; city: string; dates: string; points: string[] };

export const experience = {
  title: "Experience",
  jobs: [
    {
      title: "Senior Business Analyst",
      company: "Engagifii",
      city: "Gurugram",
      dates: "Dec 2025 – Present",
      points: [
        "Wrote 70+ user stories, epics, PRDs and feature specs translating complex association workflows into clear requirements.",
        "Built the Events, Accreditation and Training modules end to end, including event duplication with custom copy options, cutting manual work by 35%.",
        "Built working full-stack product concepts on existing APIs to surface requirement gaps before development.",
      ],
    },
    {
      title: "Solution Consultant",
      company: "Kapture CX",
      city: "Bangalore",
      dates: "Jun 2025 – Aug 2025",
      points: [
        "Translated needs from enterprise clients such as Croma and Airtel Payments Bank into PRDs and user stories.",
        "Designed 20+ wireframes and chatbot flows with UX designers and engineers.",
        "Kept a 10+ person agile team aligned with clients across the SDLC.",
      ],
    },
    {
      title: "Senior Business Analyst",
      company: "Crescerance India",
      city: "Noida",
      dates: "Mar 2022 – Dec 2024",
      points: [
        "Led requirement gathering from customer feedback, product data and business needs.",
        "Prioritised 100+ feature requests with product managers; mapped dependencies, risks and release timelines.",
        "Designed 100+ test scenarios and ran UAT, reaching up to 98% defect-free releases.",
      ],
    },
    {
      title: "Intern",
      company: "Ministry of Electronics and IT (MeitY)",
      city: "New Delhi",
      dates: "Sep 2019 – Jan 2020",
      points: [
        "Designed the Blood Bank feature in the UMANG app.",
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
      title: "Tools",
      items: [
        "Jira, Azure DevOps, Asana, Miro, Figma, Draw.io",
        "SQL, Postman, Power BI",
        "JavaScript, Python, Cursor, Lovable, Google Stitch",
      ],
    },
  ],
};

// ---------------------------------------------------------------- 7. in my own words (quoted exactly)

export type Quote = { context: string; text: string; stat?: string };

export const thinking = {
  title: "In my own words",
  quotes: [
    {
      context: "On AI agents breaching Indian systems",
      text: "The breaches themselves are serious, but the deeper concern is that detection depended on the AI labs choosing to disclose. Aviation offers a useful contrast. Airlines do not get to decide whether a near miss is worth reporting; mandatory incident reporting is precisely why flying became so safe. AI agents now operate inside banks and businesses, yet their failures surface only through voluntary admission.",
    },
    {
      context: "On PM job descriptions",
      text: 'This one is my favorite: "Must be comfortable with ambiguity", translation: we have no roadmap, no PRD, and no idea what we\'re building. Good luck.',
      stat: "17,899 impressions",
    },
    {
      context: "On 1,500 AI agents rebuilding Slack",
      text: "Automating chaos doesn't create order. It just makes the chaos more expensive.",
    },
  ] satisfies Quote[],
};

// ---------------------------------------------------------------- 8. contact

export const contact = {
  headline: "Have a problem worth scoping?",
  line: "I write the spec and build the prototype. The fastest way to reach me is email.",
};

// ---------------------------------------------------------------- command palette

export type CommandId =
  | "work"
  | "experience"
  | "thinking"
  | "contact"
  | "top"
  | "adalattrack"
  | "makemytrip"
  | "scenesense"
  | "surety-plus"
  | "tata-1mg"
  | "email"
  | "resume";

export const palette = {
  label: "Command menu",
  placeholder: "Type a command…",
  empty: "No matching command.",
  groups: [
    {
      heading: "Jump to",
      items: [
        { id: "work", label: "work", hint: "Case studies" },
        { id: "experience", label: "experience", hint: "Experience" },
        { id: "thinking", label: "thinking", hint: "In my own words" },
        { id: "contact", label: "contact", hint: "Contact" },
        { id: "top", label: "top", hint: "Back to top" },
      ],
    },
    {
      heading: "Case studies",
      items: cases.map((c) => ({
        id: c.slug as CommandId,
        label: c.title.toLowerCase().replace(/\s+/g, ""),
        hint: c.pill.label,
      })),
    },
    {
      heading: "Do",
      items: [
        { id: "email", label: "email", hint: "Copy email address", keywords: ["mail"] },
        { id: "resume", label: "resume", hint: "Open the résumé", keywords: ["cv", "résumé"] },
      ],
    },
  ] as { heading: string; items: { id: CommandId; label: string; hint: string; keywords?: string[] }[] }[],
};
