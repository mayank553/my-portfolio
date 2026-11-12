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
  { label: "Usage", href: "/#work" },
  { label: "Specs", href: "/#specs" },
  { label: "Experience", href: "/#experience" },
  { label: "Hire", href: "/#contact" },
];

export const footer = {
  copyright: "© 2026 Mayank Bhardwaj",
  hint: "Press / to jump anywhere",
};

// ---------------------------------------------------------------- command palette

export type CommandId =
  | "work"
  | "adalattrack"
  | "makemytrip"
  | "scenesense"
  | "suretyplus"
  | "1mg"
  | "experience"
  | "thinking"
  | "contact"
  | "email"
  | "resume"
  | "bw"
  | "top";

export const palette = {
  placeholder: "Type a command…",
  empty: "No match. Try work, email or bw.",
  groups: [
    {
      heading: "Jump to",
      items: [
        { id: "work", label: "work", hint: "Five problems, one pattern" },
        { id: "experience", label: "experience", hint: "Where I've done it" },
        { id: "thinking", label: "thinking", hint: "In my own words" },
        { id: "contact", label: "contact", hint: "Have a problem worth scoping?" },
        { id: "top", label: "top", hint: "Back to the start" },
      ],
    },
    {
      heading: "Cases",
      items: [
        { id: "adalattrack", label: "adalattrack", hint: "Shipped · court date reminders" },
        { id: "makemytrip", label: "makemytrip", hint: "Product improvement · refunds and buses" },
        { id: "scenesense", label: "scenesense", hint: "Product improvement · scene search", keywords: ["netflix"] },
        { id: "suretyplus", label: "suretyplus", hint: "Concept · warranty locker", keywords: ["surety", "warranty"] },
        { id: "1mg", label: "1mg", hint: "Teardown · Tata 1mg", keywords: ["tata", "health"] },
      ],
    },
    {
      heading: "Do",
      items: [
        { id: "email", label: "email", hint: "Copy mbhardwaj2323@gmail.com" },
        { id: "resume", label: "resume", hint: "Open the PDF", keywords: ["cv", "résumé"] },
        { id: "bw", label: "bw", hint: "Signal off: pure chrome. Again to undo.", keywords: ["mono", "black", "white"] },
      ],
    },
  ] as { heading: string; items: { id: CommandId; label: string; hint: string; keywords?: string[] }[] }[],
  bwOn: "Signal off. Type bw again to bring it back.",
  bwOff: "Signal back on.",
};

export const loader = { words: ["Loading", "Scoping", "Shipping"] };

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

// ---------------------------------------------------------------- product launch home

export const launch = {
  hero: {
    identity: { name: "Mayank Bhardwaj", role: "Senior Business Analyst" },
    headline: "Made for messy requirements. Built to ship.",
    ring: "Scope → Build → Ship",
    lede:
      "I write the spec, build the prototype, and make the trade-offs visible before a team spends two sprints discovering them.",
    primary: { label: "See usage", href: "#work" },
    secondary: { label: "Hire Mayank", href: "#contact" },
  },
  keyBenefit: {
    eyebrow: "Key benefit",
    title: "Writes the spec. Builds the prototype.",
    body:
      "A builder BA for teams that need requirements translated into working product shape: PRDs, user stories, flows, APIs, prototypes, and the uncomfortable questions in between.",
    proof: ["PRDs and epics", "Clickable flows", "Full-stack prototypes", "UAT-ready scenarios"],
  },
  usage: {
    eyebrow: "Usage",
    title: "Five places the product has been used.",
    intro: "Each beat is short on purpose. Recruiters skim. Reality, sadly, does not.",
  },
  specs: {
    eyebrow: "Specs",
    title: "Operational specifications.",
    rows: [
      { label: "Output", value: "70+ user stories & PRDs" },
      { label: "Efficiency", value: "35% less manual work" },
      { label: "Prioritisation", value: "100+ features prioritised" },
      { label: "Release quality", value: "up to 98% defect-free releases" },
      { label: "Power source", value: "chai" },
      { label: "Known issue", value: "will ask 'why' twice" },
    ],
  },
  experience: {
    eyebrow: "Experience",
    title: "Readable in 20 seconds.",
    lines: [
      "Engagifii - Senior BA: 70+ specs, Events/Accreditation/Training modules, 35% less manual event work.",
      "Kapture CX - Solution Consultant: PRDs, user stories, 20+ wireframes and chatbot flows for enterprise clients.",
      "Crescerance - Senior BA: 100+ feature requests prioritised, 100+ UAT scenarios, up to 98% defect-free releases.",
      "MeitY - Intern: PRD and requirements for the UMANG Blood Bank feature.",
    ],
    education: ["MBA, NMIMS University, Mumbai", "B.Tech, NMIMS University, Mumbai"],
    certifications: ["PSPO I", "Microsoft Certified: Azure Fundamentals", "Power Query and DAX"],
  },
  comparison: {
    eyebrow: "Comparison",
    title: "Same document handoff. Different ending.",
    columns: [
      {
        label: "Typical BA",
        value: "Hands off a document. The team finds the product gaps later.",
      },
      {
        label: "Mayank",
        value: "Hands off a document and a working prototype. The gaps become visible earlier.",
      },
    ],
  },
  voices: {
    eyebrow: "Voices",
    title: "Things I have said in public.",
    intro: "Real LinkedIn comments only. No borrowed applause.",
  },
  hire: {
    eyebrow: "Hire",
    title: "Bring the messy requirement.",
    body: "I will help turn it into a clear spec, a usable prototype, and fewer surprised engineers.",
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

// ---------------------------------------------------------------- work

/** Any string wrapped in {{ }} is a placeholder for Mayank to fill; the UI renders it as a visible slot. */
export const isPlaceholder = (s: string) => /^\{\{.*\}\}$/.test(s.trim());

export type PillKind = "shipped" | "improvement" | "concept" | "teardown";
export type MockKind = "adalattrack" | "makemytrip" | "scenesense" | "surety" | "onemg";

export type SolutionStep = {
  title: string;
  caption: string;
  /** image placeholders; two entries render as a before/after pair */
  images: string[];
};

export type CaseStudy = {
  slug: string;
  index: string;
  title: string;
  pill: { label: string; kind: PillKind };
  meta: { label: string; value: string }[];
  hook: string;
  problem: string;
  pointsLabel: string;
  points: string[];
  productCall: string;
  metrics?: string[];
  northStar?: string;
  cta?: Link;
  mock: MockKind;
  mockLabel: "Illustrative" | "Concept" | "Prototype";
  page: {
    timeline: string;
    tools: string;
    evidence: { text: string[]; images: string[]; note?: string };
    persona: { name: string; summary: string; why: string; label?: string };
    prioritisation: { method: string; columns: string[]; rows: string[][] };
    solution: SolutionStep[];
    next: string[];
    brandNote?: string;
  };
};

export const work = {
  index: "01",
  label: "Selected work",
  title: "Five problems, one pattern",
  intro:
    "Each project is labelled for what it is: shipped, a redesign of a live product, a product design concept, or a teardown.",
  metricsLabel: "Target metrics, not results.",
  productCallLabel: "The product call",
  readMore: "Read the case",
};

export const cases: CaseStudy[] = [
  {
    slug: "adalattrack",
    index: "01",
    title: "AdalatTrack",
    pill: { label: "Shipped", kind: "shipped" },
    meta: [
      { label: "Role", value: "Product, PRD and full-stack build" },
      { label: "Stack", value: "React, TypeScript, Supabase, eCourts partner API, Twilio, Anthropic API" },
      { label: "For", value: "Litigants, advocates, legal-aid NGOs" },
    ],
    hook: "Court dates move without warning. AdalatTrack warns you first, then explains the order in plain language.",
    problem:
      "Indian cases live across district courts, High Courts, the Supreme Court, NCLT, NCLAT and consumer forums, each with its own portal. A shifted hearing can set a case back months, and orders arrive in language most litigants can't read.",
    pointsLabel: "What I built",
    points: [
      "One dashboard for cases across every major forum, on live eCourts data.",
      "SMS reminders before each hearing, plus a nightly refresh that catches date changes.",
      "AI order summaries: what was decided, and what it means.",
      "Hearing-history timelines and cause-list search on Supabase (Postgres with row-level security, Edge Functions, scheduled jobs). Scoped through a phased PRD.",
    ],
    productCall:
      "Free and unlimited for individual users. Billing waits for a later phase, so the people who most need the reminder are never priced out of it.",
    cta: { label: "Try AdalatTrack ↗", href: "{{ADALATTRACK_URL}}", external: true },
    mock: "adalattrack",
    mockLabel: "Illustrative",
    page: {
      timeline: "{{TIMELINE}}",
      tools: "React, TypeScript, Supabase, eCourts partner API, Twilio, Anthropic API",
      evidence: {
        text: [
          "Six kinds of forum, six portals, no shared view. A litigant with one case in a district court and an appeal in a High Court checks two systems that don't talk to each other.",
          "Hearing dates shift with little notice. Missing one can set a case back months. Orders arrive in dense legal language, so most people wait for their advocate to explain what just happened.",
        ],
        images: ["{{IMAGE: AdalatTrack dashboard with cases from more than one forum}}"],
      },
      persona: {
        name: "The individual litigant",
        summary: "Has one or two live cases, no legal training, and finds out about a moved hearing too late.",
        why: "They carry the full cost of a missed date and have the least help. Advocates and NGOs benefit from the same reminders, but the litigant is who the free tier is for.",
      },
      prioritisation: {
        method: "Phased PRD",
        columns: ["Capability", "Phase", "Why"],
        rows: [
          ["Multi-forum case dashboard", "1", "Nothing else works until every case is in one place."],
          ["SMS hearing reminders + nightly date refresh", "1", "The core promise: you hear about a moved date before it costs you."],
          ["AI order summaries", "1", "Orders are unreadable without them."],
          ["Hearing timelines, cause-list search", "1", "Context for the next hearing."],
          ["Billing", "Later", "Individuals stay free and unlimited."],
        ],
      },
      solution: [
        {
          title: "Every case, one dashboard",
          caption: "Cases from any major forum on live eCourts data, with the next hearing up front.",
          images: ["{{IMAGE: AdalatTrack dashboard}}"],
        },
        {
          title: "Reminder before the hearing",
          caption: "An SMS before each hearing. The nightly refresh catches date changes and sends a new one.",
          images: ["{{IMAGE: SMS reminder on a phone}}"],
        },
        {
          title: "The order, in plain language",
          caption: "What was decided, and what it means for the next step.",
          images: ["{{IMAGE: AI order summary screen}}"],
        },
      ],
      next: ["{{WHAT YOU'D DO NEXT ON ADALATTRACK}}"],
      brandNote:
        "Product screens below use AdalatTrack's own branding: navy, cream, muted gold and a serif wordmark.",
    },
  },
  {
    slug: "makemytrip",
    index: "02",
    title: "MakeMyTrip",
    pill: { label: "Product improvement", kind: "improvement" },
    meta: [
      { label: "Product", value: "MakeMyTrip trains, buses, Myra AI" },
      { label: "Research", value: "Dated Play Store one-star reviews, creator videos, live app flows" },
      { label: "For", value: "Families booking as a group (Nilesh & Kavita Sharma, Pune)" },
    ],
    hook: "A “3x refund” that is mostly voucher. I redesigned the promise so travellers know what they are buying.",
    problem:
      "Recent one-star reviews kept repeating three stories: refunds smaller than expected, an AI assistant with no way out to a human, and buses that leave late with no warning. Families with group bookings hit all three.",
    pointsLabel: "The fixes",
    points: [
      "Refund clarity: split the single ₹2,595 figure into cash (₹865, back to the payment method) and voucher (₹1,730); tag the plan “Ideal for solo passengers”; add a short picture-in-picture explainer at purchase.",
      "A way out of the AI loop: when Myra detects a complex, emotional or repeated issue, it offers “Talk to a Travel Expert” by live chat or a guaranteed callback window, with booking context already attached.",
      "Bus reliability you can see: per-operator on-time departure %, on-time arrival %, average delay, cancellations (e.g. 5/42), and a “Tracking available” filter.",
    ],
    productCall:
      "MakeMyTrip has no punctuality data, so the feature creates it. Two one-tap prompts, “Has your bus departed?” and “Have you reached?”, turn passengers into the tracking system.",
    metrics: [
      "−30% refund-related tickets in 2 months",
      "CSAT ≥ 4.3 after human handoff",
      "35%+ prompt participation in 3 months",
      "+15% bookings for high on-time operators",
    ],
    mock: "makemytrip",
    mockLabel: "Concept",
    page: {
      timeline: "{{TIMELINE}}",
      tools: "Play Store review mining, creator videos, live app flows, Figma",
      evidence: {
        text: [
          "Dated one-star reviews on the Play Store, read in order, told the same three stories again and again: the refund was smaller than promised, Myra wouldn't hand over to a person, and the bus left late without a word.",
        ],
        images: [
          "{{IMAGE: one-star reviews, reviewer names and avatars blurred}}",
          "{{IMAGE: current refund screen, phone number and email blurred}}",
        ],
        note: "Reviewer names, avatars and personal contact details are blurred in every screenshot.",
      },
      persona: {
        name: "Nilesh & Kavita Sharma, Pune",
        summary: "Book trains and buses for the whole family in one go.",
        why: "A group booking multiplies every failure: a voucher-heavy refund on four tickets, a stuck chat while everyone waits, a late bus with children on board. They hit all three problems at once.",
        label: "Illustrative persona",
      },
      prioritisation: {
        method: "Impact / effort",
        columns: ["Fix", "Problem it answers", "Impact", "Effort"],
        rows: [
          ["Refund split: cash vs voucher", "Refund smaller than expected", "{{IMPACT}}", "{{EFFORT}}"],
          ["Talk to a Travel Expert", "No way out of the AI loop", "{{IMPACT}}", "{{EFFORT}}"],
          ["Operator punctuality + tracking filter", "Late buses, no warning", "{{IMPACT}}", "{{EFFORT}}"],
        ],
      },
      solution: [
        {
          title: "Refund clarity",
          caption: "One ₹2,595 figure becomes cash ₹865 back to the payment method and voucher ₹1,730, with the plan tagged “Ideal for solo passengers”.",
          images: ["{{IMAGE: refund screen, before}}", "{{IMAGE: refund split, after}}"],
        },
        {
          title: "A way out of the AI loop",
          caption: "Complex, emotional or repeated issues get “Talk to a Travel Expert”: live chat or a guaranteed callback window, booking context attached.",
          images: ["{{IMAGE: Myra chat, before}}", "{{IMAGE: Myra handoff to a Travel Expert, after}}"],
        },
        {
          title: "Bus reliability you can see",
          caption: "Per-operator on-time departure and arrival, average delay, cancellations, and a “Tracking available” filter. Two one-tap prompts create the data.",
          images: ["{{IMAGE: bus listing, before}}", "{{IMAGE: operator punctuality card, after}}"],
        },
      ],
      next: ["{{WHAT YOU'D DO NEXT ON MAKEMYTRIP}}"],
    },
  },
  {
    slug: "scenesense",
    index: "03",
    title: "SceneSense",
    pill: { label: "Product improvement", kind: "improvement" },
    meta: [
      { label: "Product", value: "Netflix search" },
      { label: "Output", value: "Scoping deck and a clickable prototype" },
      { label: "Method", value: "Scene embeddings from subtitles, characters, actions, visual cues" },
    ],
    hook: "“I remember the scene, but I can't find it.” Search by what you remember, in the language you remember it in.",
    problem:
      "People recall a line or a moment, not an episode number. Today they scrub through episodes or leave Netflix for Google and YouTube.",
    pointsLabel: "How it works",
    points: [
      "Titles are split into scenes.",
      "Dialogue, characters, actions and visual cues become one embedding per scene.",
      "The viewer types or speaks a memory; the closest scene match comes back.",
      "Result: episode, timestamp, thumbnail and a “Play scene” button.",
    ],
    productCall:
      "Emotion search waits for Phase 2. It is subjective and needs a large labelled dataset. Dialogue search ships first, and what viewers replay becomes the labels Phase 2 needs.",
    metrics: ["−40% exits to Google/YouTube", "+20% scene replays", "−60% time spent finding scenes"],
    cta: { label: "Open the prototype ↗", href: "{{SCENESENSE_PROTOTYPE_URL}}", external: true },
    mock: "scenesense",
    mockLabel: "Prototype",
    page: {
      timeline: "{{TIMELINE}}",
      tools: "Scoping deck, clickable prototype",
      evidence: {
        text: [
          "Viewers remember a line, a character or a moment. Search today matches titles, cast and genres, so a memory like “the scene where he says 250 rupaye ka vada pav” returns nothing useful.",
          "The workaround is to scrub through episodes, or to leave for Google and YouTube.",
        ],
        images: ["{{IMAGE: prototype search screen}}"],
      },
      persona: {
        name: "The viewer with a half-remembered scene",
        summary: "Remembers what was said or what happened, often in Hinglish, never the episode number.",
        why: "This is the person who currently leaves the app to find the moment, and the one whose replays create Phase 2's labels.",
      },
      prioritisation: {
        method: "MVP vs Phase 2",
        columns: ["Capability", "Phase", "Why"],
        rows: [
          ["Dialogue search", "MVP", "Subtitles already exist; the most common way people remember a scene."],
          ["Character + context search", "MVP", "“The scene where Eleven flips the van.”"],
          ["Jump-to-scene playback", "MVP", "The answer is a moment, not a title page."],
          ["Single best result", "MVP", "One confident match beats a list."],
          ["Emotion search", "Phase 2", "Subjective; needs a large labelled dataset."],
          ["Multi-scene playlists", "Phase 2", "Builds on reliable single-scene matches."],
          ["Tone / intent queries", "Phase 2", "Needs the replay labels the MVP creates."],
        ],
      },
      solution: [
        {
          title: "Type or say the memory",
          caption: "Search accepts the way people actually remember: a quote, a character and an action, in English or Hinglish.",
          images: ["{{IMAGE: SceneSense search input}}"],
        },
        {
          title: "Closest scene match",
          caption: "Episode, timestamp, thumbnail and a “Play scene” button that jumps straight in.",
          images: ["{{IMAGE: SceneSense result card}}"],
        },
      ],
      next: [
        "Phase 2: emotion search, multi-scene playlists, and tone and intent queries, trained on what viewers replay in the MVP.",
      ],
    },
  },
  {
    slug: "surety-plus",
    index: "04",
    title: "Surety Plus",
    pill: { label: "Product design concept", kind: "concept" },
    meta: [
      { label: "Context", value: "Product Space portfolio sprint" },
      { label: "For", value: "Families, busy professionals, OEM service centres" },
    ],
    hook: "Never lose a warranty again. A brand-neutral locker that reminds you before free service runs out.",
    problem:
      "Invoices sit in drawers, inboxes and SMS threads. When an appliance fails, nobody can find proof of purchase, and a repair that should have been free gets paid for at a local shop.",
    pointsLabel: "MVP",
    points: [
      "Invoice capture from Gmail, SMS and photos, with OCR.",
      "A card per device: green (active), amber (expiring), red (expired).",
      "WhatsApp and push reminders at 30, 7 and 1 day before expiry.",
      "A secure invoice locker.",
    ],
    productCall:
      "Solve one problem well. The edge over marketplaces and OEM apps is neutrality: it works for every brand and every channel.",
    mock: "surety",
    mockLabel: "Concept",
    page: {
      timeline: "{{TIMELINE}}",
      tools: "{{TOOLS USED}}",
      evidence: {
        text: [
          "Proof of purchase is scattered across a drawer, an inbox and an SMS thread. Warranties expire quietly. The moment it matters, when an appliance fails, is the moment the invoice can't be found.",
        ],
        images: ["{{IMAGE: research or problem framing slide}}"],
      },
      persona: {
        name: "Rajesh",
        summary: "A washing machine fails a few weeks inside its warranty. The invoice is somewhere in an inbox.",
        why: "The busy household owner is the one who pays when the proof goes missing.",
        label: "Illustrative user journey",
      },
      prioritisation: {
        method: "MVP vs Phase 2",
        columns: ["Capability", "Phase"],
        rows: [
          ["Invoice capture (Gmail, SMS, photo + OCR)", "MVP"],
          ["Device cards: active / expiring / expired", "MVP"],
          ["WhatsApp + push reminders at 30, 7, 1 days", "MVP"],
          ["Secure invoice locker", "MVP"],
          ["OEM API integration and service booking", "Phase 2"],
          ["AMC and extended-warranty upsells", "Phase 2"],
          ["B2B white-label", "Phase 2"],
        ],
      },
      solution: [
        {
          title: "Capture once",
          caption: "Invoices pulled in from Gmail, SMS and photos, read with OCR.",
          images: ["{{IMAGE: invoice capture flow}}"],
        },
        {
          title: "One card per device",
          caption: "Green, amber or red at a glance, with reminders at 30, 7 and 1 day before expiry.",
          images: ["{{IMAGE: device list with status colours}}"],
        },
      ],
      next: ["Phase 2: OEM API integration and service booking, AMC and extended-warranty upsells, and B2B white-label."],
    },
  },
  {
    slug: "tata-1mg",
    index: "05",
    title: "Tata 1mg",
    pill: { label: "Teardown", kind: "teardown" },
    meta: [
      { label: "Method", value: "Five personas, seven pain points ranked with RICE" },
    ],
    hook: "The app says 30 minutes. The medicine arrives in one to three days.",
    problem:
      "Strong brand trust is wearing down at the moments that matter most in health: late deliveries, slow refunds, faulty devices, late sample collection, and consults with a doctor the patient never chose.",
    pointsLabel: "Proposals",
    points: [
      "Dynamic ETA per product.",
      "Smart monthly refills routed to the nearest partner pharmacy with stock.",
      "Guaranteed slots for time-sensitive tests.",
      "Doctor profiles to choose from before a consult.",
      "Instant refunds and a quality seal on devices.",
      "Integrated health records for report sharing.",
    ],
    productCall: "",
    northStar: "% of users who complete a refill or test with no disruption: on time, in stock, with a valid consult.",
    mock: "onemg",
    mockLabel: "Illustrative",
    page: {
      timeline: "{{TIMELINE}}",
      tools: "RICE, persona mapping",
      evidence: {
        text: [
          "The promise on screen and the experience at the door don't match: a 30-minute badge for an order that takes one to three days, refunds that take longer than the delivery, a consult with a doctor the patient never picked.",
        ],
        images: ["{{IMAGE: delivery promise vs actual, personal info blurred}}"],
      },
      persona: {
        name: "{{PRIORITISED PERSONA}}",
        summary: "{{One line on who they are}}",
        why: "{{Why this persona, out of the five}}",
      },
      prioritisation: {
        method: "RICE",
        columns: ["Rank", "Pain point", "Reach", "Impact", "Confidence", "Effort", "Score"],
        rows: [
          ["{{#}}", "Late deliveries vs the promised ETA", "{{R}}", "{{I}}", "{{C}}", "{{E}}", "{{RICE}}"],
          ["{{#}}", "Slow refunds", "{{R}}", "{{I}}", "{{C}}", "{{E}}", "{{RICE}}"],
          ["{{#}}", "Faulty devices", "{{R}}", "{{I}}", "{{C}}", "{{E}}", "{{RICE}}"],
          ["{{#}}", "Late sample collection", "{{R}}", "{{I}}", "{{C}}", "{{E}}", "{{RICE}}"],
          ["{{#}}", "Consults with a doctor the patient never chose", "{{R}}", "{{I}}", "{{C}}", "{{E}}", "{{RICE}}"],
          ["{{#}}", "{{PAIN POINT 6}}", "{{R}}", "{{I}}", "{{C}}", "{{E}}", "{{RICE}}"],
          ["{{#}}", "{{PAIN POINT 7}}", "{{R}}", "{{I}}", "{{C}}", "{{E}}", "{{RICE}}"],
        ],
      },
      solution: [
        {
          title: "An ETA that tells the truth",
          caption: "Dynamic ETA per product, and refills routed to the nearest partner pharmacy with stock.",
          images: ["{{IMAGE: dynamic ETA concept}}"],
        },
        {
          title: "Choose your doctor",
          caption: "Doctor profiles to choose from before a consult; guaranteed slots for time-sensitive tests.",
          images: ["{{IMAGE: doctor choice concept}}"],
        },
      ],
      next: ["{{WHAT YOU'D DO NEXT ON TATA 1MG}}"],
    },
  },
];

export const getCase = (slug: string) => cases.find((c) => c.slug === slug);

// ---------------------------------------------------------------- pattern

export const pattern = {
  index: "02",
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
      text: "‘Must be comfortable with ambiguity.’ Translation: we have no roadmap, no PRD, and no idea what we're building. Good luck.",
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
