/* ════════════════════════════════════════════════════════════════════════════
   PORTFOLIO CONFIG — this is the ONLY file you need to edit.
   index.html reads everything below and builds the page from it.

   Writing text
   • *like this*   → crimson accent        • **like this** → bold
   • Plain  &  <  >  are fine — everything is escaped for you.
   • Lists (paragraphs, tags, highlights…) can be any length.

   Icons you can use:  shield  calendar  target  layers  pulse  bot
                       signal  bank  building  cap  award  briefcase

   Search engines & link previews (WhatsApp, LinkedIn…) can't run JavaScript, so
   deploying runs `node build.mjs`, which bakes this config into real HTML and
   generates the <title>, description and share-preview tags from `site` below.
   (Opening index.html straight from disk still works — it builds in the browser.)

   The build animation plays once per visit (per browser tab); add ?play to the address to replay it.

   Files this config points at:  assets/avatar.svg  ·  assets/og.jpg  ·  assets/…resume.pdf
   ════════════════════════════════════════════════════════════════════════════ */
window.PORTFOLIO = {

  /* ── Site ──────────────────────────────────────────────────────────────── */
  site: {
    title: 'Chandu Syam Penumarthi — Senior QA Automation Engineer',
    description: 'Senior QA Automation Engineer with ~6 years across Telecom, Banking & Payments and Government. Selenium, API & Kafka validation, and agentic AI testing with AutoGen + Playwright MCP.',
    handle: ['qa', 'withchandu'],            // brand in nav & footer: [crimson part, white part]
    url: 'https://chandusyam.vercel.app',    // the live address (used for share previews & search); no trailing slash
    ogImage: 'assets/og.jpg',                // 1200×630 share-preview card
    jobTitle: 'Senior QA Automation Engineer',
  },

  /* ── You ───────────────────────────────────────────────────────────────── */
  person: {
    name: ['Chandu Syam', 'Penumarthi'],     // shown on two lines (second line is crimson)
    email: 'syam.penumarthi0309@gmail.com',
    location: 'Hyderabad, India',            // '' hides it
    status: 'Available for opportunities',   // '' hides the green "available" badge
    resume: 'assets/Chandusyam_Penumarthi_Resume.pdf',   // '' hides the Résumé button
    avatar: 'assets/avatar.svg',             // swap for your own PNG / WebP / SVG (~4:5 ratio)
    avatarAlt: 'Portrait of Chandu Syam Penumarthi',
    links: [                                 // shown as buttons + rows in Contact, and in search metadata
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/chandu-syam' },
      // { label: 'GitHub', url: 'https://github.com/your-username' },
    ],
  },

  /* ── Navigation ────────────────────────────────────────────────────────── */
  nav: {
    home: 'Home', about: 'About', work: 'Projects', journey: 'Journey', contact: 'Contact',
    cta: 'Let’s Connect',
  },

  /* ── Hero ──────────────────────────────────────────────────────────────── */
  hero: {
    eyebrow: ['QA Automation', 'Agentic AI Testing', 'API & Integration'],
    headline: 'Quality engineering, powered by *AI agents.*',
    summary: 'Around 6 years validating integrated enterprise systems across Telecom, Banking & Payments and Government — from Selenium suites to REST and Kafka data flows. Now building an agentic AI framework where LLM agents plan, run and report browser tests from plain user stories.',
    primaryCta: 'Explore My Work',
    secondaryCta: 'Let’s Connect',
    meta: [                                  // the three-column strip under the buttons
      { icon: 'shield',   label: 'Current title', value: 'Senior QA Automation Engineer' },
      { icon: 'calendar', label: 'Testing since', value: '2020' },
      { icon: 'target',   label: 'Core focus',    value: 'API · Integration · Agentic AI' },
    ],
    badges: [                                // floating badges: top, middle-right, bottom-left
      { icon: 'layers', title: 'UI & API Automation',  sub: 'Selenium · Java · TestNG · Cucumber' },
      { icon: 'pulse',  title: 'Event-Driven Testing', sub: 'Kafka · REST · Pega' },
      { icon: 'bot',    title: 'Agentic AI Testing',   sub: 'AutoGen · Playwright MCP' },
    ],
  },

  /* ── About + bento ─────────────────────────────────────────────────────── */
  about: {
    title: 'Building what *matters.*',
    paragraphs: [
      'I’m a QA automation engineer with around six years across Telecom, Banking & Payments and Government platforms. I started in 2020 building **Selenium + TestNG frameworks from scratch** and automating 50+ regression scripts for fund-management and payment systems (ACH, PFMS).',
      'At NForce One I moved into event-driven, multi-system testing — validating **Kafka events, REST integrations and Pega case workflows** across CRM, provisioning and billing, and tracing failures to the exact rule or data-transformation step using logs and Pega Tracer.',
      'Today I’m pointing that rigor at AI: an application-agnostic **agentic testing framework** on AutoGen, LLM agents and Playwright MCP that turns a plain user story into planned, executed and reported browser tests.',
    ],
    pills: ['Owns quality across UI · API · Integration', 'Root-cause driven', 'Agile / Scrum collaborator'],
    button: { label: 'More About Me', target: 'journey' },   // target: home | about | work | journey | contact

    stats: [                                 // two large number cards
      { label: 'Test automation', value: 50, suffix: '+', caption: 'Automated regression scripts built with Selenium + TestNG' },
      { label: 'Experience',      value: 6,  suffix: '+', unit: 'Years', caption: 'Across Telecom, Banking & Payments and Government finance' },
    ],
    domains: [                               // three domain cards
      { icon: 'signal',   title: 'Telecom',            text: 'Pega ECM · Kafka events · CRM, provisioning & billing flows' },
      { icon: 'bank',     title: 'Banking & Payments', text: 'ACH · PFMS · bank API integrations validated end to end' },
      { icon: 'building', title: 'Government Finance', text: 'Fund management & disbursement platforms at state scale' },
    ],
    impact: {                                // Impact & Velocity card (bars rise from startYear to endYear)
      title: 'Impact & Velocity',
      caption: 'Illustrative · testing scope owned, UI → API → events → agents',
      startYear: 2020,
      endYear: 2026,
      bullets: [
        '50+ automated regression scripts cut regression cycle time and manual effort across payment platforms.',
        'Agentic framework is config-driven — a new feature needs only a new story file, zero code changes.',
      ],
    },
  },

  /* ── Projects + skills ─────────────────────────────────────────────────── */
  work: {
    kicker: '02 — Selected work',
    title: 'Projects that *ship.*',
    lead: 'From government payment platforms to telecom case management and an agentic AI testing framework — every one validated across UI, API and integration layers.',
    projects: [                              // cards are laid out automatically (wide / narrow alternating)
      {
        period: 'Oct 2026 — Present', current: true, status: 'Current',
        title: 'One HR — Agentic AI Testing Framework',
        meta: [['Role', 'QA Automation Engineer'], ['App', 'NForce One HR (multi-role, multi-module)']],
        description: 'An application-agnostic, AI-driven browser testing framework: give it an app configuration and a user story, and LLM agents generate scenarios, run them on a live browser through Playwright MCP, and produce evidence and reports.',
        highlights: [
          'Modular multi-agent architecture — onboarding, story planning, orchestration, browser execution and exploratory testing on a shared core.',
          'Config-driven: app in YAML, features as Markdown stories — a new feature needs zero code changes.',
          'Schema-validated scenarios cut hallucinated actions; human-in-the-loop approval gate, role-based credentials, JSON logs, screenshots and HTML reports.',
        ],
        tags: ['AutoGen', 'Playwright MCP', 'Mistral LLM', 'Python', 'YAML'],
      },
      {
        period: 'Aug 2024 — Oct 2026', status: 'Delivered',
        title: 'Pega CRM — Enterprise Case Management',
        meta: [['Client', 'Consolidated Communications (CCI), USA'], ['Role', 'QA Automation Engineer']],
        description: 'Pega-based case platform for broadband & telecom service requests, trouble tickets and escalations — integrated with CRM, provisioning and billing through Kafka real-time event streaming.',
        highlights: [
          'End-to-end case lifecycle testing: creation, escalation, SLA tracking and closure.',
          'Selenium + Java + Cucumber suites; Kafka event, JSON payload and REST validation.',
          'Grafana health monitoring and UAT triage with business users.',
        ],
        tags: ['Selenium', 'Cucumber', 'Kafka', 'Pega', 'Grafana'],
      },
      {
        period: 'Dec 2020 — Apr 2024', status: 'Delivered',
        title: 'Square Up — Fund & Payment Platform',
        meta: [['Client', 'National Health Mission, Jal Jeevan Mission'], ['Role', 'QA Automation Engineer']],
        description: 'Fund management and payment processing platform integrating with PFMS and multiple banking systems, supporting ACH and SNORKEL payment modes.',
        highlights: [
          'Built the automation framework from scratch on Selenium WebDriver + TestNG.',
          '50+ automated regression scripts reduced regression cycle time and manual effort.',
          'Production support and Scrum delivery with a nine-member cross-functional team.',
        ],
        tags: ['Selenium', 'TestNG', 'Java', 'ACH', 'PFMS'],
      },
      {
        period: 'Dec 2020 — Apr 2024', status: 'Delivered',
        title: 'SFMS — State Fund Management Solution',
        meta: [['Client', 'Tamil Nadu Model School'], ['Role', 'QA Automation Engineer']],
        description: 'Manages state-level schemes by connecting state and district operations — distributing funds to district officials for vendor and beneficiary payments, with API-based bank integrations.',
        highlights: [
          'Postman API testing of bank integrations and end-to-end payment workflows for transaction accuracy and data integrity.',
          'Selenium + Java + TestNG regression suites that caught critical defects early and reduced defect leakage.',
          'Worked directly with the bank’s API team; supported releases and post-deployment validation.',
        ],
        tags: ['Selenium', 'TestNG', 'Postman', 'Bank APIs'],
      },
    ],
    toolkit: {
      kicker: 'Toolkit',
      title: 'Skills & *stack.*',
      groups: [
        { title: 'Testing', chips: ['UI Automation', 'API & Backend', 'Integration', 'End-to-End', 'Functional', 'Regression', 'Exploratory', 'UAT Support', 'Post-Deployment'] },
        { title: 'Automation', chips: ['Selenium WebDriver', 'TestNG', 'Cucumber (BDD)', 'Hybrid Framework', 'Playwright'] },
        { title: 'API & Integration', chips: ['REST API', 'Postman', 'JSON validation', 'Kafka topics', 'Data-flow validation', 'Bank APIs'] },
        { title: 'Agentic AI', chips: ['AutoGen', 'Multi-Agent Systems', 'Playwright MCP', 'LLM (Mistral)', 'Prompt Engineering', 'Framework Design', 'Python', 'YAML', 'JSON'] },
        { title: 'Monitoring & Debugging', chips: ['Log Analysis', 'Root-Cause Analysis', 'Grafana', 'Pega Tracer'] },
        { title: 'Languages', chips: ['Java', 'TypeScript', 'Python'] },
        { title: 'Tools', chips: ['JIRA', 'Zephyr', 'GitLab', 'Postman'] },
        { title: 'Platforms & Domains', chips: ['Pega Platform', 'Telecom', 'Banking & Payments', 'Government Finance'] },
      ],
    },
  },

  /* ── Career journey ────────────────────────────────────────────────────── */
  journey: {
    kicker: '03 — Career journey',
    title: 'From regression suites to *agents.*',
    timeline: [                              // newest first; hollow: true gives an unfilled dot (e.g. education)
      {
        period: 'Oct 2026 — Present',
        title: 'Agentic AI Testing Framework · One HR',
        role: 'QA Automation Engineer · NForce One Pvt. Ltd.',
        text: 'Designing multi-agent test planning and execution with AutoGen, LLM agents and Playwright MCP — scenarios from user stories, evidence from a live browser.',
      },
      {
        period: 'Aug 2024 — Oct 2026',
        title: 'Pega ECM · Consolidated Communications',
        role: 'QA Automation Engineer · NForce One Pvt. Ltd. (joined Jul 2024)',
        text: 'Validated Pega case workflows, Kafka event streams and REST integrations across CRM, provisioning and billing for a US telecom client.',
      },
      {
        period: 'Dec 2020 — Apr 2024',
        title: 'Square Up & SFMS · Government payments',
        role: 'QA Software Test Engineer · Lead winner Corp Pvt. Ltd.',
        text: 'Built Selenium + TestNG frameworks from scratch, automated 50+ regression scripts, and validated bank-API payment workflows with Postman.',
      },
      {
        period: 'May 2015 — May 2019', hollow: true,
        title: 'B.Tech, Computer Science Engineering',
        role: 'Aditya Engineering College · JNTU(K), Andhra Pradesh',
      },
    ],
    employers: {
      title: 'Professional experience',
      items: [
        { company: 'NForce One Pvt. Ltd.',       role: 'QA Automation Engineer',    period: 'Jul 2024 — Present' },
        { company: 'Lead winner Corp Pvt. Ltd.', role: 'QA Software Test Engineer', period: 'Dec 2020 — Apr 2024' },
      ],
    },
    certifications: {
      title: 'Certification',
      items: [
        { title: 'Software Testing', issuer: 'Micro Focus Software University — ABC Technology Training & Upskilling' },
      ],
    },
  },

  /* ── Testimonials ──────────────────────────────────────────────────────────
     Only add REAL recommendations, quoted exactly, ideally with the author's OK.
     One string per paragraph. Leave `items: []` to hide this section entirely.      */
  testimonials: {
    kicker: 'Recommendation',
    title: 'What colleagues *say.*',
    items: [
      {
        quote: [
          'Working with Chandu Syam was a great experience. As the BA/PM on the team, I closely collaborated with him as he was one of the active QA team member and was involved in sprint planning, story grooming, and UAT cycles.',
          'Chandu had a solid grasp of business requirements and translated them into effective test scenarios. He was highly engaged during discussions, often highlighting test impacts that helped refine requirements and improve overall solution quality.',
          'His reliability, clear communication, and commitment to delivering stable releases made him a valuable part of the Agile team.',
        ],
        name: 'Mary Teresina Richard',
        role: 'Business Analyst · Certified Pega Business Architect (CPBA)',
        source: { label: 'LinkedIn recommendation · February 2026', url: 'https://www.linkedin.com/in/chandu-syam' },
      },
    ],
  },

  /* ── Contact + footer ──────────────────────────────────────────────────── */
  contact: {
    kicker: '04 — Contact',
    title: 'Let’s build something *reliable.*',
    lead: 'Open to QA automation, API & integration testing, and agentic AI testing roles. If you need quality engineered into UI, API and event layers — let’s talk.',
    emailLabel: 'Email me',
    copyLabel: 'Copy email',
    resumeLabel: 'Résumé',
    details: [                               // extra rows under Email / Location / Availability
      { label: 'Focus', value: 'QA Automation · API & Integration · Agentic AI' },
    ],
  },
  footer: {
    left: '© 2026 Chandu Syam Penumarthi',
    right: 'built with HTML, CSS & JavaScript',
  },

  /* ── Cursors ───────────────────────────────────────────────────────────────
     The labelled cursors that float around during the build animation: [label, colour].
     Use your own skills. Each cursor prefers to build the part of the page whose text
     mentions its label (e.g. "Kafka" → the Kafka badge). Fewer / shorter labels cover
     less of the page. This is a scripted visual effect — nothing AI runs behind it.   */
  cursors: [
    ['Selenium', '#22D3EE'], ['TestNG', '#F472B6'], ['Cucumber', '#A3E635'], ['Playwright', '#FBBF24'],
    ['Postman', '#A78BFA'], ['Kafka', '#FB7185'], ['REST API', '#38BDF8'], ['Pega', '#34D399'],
    ['Grafana', '#FB923C'], ['AutoGen', '#E879F9'], ['Java', '#2DD4BF'], ['JIRA', '#FACC15'],
  ],

  /* ── Animation timing (milliseconds from page load) ────────────────────── */
  animation: {
    heroStart: 800,        // end of the blank-canvas swarm; hero construction begins
    buildStart: 2300,      // hero is done; auto-scroll through the page begins
    buildEnd: 8300,        // earliest moment the page scrolls back to the top
  },
};
