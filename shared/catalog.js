/**
 * Authoritative 2026 High-Income Skills, Digital Packs, Service Packages, and Niche Demos.
 * Shared across frontend React UI and backend Vercel Serverless Functions (api/checkout.js)
 * so pricing and catalog metadata never drift.
 */
export const CATALOG = {
  brand: {
    name: "SkillCraft Studio & Academy",
    owner: "Vicky Kumar Das",
    city: "India • Remote Global",
    tagline: "2026 Spatial Web, AI Automation & High-Income Skill Systems"
  },

  courses: [
    {
      id: "mcp-ai-agents-2026",
      title: "MCP Servers & Agentic AI Engineering (2026 Stack)",
      category: "High-Income AI & Code",
      level: "Intermediate • 2026 GitHub Trend",
      duration: "8.5 Hours • 24 Lessons",
      price: 999,
      originalPrice: 2999,
      badge: "Top 2026 GitHub Skill",
      summary:
        "Master Model Context Protocol (MCP), FastAPI-MCP, and autonomous tool-calling agents that Indian & US startups pay ₹40k–₹1.5L/mo to deploy.",
      syllabus: [
        "Model Context Protocol (MCP) Architecture: Tools, Resources & Prompts",
        "Connecting LLMs to SQLite, Postgres, APIs & n8n-MCP Workflows",
        "Building Production Python FastAPI-MCP & Node.js Agent Bridges",
        "Security, Secret Isolation (.env) & Client Retainer Packaging"
      ]
    },
    {
      id: "ai-automation-n8n",
      title: "AI Workflow Automation (n8n, Make & WhatsApp Bots)",
      category: "High-Income AI & Code",
      level: "Beginner to Pro",
      duration: "8 Hours • 22 Lessons",
      price: 899,
      originalPrice: 2499,
      badge: "Zero-Code Retainers",
      summary:
        "Build self-running WhatsApp lead qualification bots, CRM sync pipelines, and automated invoicing workflows using n8n & Make.",
      syllabus: [
        "AI Workflows vs Basic ChatGPT Prompts — What Clients Actually Buy",
        "Webhook Triggers, JSON Routing & Multi-Step n8n Pipelines",
        "Automated WhatsApp + Google Sheets + Email Lead Responder",
        "Pricing & Selling ₹15,000–₹50,000/mo Automation Retainers"
      ]
    },
    {
      id: "r3f-spatial-web",
      title: "React + Three.js (R3F) Award-Winning 3D Websites",
      category: "Spatial Web & Design",
      level: "Beginner to Pro",
      duration: "9 Hours • 25 Lessons",
      price: 999,
      originalPrice: 2799,
      badge: "2026 Awwwards Stack",
      summary:
        "Build spatial glassmorphism 2.0 sites, interactive React Three Fiber WebGL heroes, bento grids, and deploy free on Vercel.",
      syllabus: [
        "React Three Fiber Canvas, Lighting, Shaders & Cursor Parallax",
        "Glassmorphism 2.0, Kinetic Typography & Bento Grid Systems",
        "Mobile 60FPS Performance & WebGL ErrorBoundary Fallbacks",
        "Selling High-Ticket 3D Brand Landing Pages (₹5,999–₹25,000)"
      ]
    },
    {
      id: "retention-video-editing",
      title: "Retention Video Editing & AI Viral Shorts System",
      category: "Creator & Growth",
      level: "Beginner to Intermediate",
      duration: "7.5 Hours • 20 Lessons",
      price: 699,
      originalPrice: 1999,
      badge: "High Creator Demand",
      summary:
        "Learn 3-second hook psychology, DaVinci/CapCut motion pacing, sound design, and AI caption/repurposing workflows for YouTube & Reels.",
      syllabus: [
        "Retention Psychology: Pattern Interrupts & 3-Second Hooks",
        "B-Roll Layering, Keyframe Motion & Sound Design Mixing",
        "AI Transcription, Dynamic Captions & Multi-Platform Scaling",
        "Landing Monthly YouTube & D2C Brand Editing Retainers"
      ]
    },
    {
      id: "performance-marketing-ai",
      title: "AI-Powered Performance Marketing (Meta & Google Ads)",
      category: "Creator & Growth",
      level: "Beginner to Pro",
      duration: "8 Hours • 21 Lessons",
      price: 799,
      originalPrice: 2299,
      badge: "High-Ticket Growth",
      summary:
        "Run profitable Meta Advantage+ & Google Performance Max campaigns with TOFU/MOFU/BOFU funnels, pixel tracking, and AI ad testing.",
      syllabus: [
        "Full-Funnel Strategy (TOFU, MOFU, BOFU) & Offer Hooks",
        "Meta Ads Manager, Google PMax & Server Conversion Tracking",
        "AI Ad-Creative Testing & ROAS Optimization Playbook",
        "Client Reporting & Agency Retainer Contracts"
      ]
    },
    {
      id: "copywriting-cro",
      title: "Direct-Response Copywriting, CRO & Sales Funnels",
      category: "Creator & Growth",
      level: "All Levels",
      duration: "6 Hours • 16 Lessons",
      price: 599,
      originalPrice: 1499,
      badge: "Remote Freelance Skill",
      summary:
        "Write landing pages, WhatsApp/email sales sequences, and train LLMs on brand voice for Conversion Rate Optimization.",
      syllabus: [
        "PAS & AIDA Frameworks + High-Converting Offer Architecture",
        "Landing Page Wireframing & A/B Conversion Audits",
        "Training AI on Brand Voice Without Generic Fluff",
        "Cold Outreach & Upwork/LinkedIn Client Closing"
      ]
    },
    {
      id: "ethical-cybersecurity",
      title: "Ethical Cybersecurity & Defensive Lab Foundations",
      category: "Systems & Security",
      level: "Beginner to Intermediate",
      duration: "6 Hours • 18 Lessons",
      price: 799,
      originalPrice: 1999,
      badge: "100% Legal & Defensive",
      summary:
        "Master networking, OWASP Top 10 web defense, account hardening, and legal bug-bounty reporting in authorized lab environments.",
      syllabus: [
        "TCP/IP, DNS, HTTP/HTTPS & Port Fundamentals",
        "Authorized Legal Practice Labs & Responsible Disclosure",
        "OWASP Top 10 (XSS, CSRF, SQLi, Auth Hardening)",
        "Writing Clear Vulnerability & Audit Reports"
      ]
    },
    {
      id: "linux-python-automation",
      title: "Linux, Android Termux & Python API Automation",
      category: "Systems & Security",
      level: "Beginner Friendly",
      duration: "6.5 Hours • 18 Lessons",
      price: 499,
      originalPrice: 1299,
      badge: "Phone + PC Compatible",
      summary:
        "Master Bash, Git, Python REST API scripting, CSV/JSON automation, and local server deployment right from Android Termux or PC.",
      syllabus: [
        "Linux CLI, Permissions, Pipes & Shell Productivity",
        "Python Data Processing, CSV/JSON & Official REST APIs",
        "Secure .env Secret Handling & Git/GitHub Workflows",
        "Building & Deploying Mini CLI & Web Utilities"
      ]
    },
    {
      id: "all-access-2026-bundle",
      title: "All-Access 2026 High-Income Skills Master Bundle",
      category: "High-Income AI & Code",
      level: "Complete 8-Course + Templates Vault",
      duration: "58+ Hours • Lifetime Access",
      price: 2499,
      originalPrice: 8999,
      badge: "Best Value • Save 72%",
      summary:
        "Unlock all 8 high-income 2026 courses + all ready-to-sell website templates, WhatsApp closing scripts, and Python lead-gen tools.",
      syllabus: [
        "All 8 Complete Courses (MCP Agents, n8n, React Three.js, Video, Ads, Copy, Cyber, Python)",
        "All 3 Ready-to-Deploy Local Business Website Templates",
        "Complete WhatsApp & IG DM Client Closing Playbook",
        "Direct WhatsApp Priority Access & Updates"
      ]
    }
  ],

  digitalPacks: [
    {
      id: "pack-3in1-templates",
      name: "3-in-1 High-Converting Business Templates Pack",
      category: "HTML / React Templates",
      price: 299,
      originalPrice: 999,
      badge: "Instant Delivery",
      summary: "Ready-to-deploy AI Agency, Gym/Salon, and Coaching mobile landing pages with WhatsApp booking & UPI checkout.",
      includes: [
        "AI Agency & Growth Funnel Template",
        "Gym & Unisex Salon Trial Pass Template",
        "Coaching & Batch Admission Template",
        "Zero-cost GitHub Pages & Vercel deploy guide"
      ]
    },
    {
      id: "pack-closing-playbook",
      name: "WhatsApp & DM Client Closing Script Vault",
      category: "Outreach & Sales",
      price: 199,
      originalPrice: 599,
      badge: "Proven Indian Market",
      summary: "Hindi-English outreach scripts, 2-hour follow-up voice-note templates, and 50% advance closing checklists.",
      includes: [
        "12 Niche WhatsApp & Instagram DM Pitches",
        "Price Objection Handling Scripts",
        "50% Advance Payment & Safety SOP"
      ]
    },
    {
      id: "pack-lead-automation",
      name: "Termux + Python Lead Finder & QR Toolkit Pack",
      category: "Automation Scripts",
      price: 399,
      originalPrice: 1299,
      badge: "Zero External Deps",
      summary: "Pure Python 3 CLI for discovering local businesses missing websites and exporting 1-click WhatsApp outreach dashboards.",
      includes: [
        "OpenStreetMap Overpass Lead Pipeline CLI",
        "1-Tap Mobile Outreach HTML Dashboard",
        "Offline SVG UPI QR & Invoice Generator"
      ]
    }
  ],

  packages: [
    {
      id: "pkg-same-day",
      name: "Same-Day Launch Pack",
      price: 1999,
      advancePercent: 50,
      delivery: "4–6 Hours",
      popular: false,
      bestFor: "Gyms, Salons, Tutors, Local Shops & Freelancers",
      features: [
        "Mobile-first conversion landing page",
        "Direct WhatsApp booking & Google Maps link",
        "Direct UPI payment QR checkout integration",
        "Free Vercel / GitHub Pages deployment (₹0/mo)"
      ]
    },
    {
      id: "pkg-growth-engine",
      name: "AI Lead & Growth Engine",
      price: 3999,
      advancePercent: 50,
      delivery: "24 Hours",
      popular: true,
      bestFor: "Agencies, Coaches, Real Estate & D2C Brands",
      features: [
        "Interactive multi-section 3D/bento conversion site",
        "Automated WhatsApp lead qualification + Sheet sync",
        "Custom UPI QR + Invoice Toolkit page",
        "7-day post-launch support & iterations"
      ]
    },
    {
      id: "pkg-spatial-3d",
      name: "3D Spatial Brand & Course Stack",
      price: 5999,
      advancePercent: 50,
      delivery: "48 Hours",
      popular: false,
      bestFor: "Creators, Educators, SaaS Founders & Agencies",
      features: [
        "Custom React + Three.js WebGL storefront",
        "Server-backed checkout API + direct UPI settlement",
        "Course syllabus modals + digital delivery funnel",
        "14-day priority WhatsApp support"
      ]
    }
  ],

  niches: [
    {
      id: "ai-agency",
      label: "AI & Growth Agencies",
      demoTitle: "NexFlow AI Automation Studio",
      demoSubtitle: "24/7 WhatsApp Lead Bots & High-ROI Funnels",
      badge: "2026 High-Ticket Demo",
      accent: "#10b981",
      highlights: ["Automated WhatsApp Lead Capture", "n8n + CRM Workflow Integration", "Retainer Discovery Call Booking"],
      services: [
        { name: "WhatsApp Lead Bot + CRM Sync", price: "₹3,999", time: "48 hrs" },
        { name: "10 Retention Shorts Edit Pack", price: "₹4,999", time: "5 days" },
        { name: "Meta + Google Ads Funnel", price: "₹5,999", time: "72 hrs" }
      ],
      ctaLabel: "Book Strategy Call on WhatsApp"
    },
    {
      id: "gym-salon",
      label: "Gyms, Salons & Cafes",
      demoTitle: "IronPulse Fitness & Studio",
      demoSubtitle: "Trial Passes & Membership Booking",
      badge: "Local Lifestyle Demo",
      accent: "#f59e0b",
      highlights: ["7-Day Trial Lead Capture", "Transparent Membership Cards", "Instant UPI Pass Booking"],
      services: [
        { name: "7-Day Transformation Trial", price: "₹299", time: "Limited" },
        { name: "Monthly Pro Membership", price: "₹1,499", time: "30 Days" },
        { name: "Personal Training Kickstart", price: "₹3,999", time: "12 Sessions" }
      ],
      ctaLabel: "Claim Trial Pass on WhatsApp"
    },
    {
      id: "coaching",
      label: "Coaching & Creators",
      demoTitle: "Rankers Tech & Career Hub",
      demoSubtitle: "Demo Classes, Courses & Digital Checkout",
      badge: "Education Demo",
      accent: "#6366f1",
      highlights: ["Student Batch Inquiry Form", "Direct Course UPI Checkout", "Parent & Learner WhatsApp Connect"],
      services: [
        { name: "2-Day Live AI & Coding Demo", price: "₹0", time: "Live" },
        { name: "Foundation Cohort (Monthly)", price: "₹1,800", time: "Small Group" },
        { name: "1-on-1 Portfolio Sprint", price: "₹3,500", time: "Weekend" }
      ],
      ctaLabel: "Reserve Free Demo Slot"
    }
  ],

  growthPatterns: [
    {
      id: "pattern-local-brand",
      stage: "Local Business & Service Studio",
      signal: "Traffic clicks ads or Maps, waits 4+ hours for a reply, and drops off.",
      bottleneck: "Disconnected Instagram bio link, no instant pricing, and slow manual callbacks.",
      automationLoop: "Spatial Hero Proof + 1-Tap Trial Pass + Automated WhatsApp Qualification + 0%-Fee UPI Advance QR",
      liftMetric: "2.8× faster booking",
      benchmark: "< 15s lead handoff",
      recommendedItemId: "pkg-same-day",
      recommendedGoal: "whatsapp-ai-bot"
    },
    {
      id: "pattern-agency",
      stage: "Agency & Solo Freelancer",
      signal: "Custom proposals take days to prepare while warm prospects compare 4 vendors.",
      bottleneck: "Static PDF decks fail to demonstrate live technical depth or collect instant token advances.",
      automationLoop: "Interactive 3D Case Preview + Live Quote & QR Toolkit + Automated Scope Capture API",
      liftMetric: "50% advance close",
      benchmark: "₹35k–₹80k/mo recurring",
      recommendedItemId: "pkg-growth-engine",
      recommendedGoal: "spatial-3d-site"
    },
    {
      id: "pattern-creator",
      stage: "Educator & Digital Creator",
      signal: "Audience watches reels/shorts but DMs go unanswered overnight.",
      bottleneck: "High gateway fees (2%–3%) and multi-step checkout drop-off on mobile.",
      automationLoop: "Interactive Syllabus Drawer + Server-Signed UPI Order + Automated UTR Receipt Verification",
      liftMetric: "0% gateway fee",
      benchmark: "Instant Kotak settlement",
      recommendedItemId: "mcp-ai-agents-2026",
      recommendedGoal: "high-income-skills"
    },
    {
      id: "pattern-saas",
      stage: "AI Startup & Growth Team",
      signal: "Visitors skim headlines in 5 seconds without grasping multi-agent workflow value.",
      bottleneck: "Text-heavy brochure pages with zero interactive product proof or structured AI telemetry.",
      automationLoop: "R3F 3D System Topology + Predictive Goal Router + Server Webhook CRM Dispatch",
      liftMetric: "3.4× demo conversion",
      benchmark: "Single-repo Vercel edge",
      recommendedItemId: "pkg-spatial-3d",
      recommendedGoal: "full-automation-retainer"
    }
  ]
};

export function findCatalogItem(itemId) {
  for (const c of CATALOG.courses) {
    if (c.id === itemId) {
      return {
        kind: "course",
        id: c.id,
        title: `Course: ${c.title}`,
        amountInr: c.price,
        note: "Direct UPI payment to Vicky's Kotak account. Send UTR on WhatsApp for instant access."
      };
    }
  }
  for (const p of CATALOG.digitalPacks) {
    if (p.id === itemId) {
      return {
        kind: "pack",
        id: p.id,
        title: `Digital Pack: ${p.name}`,
        amountInr: p.price,
        note: "Instant download link delivered via WhatsApp/Email after UTR confirmation."
      };
    }
  }
  for (const pkg of CATALOG.packages) {
    if (pkg.id === itemId) {
      const adv = Math.round((pkg.price * pkg.advancePercent) / 100);
      return {
        kind: "package",
        id: pkg.id,
        title: `${pkg.name} (${pkg.advancePercent}% Advance)`,
        amountInr: adv,
        totalInr: pkg.price,
        note: `Total package ₹${pkg.price.toLocaleString("en-IN")}. Remaining ₹${(pkg.price - adv).toLocaleString("en-IN")} after preview approval.`
      };
    }
  }
  return null;
}
