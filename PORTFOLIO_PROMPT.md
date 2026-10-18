# Build my portfolio website

You are building a personal portfolio website for **Mayank Bhardwaj**, a Senior Business Analyst who scopes products and then builds them. Read this whole brief before writing any code. Start by giving me a short build plan (pages, components, libraries, file tree) and wait for my "go" before scaffolding.

---

## 1. Goal and audience

- **Audience:** recruiters and hiring managers for Business Analyst, Product Analyst and Product Manager roles. They skim. Most will spend 30 to 90 seconds.
- **Single job of the site:** within 10 seconds, a recruiter should understand "this person writes the spec AND builds the prototype," and see proof.
- **Rule of thumb:** the cinematic look lives in the hero, transitions and section openers. Case-study text stays plain, high-contrast and easy to scan. Never let an effect slow down reading.

---

## 2. Who Mayank is (use this to shape tone and copy)

- **A builder BA.** Scopes with PRDs, then ships working products and prototypes (React, TypeScript, Supabase, APIs, AI).
- **One recurring theme across all his work:** a system makes a promise, and when it breaks, the person relying on it pays. Court dates that move, warranties lost with the invoice, "30 minutes" that means 3 days, a "3x refund" that's mostly voucher. He designs for that person.
- **Data-loop thinking:** he designs features that create the data the next phase needs (SceneSense: viewer replays become Phase 2 labels; MakeMyTrip: one-tap prompts create bus punctuality data).
- **Grounded about AI:** enthusiastic builder, but believes AI amplifies whatever system it sits on.
- **Voice:** plain, short, quotable, quietly funny. Translates corporate language into what it really means. No hype, no emoji, no buzzwords like "passionate", "results-driven", "synergy", "leveraging".

---

## 3. Visual direction

### Mood
Dark, cinematic, monochrome studio. Black and chrome, lots of empty space, with **one glowing accent**. Inspired by:
- Futuristic poster art: glossy black helmets, chrome surfaces, fog-grey gradients, wide letter-spaced capital headlines, tiny monospaced microtext, barcode details.
- A recurring **"visor" motif**: a single thin horizontal band of glowing light (like a helmet visor). This is the site's signature element.
- A chrome chess knight on black (a strategy metaphor; good for a product person).
- A liquid-chrome figure made of fine flowing light lines.
- **Razorpay "AI Builders" page** (razorpay.com/ai-builders): blunt, no-nonsense hiring copy for people who ship prototypes. Match this register.
- **ToyFight** (toyfight.co): playful hidden extras, a "Press / " command terminal with commands like `bw` and `negative`, cycling words in headlines, a "LOADING / PLS / WAIT" intro.
- **Vectors** (vectors-group.com/en): strict structure, numbered sections, a three-word rotating hero, scrolling marquees of words and logos.

Do NOT copy any reference site's copy, layout one-to-one, or assets. Take the principles only. Do NOT use any copyrighted character (no Superman, no Marvel, no film stills).

### Reference images: open and study these before designing
They are in `/references` in this project. **Read every image file** and describe back to me, in 5 to 8 bullets, the shared visual language you see before you propose the plan. These images are mood references only: never place them on the site.

| File | What to take from it |
|---|---|
| `01-futuristic-helmet-poster.png` | Fog-grey to black gradient, the wide letter-spaced "FUTURISTIC" capitals, tiny justified microtext and a barcode under the headline. Model the hero typography and microtext on this. |
| `02-visor-blur-orange.png` | Motion-blur slices on one half of the figure, warm orange visor, clean thin-plus-bold headline mix. Inspiration for a scroll-driven "slice" transition on the portrait. |
| `03-white-helmet-003.png` | Minimal product-shot lighting, the tiny "003 / 100%" UI readout on the visor. Inspiration for the microtext tags near the portrait. |
| `04-chrome-helmet-red-visor.png` | **Primary reference for the 3D helmet**: glossy black chrome, red emissive visor line, red rim light on a black background. |
| `05-glowing-visor-red-backdrop.png` | The glowing visor band as a light source that tints everything around it. Reference for the visor band glow and the red halo behind the portrait. |
| `06-black-armour-figure.png` | Low-key lighting: a near-black subject on a black background, defined only by highlights. Reference for the portrait's lighting and the overall darkness. |
| `07-chrome-chess-knight.png` | **Reference for the alternative 3D object (Option B)** and for the small left-aligned mono caption block. Strategy metaphor. |
| `08-liquid-chrome-lines.png` | Flowing light-line surface. Reference for an optional subtle background shader or for the loader. |
| `09-adalattrack-current-page.png` | The current AdalatTrack product page (navy, cream, muted gold, serif). Use only inside the AdalatTrack case page as the product's own branding. |

Common thread: black or fog backgrounds, chrome and gloss, **one** glowing horizontal light line, faces hidden or abstracted, wide capitals, tiny mono details. Our twist: Mayank's real face stays visible; the helmet and visor carry the futuristic mood around him.

### Colour tokens (single deliberate dark theme)
```
--void:   #09090B   page background
--plate:  #111115   raised surfaces, cards
--line:   #24252C   hairlines, borders
--chrome: #B9BCC6   secondary text
--fg:     #EEEFF2   primary text
--mute:   #80838E   labels, captions
--signal: #FF4A22   the visor glow; use sparingly (one or two things per screen)
semantic: --ok #3FBF7F, --warn #E9A23B, --bad #E5534B (only in status chips inside mock UIs)
```
Body text must meet WCAG AA contrast on `--void`.

### Typography (Google Fonts, with real fallbacks)
- **Display:** `Michroma`, wide geometric capitals. Headlines, section titles, big numbers only. Uppercase, letter-spacing ~0.02 to 0.04em. Use with restraint.
- **Body:** `Hanken Grotesk` 400/500/600. 17px base, line-height 1.6, max ~65 characters per line.
- **Utility:** `JetBrains Mono` 400/500. Labels, metadata, section indexes, pills, timestamps. 11 to 13px, uppercase, letter-spacing ~0.08em.
- Hero headline gets a vertical chrome gradient fill (white to #6E717B) via `background-clip:text`. The accented word ("Ship.") is solid `--signal` with a soft glow.
- `text-wrap: balance` on headings. `font-variant-numeric: tabular-nums` on all numbers.

### Signature details
- **Visor band:** 2px line, horizontal gradient transparent → signal → near-white hot centre → signal → transparent, with a red box-shadow bloom. A bright highlight sweeps across it once on page load (2.5s). Use it under the hero and as 1 or 2 section dividers, not everywhere.
- **Microtext:** small mono tags floating near the portrait, e.g. `UNIT MB-07 / SPEC → BUILD` with a CSS barcode (repeating-linear-gradient).
- **Film grain:** very subtle noise overlay on the hero only (opacity ≤ 0.04).
- **Avoid:** purple-blue gradients, glassmorphism everywhere, emoji, identical rounded cards with shadows, everything centred.

---

## 4. Tech stack

- **Next.js 14+ (App Router) + TypeScript + Tailwind CSS** (map the tokens above into `tailwind.config`).
- **Framer Motion** for section reveals and micro-interactions.
- **React Three Fiber + @react-three/drei** for the 3D hero element (see section 5). Lazy-load it with `next/dynamic` and `ssr:false`.
- **Lenis** for smooth scrolling (disable when `prefers-reduced-motion`).
- **cmdk** for the command palette.
- Deploy target: **Vercel**. Static where possible.
- No CMS. Keep all content in one typed file, `content/site.ts`, so I can edit copy without touching components.

---

## 5. The 3D element

Build ONE 3D object for the hero. Make it procedural (no external model downloads unless CC0 and credited):

**Option A (default): Chrome visor helmet.** A smooth, glossy black ovoid (stretched sphere or lathe geometry), `MeshPhysicalMaterial` with high clearcoat, low roughness, metalness ~0.6. A thin emissive band wraps it horizontally as the visor, glowing `--signal`, with `@react-three/postprocessing` Bloom (subtle). Studio lighting: one key light, one red rim light from the left, an `Environment` preset like "studio" or "city" for chrome reflections.

- Slow idle rotation (±12° on Y), and it turns slightly toward the cursor (lerped, max ±15°).
- On scroll past the hero, the visor band brightens briefly, then the canvas fades out.
- Place it behind or beside the portrait so it never covers his face.

**Option B (offer as an alternative): Chrome chess knight.** Lathe-geometry base plus extruded knight silhouette, chrome material, black background, single rim light. Use only if Option A feels too sci-fi.

**Performance rules:** `dpr={[1, 1.75]}`, pause rendering when off-screen (`frameloop="demand"` or IntersectionObserver), show a static PNG fallback on mobile under 768px, on low-power devices, and when `prefers-reduced-motion` is set. Lighthouse performance ≥ 90 on desktop.

---

## 6. The portrait

- File: `public/portrait.webp`. I'm providing a background-removed cut-out. If it's missing, ask me for it; don't use a placeholder person.
- Treatment: grayscale, contrast +35%, bottom edge fades into the background with a CSS mask (`linear-gradient(#000 70%, transparent)`).
- Rim light: stacked `filter: drop-shadow()` on the transparent PNG/WebP, a thin warm-red edge on the left (`rgba(255,120,80,.55)`) plus a soft red bloom, and a faint cool chrome glow on the right.
- A large soft radial red halo behind him.
- **Never** cover his eyes or face with the visor band or the 3D object. Recruiters need to see his face.
- Alt text: "Mayank Bhardwaj in a dark suit, arms crossed, smiling".

---

## 7. Page structure (single page with anchors, plus one route per case study)

### 0. Intro loader (optional, max 1.2s, skippable, shown only on first visit)
Mono text flashing `LOADING / SCOPING / SHIPPING`, then the visor band draws across the screen and the page reveals. Skip entirely when reduced motion is on.

### Nav (sticky)
`M/B` monogram (Michroma, slash in signal colour) · Work · Experience · Thinking · Contact · a `Command /` button. On mobile: monogram + Command button only.

### 1. Hero
- Eyebrow (mono): `● MAYANK BHARDWAJ` · `SENIOR BUSINESS ANALYST · GURUGRAM` (the dot glows signal red).
- Headline, stacked, huge: **SCOPE. / BUILD. / SHIP.** ("SHIP." in signal colour).
- Lede: "I scope products, then build them." followed in chrome grey by "Four years of turning messy business problems into clear specs, and lately into working prototypes."
- Buttons: `See the work` (solid, light) and `Get in touch` (outline).
- Right side: portrait + 3D helmet + microtext tags (`UNIT MB-07 / SPEC → BUILD` + barcode; `PSPO I / AZURE FUNDAMENTALS`).
- Visor band along the bottom edge of the hero with the load sweep.
- Height sized to content, not `100vh`.

### 2. Facts strip (4 cells, hairline dividers, 2×2 on mobile)
- **70+**: user stories, epics and PRDs written at Engagifii
- **35%**: less manual work from the event duplication flow
- **100+**: feature requests prioritised into roadmaps
- **98%**: defect-free delivery (up to), after UAT I ran
Numbers count up once when they scroll into view (instantly with reduced motion).

### 3. Selected work: "Five problems, one pattern"
Intro line: "Each project is labelled for what it is: shipped, a redesign of a live product, a product design concept, or a teardown."

Each case on the home page is a **two-column row**: left meta column (type pill, role, stack/method, audience), right column (title, one-sentence hook, problem paragraph, 3 to 4 bullets, a highlighted "The product call" box, target metric chips), plus a **small coded mock UI vignette** on the far right (not a screenshot). Each links to a full case page `/work/[slug]`. Labels like "Illustrative", "Concept", "Prototype" appear on every mock. Metrics are always labelled **"Target metrics, not results."**

**Case 1: AdalatTrack** · pill: **SHIPPED** (glowing signal dot) · slug `adalattrack`
- Role: Product, PRD and full-stack build. Stack: React, TypeScript, Supabase, eCourts partner API, Twilio, Anthropic API. For: litigants, advocates, legal-aid NGOs.
- Hook: "Court dates move without warning. AdalatTrack warns you first, then explains the order in plain language."
- Problem: Indian cases live across district courts, High Courts, the Supreme Court, NCLT, NCLAT and consumer forums, each with its own portal. A shifted hearing can set a case back months, and orders arrive in language most litigants can't read.
- Built: one dashboard for cases across every major forum on live eCourts data; SMS reminders before each hearing plus a nightly refresh that catches date changes; AI order summaries (what was decided, what it means); hearing-history timelines and cause-list search on Supabase (Postgres with row-level security, Edge Functions, scheduled jobs). Scoped through a phased PRD.
- Product call: "Free and unlimited for individual users. Billing waits for a later phase, so the people who most need the reminder are never priced out of it."
- Mock: case card (Forum: District Court · Status: Pending · Next hearing: in 3 days, in signal colour · Last order: Summarised) + an SMS bubble: "Your hearing moved to Thursday. Last order, in short: the court granted time to file a reply."
- CTA: `Try AdalatTrack ↗` → `{{ADALATTRACK_URL}}`
- Brand note: the real AdalatTrack product uses navy, cream and muted gold with a serif wordmark. On its case page, show that palette inside its product screenshots only; the site itself stays in the portfolio palette.

**Case 2: MakeMyTrip** · pill: **PRODUCT IMPROVEMENT** · slug `makemytrip`
- Product: MakeMyTrip trains, buses, Myra AI. Research: dated Play Store one-star reviews, creator videos, live app flows. Prioritised persona: families booking as a group (Nilesh & Kavita Sharma, Pune).
- Hook: "A '3x refund' that is mostly voucher. I redesigned the promise so travellers know what they are buying."
- Problem: Recent one-star reviews kept repeating three stories: refunds smaller than expected, an AI assistant with no way out to a human, and buses that leave late with no warning. Families with group bookings hit all three.
- Fix 1, refund clarity: split the single ₹2,595 figure into cash (₹865, back to payment method) and voucher (₹1,730); tag the plan "Ideal for solo passengers"; add a short picture-in-picture explainer at purchase.
- Fix 2, a way out of the AI loop: when Myra detects a complex, emotional or repeated issue, it offers "Talk to a Travel Expert" by live chat or a guaranteed callback window, with booking context already attached.
- Fix 3, bus reliability you can see: per-operator on-time departure %, on-time arrival %, average delay, cancellations (e.g. 5/42), and a "Tracking available" filter.
- Product call: "MakeMyTrip has no punctuality data, so the feature creates it. Two one-tap prompts, 'Has your bus departed?' and 'Have you reached?', turn passengers into the tracking system."
- Target chips: −30% refund-related tickets in 2 months · CSAT ≥ 4.3 after human handoff · 35%+ prompt participation in 3 months · +15% bookings for high on-time operators.
- Mock: "Before: one total ₹2,595" struck through, then a two-cell split Cash ₹865 / Voucher ₹1,730, then a prompt card "Has your bus departed yet?" [Yes, moving] [Still waiting].
- Case page: before/after screen pairs. **Blur all reviewer names and avatars, and blur my phone number and email in any screenshot.**

**Case 3: SceneSense** · pill: **PRODUCT IMPROVEMENT** · slug `scenesense`
- Product: Netflix search. Output: scoping deck and a clickable prototype. Method: scene embeddings from subtitles, characters, actions, visual cues.
- Hook: "'I remember the scene, but I can't find it.' Search by what you remember, in the language you remember it in."
- Problem: people recall a line or a moment, not an episode number. Today they scrub through episodes or leave Netflix for Google and YouTube.
- How it works: titles split into scenes → dialogue, characters, actions and visual cues become one embedding per scene → the viewer types or speaks a memory → closest scene match → episode, timestamp, thumbnail and a "Play scene" button.
- MVP: dialogue search, character + context search, jump-to-scene playback, single result. Phase 2: emotion search, multi-scene playlists, tone/intent queries.
- Product call: "Emotion search waits for Phase 2. It is subjective and needs a large labelled dataset. Dialogue search ships first, and what viewers replay becomes the labels Phase 2 needs."
- Target chips: −40% exits to Google/YouTube · +20% scene replays · −60% time spent finding scenes.
- Mock: a search bar with an animated typing effect cycling Hinglish queries: "scene where JK says 250 rupaye ka vada pav", "breakup scene from YJHD", "Eleven flips the van"; a result row with a dark thumbnail crossed by a thin red visor line, "Closest scene match · Episode · timestamp", and a red `▶ Play scene` button.
- CTA: `Open the prototype ↗` → `{{SCENESENSE_PROTOTYPE_URL}}`
- Don't use the Netflix logo or show/film stills. Refer to Netflix in text only.

**Case 4: Surety Plus** · pill: **PRODUCT DESIGN CONCEPT** · slug `surety-plus`
- Context: Product Space portfolio sprint. Users: families, busy professionals, OEM service centres.
- Hook: "Never lose a warranty again. A brand-neutral locker that reminds you before free service runs out."
- Problem: invoices sit in drawers, inboxes and SMS threads. When an appliance fails, nobody can find proof of purchase, and a repair that should have been free gets paid for at a local shop.
- MVP: invoice capture from Gmail, SMS and photos with OCR; a card per device coloured green (active), amber (expiring), red (expired); WhatsApp and push reminders at 30, 7 and 1 day before expiry; secure invoice locker.
- Phase 2: OEM API integration and service booking, smart upsells for AMC and extended warranty, B2B white-label.
- Product call: "Solve one problem well. The edge over marketplaces and OEM apps is neutrality: it works for every brand and every channel."
- Any user story (e.g. "Rajesh") is labelled **"Illustrative user journey."** Never present it as a real testimonial.
- Mock: three device rows (Television · Active; Laptop · 7 days left · "Reminder sent on WhatsApp"; Washing machine · Expired · "AMC renewal available") with semantic status chips.

**Case 5: Tata 1mg** · pill: **TEARDOWN** · slug `tata-1mg`
- Method: five personas, seven pain points ranked with RICE.
- Hook: "The app says 30 minutes. The medicine arrives in one to three days."
- Problem: strong brand trust is wearing down at the moments that matter most in health: late deliveries, slow refunds, faulty devices, late sample collection, and consults with a doctor the patient never chose.
- Proposals: dynamic ETA per product; smart monthly refills routed to the nearest partner pharmacy with stock; guaranteed slots for time-sensitive tests; doctor profiles to choose from before a consult; instant refunds and a quality seal on devices; integrated health records for report sharing.
- North star: "% of users who complete a refill or test with no disruption: on time, in stock, with a valid consult."
- Mock: two cells, "App shows: 30 min" vs "Arrives: 1–3 days" (in --bad), and the north star below.

### 4. The pattern (full-width band, hairlines above and below)
- Mono label: `THE PATTERN`
- Big statement: "A system makes a promise. When it breaks, **the person relying on it pays.** I design for that person." (bold part in signal colour)
- Five-cell grid (mono category in signal, promise, reality):
  Courts · A hearing date · Moves without notice
  Travel · "3x refund" · Mostly voucher
  Streaming · "Search" · Can't find the scene you remember
  Appliances · A free warranty · Lost with the invoice
  Health · "30 minutes" · One to three days
- Optional: a slow horizontal marquee of these five pairs (pause on hover; static with reduced motion).

### 5. Experience: "Where I've done it"
Timeline rows: date (mono) · title + company · bullets · city (mono, right).
- **Dec 2025 – Now · Senior Business Analyst · Engagifii · Gurugram**: wrote 70+ user stories, epics, PRDs and feature specs translating complex association workflows into clear requirements; built Events, Accreditation and Training modules end to end, including event duplication with custom copy options and editable credits/dates, cutting manual work 35%; built working full-stack concepts on existing APIs to surface requirement gaps before development.
- **Jun 2025 – Aug 2025 · Solution Consultant · Kapture CX · Bangalore**: turned needs from enterprise clients such as Croma and Airtel Payments Bank into PRDs and user stories; designed 20+ wireframes and chatbot flows with UX and engineering; kept a 10+ person agile team aligned with clients across the SDLC.
- **Mar 2022 – Dec 2024 · Senior Business Analyst · Crescerance India · Noida**: led requirement gathering from customer feedback, product data and business needs; prioritised 100+ feature requests with PMs and mapped dependencies, risks and timelines; designed 100+ test scenarios and ran UAT, reaching up to 98% defect-free releases.
- **Sep 2019 – Jan 2020 · Intern · Ministry of Electronics and IT (MeitY) · New Delhi**: designed the Blood Bank feature in the UMANG app, used by citizens across India; wrote the PRD and finalised requirements with 5+ ministries.

Below, three columns:
- **Education:** MBA, NMIMS University, Mumbai · B.Tech, NMIMS University, Mumbai (no dates)
- **Certifications:** PSPO I (Scrum.org) · Microsoft Certified: Azure Fundamentals · Power Query and DAX (Udemy)
- **Toolkit:** Jira, ADO, Asana, Miro, Figma, Draw.io · SQL, Postman, Power BI · JavaScript, Python, Cursor, Lovable, Google Stitch

### 6. Thinking: "In my own words"
Intro: "Comments I've left on LinkedIn about AI, product work and the job itself." Three quote cards in a hairline grid:
1. On AI agents breaching Indian systems: "Airlines do not get to decide whether a near miss is worth reporting. AI agents now operate inside banks and businesses, yet their failures surface only through voluntary admission."
2. On PM job descriptions: "'Must be comfortable with ambiguity.' Translation: we have no roadmap, no PRD, and no idea what we're building. Good luck." Footer stat: **17.9K** impressions on a comment.
3. On 1,500 AI agents rebuilding Slack: "Automating chaos doesn't create order. It just makes the chaos more expensive."

### 7. Contact
- Headline (Michroma, large): "Have a problem worth **scoping?**" ("scoping?" in signal colour)
- Line: "I write the spec and build the prototype. The fastest way to reach me is email."
- Two cells: Email `mbhardwaj2323@gmail.com` with a Copy button (toast "Email copied"; fallback selects the text) · LinkedIn `linkedin.com/in/mayank-bhardwaj0707` with `Open ↗`.
- A `Download résumé` button → `/Mayank_Bhardwaj_Resume.pdf` (I'll add the file to `/public`).
- **Do not show my phone number or home address anywhere.**

### Footer
`© 2026 Mayank Bhardwaj` · `Press / to jump anywhere`

---

## 8. Case study pages `/work/[slug]`

Same design system. Structure:
1. Header: pill, title, hook, meta row (role, timeline, tools), and a CTA if live.
2. Problem, with evidence (screenshots, reviews, data, all blurred where they contain personal info).
3. Users / persona (one prioritised persona, why this one).
4. Prioritisation (impact/effort or RICE table, rendered as a real table, scrollable on mobile).
5. Solution, as before/after pairs or flow screens with short captions.
6. The product call (the key trade-off, in the highlighted box).
7. Metrics (labelled as targets unless real).
8. What I'd do next.
9. Next case → link.

Add placeholders `{{IMAGE: ...}}` where I need to drop screenshots, and list every placeholder at the end of your build summary.

---

## 9. Interactions

- **Command palette** (press `/` or ⌘K/Ctrl+K, also the nav button). Commands: `work`, `adalattrack`, `makemytrip`, `scenesense`, `suretyplus`, `1mg`, `experience`, `thinking`, `contact`, `email` (copies email), `resume` (opens PDF), `bw` (turns the signal colour off for a pure chrome look), `top`. Arrow keys, Enter, Esc. Fuzzy match. Friendly empty state: "No match. Try work, email or bw."
- **Section reveals:** fade + 12px rise, once, staggered by 60ms. Content must be readable without JS and without scrolling (no elements stuck at opacity 0).
- **Hover:** case rows get a thin signal line that draws in on the left; buttons get a 1px border brighten. No bouncy scale effects.
- **Cursor:** optional small ring cursor on desktop only that grows over links. Off on touch devices.
- **Search mock typing effect** in SceneSense (see above).
- Respect `prefers-reduced-motion` everywhere: no loader, no sweep, no counters, no typing, no marquee, no 3D rotation.

---

## 10. Quality bar (acceptance checklist)

- Works at 360px, 390px, 768px, 1024px, 1440px. No horizontal scroll at any width. Side gutter ≥ 16px.
- Lighthouse desktop: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.
- Visible keyboard focus (signal-colour outline). Every image has alt text. Command palette is accessible (role="dialog", listbox semantics).
- Fonts via `next/font/google`, no layout shift. Portrait uses `next/image` with priority.
- Metadata: title "Mayank Bhardwaj · Senior Business Analyst", description "I scope products, then build them.", Open Graph image (1200×630) showing the hero (portrait + SCOPE. BUILD. SHIP. + visor band).
- Favicon: `M/B` monogram on black with a red slash.
- No lorem ipsum, no placeholder people, no fake testimonials, no fabricated numbers. Every metric that isn't a real result is labelled as a target.
- Do not mention: PolicyRadar, Engagifii Ally (company project), Medulance, my MSc, my phone number, my home address.

---

## 11. How to work

1. Look at every image in `/references`, open the three reference websites if you have web access, then give me the visual summary and the plan, and wait for my go-ahead.
2. Build in phases and show me each: (a) design tokens + layout + hero without 3D, (b) work section + case pages, (c) experience, thinking, contact, (d) 3D helmet, (e) command palette + polish, (f) performance and accessibility pass.
3. After each phase, run the dev server, check mobile and desktop, and tell me in 2–3 lines what changed.
4. Keep all copy in `content/site.ts`. Keep components small and named for what they show (`Hero`, `VisorBand`, `CaseRow`, `CaseMock`, `CommandPalette`, `HelmetScene`).
5. At the end, give me: the list of `{{placeholders}}` to fill, how to run it locally, and how to deploy to Vercel.

### Placeholders I'll fill
- `{{ADALATTRACK_URL}}`: live AdalatTrack link
- `{{SCENESENSE_PROTOTYPE_URL}}`: SceneSense prototype link
- `/public/portrait.webp`: provided (background-removed)
- `/public/Mayank_Bhardwaj_Resume.pdf`: my résumé
- Case-page screenshots (with personal info blurred)
