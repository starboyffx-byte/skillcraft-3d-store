import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CATALOG } from "../shared/catalog.js";
import WebGPUStage from "./scene/WebGPUStage.jsx";
import CheckoutModal from "./components/CheckoutModal.jsx";
import ToolkitModal from "./components/ToolkitModal.jsx";
import LeadAutomationConsole from "./components/LeadAutomationConsole.jsx";
import LivePreviewModal from "./components/LivePreviewModal.jsx";
import { IconArrowRight, IconCheck, IconClose, IconQr, IconSpark } from "./components/Icons.jsx";

gsap.registerPlugin(ScrollTrigger);

const CHAPTER_LABELS = [
  "PROLOGUE · SPATIAL WEB",
  "ACT I · THE 15-SECOND LEAK",
  "ACT II · TRAVERTINE CRAFT",
  "ACT III · 2026 MASTERY INDEX",
  "FINALE · DIRECT SETTLEMENT"
];

export default function App() {
  const scrollProgressRef = useRef(0);
  const pageRef = useRef(null);

  const [brand, setBrand] = useState(CATALOG.brand);
  const [backendLabel, setBackendLabel] = useState("WebGPU Ready");
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [pause3D, setPause3D] = useState(false);

  const [activePatternId, setActivePatternId] = useState(CATALOG.growthPatterns[0].id);
  const [activeNicheId, setActiveNicheId] = useState(CATALOG.niches[0].id);
  const [previewNiche, setPreviewNiche] = useState(null);

  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedGoal, setSelectedGoal] = useState("spatial-3d-site");

  const [clientsPerMo, setClientsPerMo] = useState(5);
  const [pkgPrice, setPkgPrice] = useState(3999);
  const [courseSales, setCourseSales] = useState(14);

  const [checkoutItemId, setCheckoutItemId] = useState(null);
  const [syllabusCourse, setSyllabusCourse] = useState(null);
  const [toolkitOpen, setToolkitOpen] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    fetch("/api/catalog")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.brand) setBrand(data.brand);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const buyId = params.get("buy");
    const goalParam = params.get("goal");
    const patternParam = params.get("pattern");
    const toolParam = params.get("tool");
    const src = params.get("src");

    if (patternParam && CATALOG.growthPatterns.some((p) => p.id === patternParam)) {
      setActivePatternId(patternParam);
    }
    if (goalParam) {
      setSelectedGoal(goalParam);
      setTimeout(() => {
        document.getElementById("commission")?.scrollIntoView({ behavior: "smooth" });
      }, 350);
    }
    if (buyId) {
      setCheckoutItemId(buyId);
    } else if (toolParam === "qr") {
      setToolkitOpen(true);
    }
    if (src === "ig") {
      setToast("Instagram VIP Funnel Unlocked · Direct 0% UPI Ready");
    }
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          const idx = Math.min(
            CHAPTER_LABELS.length - 1,
            Math.floor(self.progress * CHAPTER_LABELS.length)
          );
          setActiveChapterIdx((prev) => (prev === idx ? prev : idx));
        }
      });

      if (!reduced) {
        gsap.utils.toArray(".reveal-plate").forEach((el) => {
          gsap.fromTo(
            el,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              ease: "power2.out",
              scrollTrigger: {
                trigger: el,
                start: "top 86%",
                once: true
              }
            }
          );
        });
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const categories = useMemo(
    () => ["All", ...new Set(CATALOG.courses.map((c) => c.category))],
    []
  );

  const filteredCourses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CATALOG.courses.filter((c) => {
      const catOk = category === "All" || c.category === category;
      const textOk =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [category, search]);

  const activePattern = useMemo(
    () => CATALOG.growthPatterns.find((p) => p.id === activePatternId) || CATALOG.growthPatterns[0],
    [activePatternId]
  );

  const activeNiche = useMemo(
    () => CATALOG.niches.find((n) => n.id === activeNicheId) || CATALOG.niches[0],
    [activeNicheId]
  );

  const projectedMonthly = useMemo(() => {
    const safeClients = Math.max(0, Number(clientsPerMo) || 0);
    const safeCourseSales = Math.max(0, Number(courseSales) || 0);
    return safeClients * Number(pkgPrice) + safeCourseSales * 399;
  }, [clientsPerMo, pkgPrice, courseSales]);

  const whatsappBaseUrl = `https://wa.me/${brand.whatsappNumber}`;

  const jumpToCommission = (goalValue) => {
    setSelectedGoal(goalValue);
    document.getElementById("commission")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div ref={pageRef} className="site-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Persistent Scroll-Driven Three.js WebGPU + TSL Backdrop */}
      <WebGPUStage
        scrollProgressRef={scrollProgressRef}
        paused={pause3D}
        onBackendReady={(label) => setBackendLabel(label)}
      />

      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#prologue" className="brand">
            <span className="brand-dot" aria-hidden="true" />
            <span>{brand.name}</span>
          </a>

          <nav className="nav-links" aria-label="Story chapters">
            <a href="#act-one">01 Pattern</a>
            <a href="#act-two">02 Craft</a>
            <a href="#act-three">03 Academy</a>
            <a href="#packages">04 Studio</a>
            <a href="#commission">05 Commission</a>
          </nav>

          <div className="nav-actions">
            <button
              type="button"
              className="btn btn-xs btn-ghost"
              onClick={() => setPause3D((p) => !p)}
              title="Toggle 3D camera motion"
            >
              {pause3D ? "Play 3D" : "Pause 3D"}
            </button>
            <button type="button" className="btn btn-sm btn-ghost" onClick={() => setToolkitOpen(true)}>
              <IconQr size={15} />
              <span>QR Tool</span>
            </button>
            <a className="btn btn-sm btn-primary" href="#commission">
              Commission
            </a>
          </div>
        </div>
      </header>

      {/* Live WebGPU Telemetry Pill */}
      <aside className="story-hud" aria-label="Story chapter indicator">
        <span className="mono">{CHAPTER_LABELS[activeChapterIdx]}</span>
        <span className="hud-sep" aria-hidden="true">/</span>
        <span className="mono hud-gpu">{backendLabel}</span>
      </aside>

      <main id="main-content">
        {/* PROLOGUE */}
        <section id="prologue" className="chapter hero-monograph">
          <div className="container">
            <div className="hero-split">
              <div className="hero-editorial">
                <div className="mono kicker">MONOGRAPH 2026 · {brand.owner.toUpperCase()}</div>
                <h1 className="display-headline">
                  Digital craftsmanship shaped in <em className="serif-italic">real-time WebGPU</em> &amp; autonomous flow.
                </h1>
                <p className="lead-copy">
                  A unified cinema storefront where interactive 3D architecture, instant AI lead routing, 9 high-income engineering skills, and direct zero-fee Kotak UPI settlement live inside one deliberate narrative.
                </p>

                <div className="hero-cta-row">
                  <a className="btn btn-primary" href="#commission">
                    <span>Start Automated Brief</span>
                    <IconArrowRight size={16} />
                  </a>
                  <a className="btn btn-secondary" href="#act-three">
                    <span>Browse 9 Skill Tracks</span>
                  </a>
                  <button type="button" className="btn btn-ghost" onClick={() => setToolkitOpen(true)}>
                    <span>Free UPI Quote Tool</span>
                  </button>
                </div>

                <dl className="hero-stats-strip">
                  <div>
                    <dt>Renderer</dt>
                    <dd className="mono tabular-nums">{backendLabel} + TSL</dd>
                  </div>
                  <div>
                    <dt>Settlement</dt>
                    <dd className="mono tabular-nums">0% Fee Direct UPI</dd>
                  </div>
                  <div>
                    <dt>Lead Speed</dt>
                    <dd className="mono tabular-nums">&lt; 15s WhatsApp Brief</dd>
                  </div>
                </dl>
              </div>

              <figure className="hero-plate reveal-plate">
                <img
                  src="/images/hero-sculpture.jpg"
                  alt="Obsidian and brushed brass kinetic gyroscope sculpture illuminated by warm gold and cyan rim lighting"
                  width="1280"
                  height="720"
                  fetchPriority="high"
                  className="plate-image"
                />
                <figcaption className="plate-caption">
                  <span className="mono">PLATE 01 · SPATIAL GYROSCOPE</span>
                  <span>Interactive Forma GLB + WebGPU TSL Horizon Active in Background</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ACT I: 2026 PATTERN RECOGNITION */}
        <section id="act-one" className="chapter chapter-dark">
          <div className="container">
            <div className="chapter-meta-bar">
              <span className="mono chapter-code">ACT I · 2026 CONVERSION PATTERN RECOGNITION</span>
              <span className="mono chapter-line" />
            </div>

            <div className="split-editorial">
              <div>
                <h2 className="chapter-title">
                  Why static pages lose warm buyers in <em className="serif-italic">fifteen seconds</em>
                </h2>
                <p className="lead-copy">
                  In 2026, attention breaks at the gap between curiosity and response. Select your business stage below to inspect the exact friction loop and our automated architectural fix.
                </p>

                <div className="tabs chapter-tabs" role="tablist" aria-label="Business growth stage selector">
                  {CATALOG.growthPatterns.map((pattern) => (
                    <button
                      key={pattern.id}
                      type="button"
                      role="tab"
                      aria-selected={activePattern.id === pattern.id}
                      className={`tab-btn ${activePattern.id === pattern.id ? "active" : ""}`}
                      onClick={() => setActivePatternId(pattern.id)}
                    >
                      {pattern.stage}
                    </button>
                  ))}
                </div>

                <article className="editorial-panel pattern-dossier reveal-plate">
                  <div className="dossier-row">
                    <span className="mono muted-xs">OBSERVED SIGNAL</span>
                    <p>{activePattern.signal}</p>
                  </div>
                  <div className="dossier-row">
                    <span className="mono muted-xs">REVENUE LEAK</span>
                    <p>{activePattern.bottleneck}</p>
                  </div>
                  <div className="dossier-highlight">
                    <span className="mono plate-tag">
                      <IconSpark size={14} /> AUTOMATED 2026 ARCHITECTURE
                    </span>
                    <p>{activePattern.automationLoop}</p>
                  </div>
                  <div className="dossier-metrics tabular-nums">
                    <div>
                      <span className="muted-xs">Measured Lift</span>
                      <strong>{activePattern.liftMetric}</strong>
                    </div>
                    <div>
                      <span className="muted-xs">Target Outcome</span>
                      <strong>{activePattern.benchmark}</strong>
                    </div>
                  </div>
                  <div className="hero-cta-row">
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => jumpToCommission(activePattern.recommendedGoal)}
                    >
                      Automate This Flow
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setCheckoutItemId(activePattern.recommendedItemId)}
                    >
                      Unlock Stack Directly
                    </button>
                  </div>
                </article>
              </div>

              <figure className="editorial-plate reveal-plate">
                <img
                  src="/images/chapter-agents.jpg"
                  alt="Smoked optical glass prisms and luminous amber fiber pathways across basalt monoliths"
                  width="1280"
                  height="720"
                  loading="lazy"
                  className="plate-image"
                />
                <figcaption className="plate-caption">
                  <span className="mono">PLATE 02 · AGENTIC ROUTING</span>
                  <span>Autonomous WhatsApp Bots + Server Validation Replace Manual Inbox Delays</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* ACT II: SUNLIT TRAVERTINE INTERLUDE — SPATIAL CRAFT & LIVE PROTOTYPES */}
        <section id="act-two" className="chapter chapter-travertine">
          <div className="container">
            <div className="chapter-meta-bar travertine-bar">
              <span className="mono chapter-code">ACT II · TRAVERTINE STUDIO GALLERY</span>
              <span className="mono chapter-line" />
            </div>

            <div className="split-editorial">
              <div className="gallery-stack">
                <figure className="travertine-plate reveal-plate">
                  <img
                    src="/images/chapter-craft.jpg"
                    alt="Sunlit architectural travertine stone desk with mirror chrome geometric polyhedron and matte hardware dial"
                    width="1280"
                    height="720"
                    loading="lazy"
                    className="plate-image"
                  />
                  <figcaption className="plate-caption travertine-caption">
                    <span className="mono">PLATE 03 · SWISS TACTILE CRAFT</span>
                    <span>High-Contrast Daylight Study · Responsive Interactive Prototypes</span>
                  </figcaption>
                </figure>

                <div className="forma-render-card reveal-plate">
                  <img
                    src="/images/forma-sculpture-preview.png"
                    alt="Watertight CAD isometric render of the kinetic brass and obsidian sculpture exported via Forma"
                    width="768"
                    height="768"
                    loading="lazy"
                    className="forma-thumb"
                  />
                  <div>
                    <span className="mono travertine-eyebrow">FORMA ENGINE ASSET</span>
                    <h3>Precision GLB Geometry</h3>
                    <p className="travertine-muted">
                      Engineered in Rust (`WT=ok NM=0`) and streamed directly into the live WebGPU canvas behind this page.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="chapter-title travertine-ink">
                  Test live industry worlds before commissioning a <em className="serif-italic">single pixel</em>
                </h2>
                <p className="travertine-muted">
                  Switch sectors to inspect mobile booking flows, service menus, and instant advance checkout mechanics built inside this monograph.
                </p>

                <div className="tabs travertine-tabs" role="tablist" aria-label="Interactive sector prototypes">
                  {CATALOG.niches.map((niche) => (
                    <button
                      key={niche.id}
                      type="button"
                      role="tab"
                      aria-selected={niche.id === activeNiche.id}
                      className={`tab-btn travertine-tab ${niche.id === activeNiche.id ? "active" : ""}`}
                      onClick={() => setActiveNicheId(niche.id)}
                    >
                      {niche.label}
                    </button>
                  ))}
                </div>

                <div className="travertine-card reveal-plate">
                  <span className="mono travertine-eyebrow">{activeNiche.badge}</span>
                  <h3 className="travertine-ink">{activeNiche.demoTitle}</h3>
                  <p className="travertine-muted">{activeNiche.demoSubtitle}</p>

                  <div className="travertine-services">
                    {activeNiche.services.map((srv) => (
                      <div className="travertine-service-row" key={srv.name}>
                        <div>
                          <strong>{srv.name}</strong>
                          <small>{srv.time}</small>
                        </div>
                        <span className="mono tabular-nums">{srv.price}</span>
                      </div>
                    ))}
                  </div>

                  <div className="hero-cta-row">
                    <button
                      type="button"
                      className="btn btn-ink"
                      onClick={() => setPreviewNiche(activeNiche)}
                    >
                      Launch Live Prototype Sandbox
                    </button>
                    <button
                      type="button"
                      className="btn btn-travertine-outline"
                      onClick={() => setCheckoutItemId("pkg-same-day")}
                    >
                      Order Similar (₹999 Adv)
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ACT III: 2026 HIGH-INCOME SKILLS CATALOG & VAULTS */}
        <section id="act-three" className="chapter chapter-dark">
          <div className="container">
            <div className="chapter-meta-bar">
              <span className="mono chapter-code">ACT III · HIGH-INCOME SKILLS &amp; DIGITAL VAULTS</span>
              <span className="mono chapter-line" />
            </div>

            <div className="section-intro-split">
              <div>
                <h2 className="chapter-title">
                  Nine production skills for <em className="serif-italic">2026 technical leverage</em>
                </h2>
              </div>
              <p className="lead-copy">
                Skip theory-heavy filler. Master MCP Agents, n8n workflows, React + Three.js WebGPU, retention editing, and Ads CRO—enroll via server-verified Kotak UPI with zero platform cuts.
              </p>
            </div>

            <div className="filter-bar">
              <div className="tabs" role="tablist" aria-label="Filter skill tracks">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={category === cat}
                    className={`tab-btn ${category === cat ? "active" : ""}`}
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <label className="search-label" htmlFor="course-search">
                <span className="sr-only">Search 2026 skills</span>
                <input
                  id="course-search"
                  name="courseSearch"
                  type="search"
                  className="input search-input"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter MCP, WebGPU, n8n, Ads…"
                />
              </label>
            </div>

            {filteredCourses.length === 0 ? (
              <div className="empty-state editorial-panel">
                <p className="muted">No track matches “{search}”.</p>
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={() => {
                    setCategory("All");
                    setSearch("");
                  }}
                >
                  Reset Archive Filter
                </button>
              </div>
            ) : (
              <div className="index-grid">
                {filteredCourses.map((course, idx) => (
                  <article className="archive-card editorial-panel reveal-plate" key={course.id}>
                    <div>
                      <div className="archive-card-head">
                        <span className="mono muted-xs">TRACK 0{idx + 1} · {course.category}</span>
                        <span className="badge-green">{course.badge}</span>
                      </div>
                      <h3>{course.title}</h3>
                      <p className="muted-sm">{course.summary}</p>
                    </div>
                    <div>
                      <div className="meta-row tabular-nums">
                        <span>{course.duration}</span>
                        <span>·</span>
                        <span>{course.level}</span>
                      </div>
                      <div className="archive-footer">
                        <div className="price-pair tabular-nums">
                          <strong className="price-main">₹{course.price}</strong>
                          <span className="price-strike">₹{course.originalPrice}</span>
                        </div>
                        <div className="card-actions-inline">
                          <button type="button" className="btn btn-xs btn-ghost" onClick={() => setSyllabusCourse(course)}>
                            Syllabus
                          </button>
                          <button type="button" className="btn btn-xs btn-primary" onClick={() => setCheckoutItemId(course.id)}>
                            Buy UPI
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <div className="vaults-divider">
              <h3 className="vaults-title">Instant Digital Toolkits &amp; Python Automation Vaults</h3>
              <div className="grid-3">
                {CATALOG.digitalPacks.map((pack) => (
                  <article className="editorial-panel vault-card reveal-plate" key={pack.id}>
                    <div>
                      <span className="plate-tag">{pack.badge}</span>
                      <h3>{pack.name}</h3>
                      <p className="muted-sm">{pack.summary}</p>
                      <ul className="feature-list">
                        {pack.includes.map((line) => (
                          <li key={line}>
                            <span className="check-icon"><IconCheck /></span>
                            <span>{line}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="vault-bottom">
                      <div className="price-pair tabular-nums">
                        <strong className="price-main">₹{pack.price}</strong>
                        <span className="price-strike">₹{pack.originalPrice}</span>
                      </div>
                      <button type="button" className="btn btn-sm btn-primary" onClick={() => setCheckoutItemId(pack.id)}>
                        Unlock Now
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ACT IV: STUDIO PACKAGES & REVENUE SIMULATOR */}
        <section id="packages" className="chapter chapter-dark">
          <div className="container">
            <div className="chapter-meta-bar">
              <span className="mono chapter-code">ACT IV · STUDIO COMMISSIONS &amp; CASHFLOW</span>
              <span className="mono chapter-line" />
            </div>

            <div className="section-intro-split">
              <h2 className="chapter-title">
                Done-for-you WebGPU <em className="serif-italic">studio tiers</em>
              </h2>
              <p className="lead-copy">
                Book with a 50% advance straight to Kotak UPI; settle the balance only once the live interactive preview earns your approval.
              </p>
            </div>

            <div className="grid-3">
              {CATALOG.packages.map((pkg) => {
                const advanceInr = Math.round((pkg.price * pkg.advancePercent) / 100);
                return (
                  <article
                    className={`editorial-panel tier-card reveal-plate ${pkg.popular ? "tier-featured" : ""}`}
                    key={pkg.id}
                  >
                    <div>
                      <div className="archive-card-head">
                        <span className="mono muted-xs">{pkg.delivery}</span>
                        {pkg.popular && <span className="badge-green">Recommended</span>}
                      </div>
                      <h3>{pkg.name}</h3>
                      <p className="muted-sm">{pkg.bestFor}</p>
                      <div className="price-pair tabular-nums">
                        <strong className="price-main">₹{pkg.price.toLocaleString("en-IN")}</strong>
                        <span className="muted-xs">₹{advanceInr.toLocaleString("en-IN")} advance</span>
                      </div>
                      <ul className="feature-list">
                        {pkg.features.map((feat) => (
                          <li key={feat}>
                            <span className="check-icon"><IconCheck /></span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button type="button" className="btn btn-primary btn-full" onClick={() => setCheckoutItemId(pkg.id)}>
                      Pay ₹{advanceInr.toLocaleString("en-IN")} Advance via UPI
                    </button>
                  </article>
                );
              })}
            </div>

            <div className="editorial-panel simulator-plate reveal-plate">
              <div>
                <span className="mono muted-xs">CASHFLOW PROJECTION MODEL</span>
                <h3>Calculate recurring solo studio income</h3>
                <div className="kpi-readout">
                  <span className="muted-xs">Net Monthly Cashflow (0% payment fees)</span>
                  <strong className="tabular-nums">₹{projectedMonthly.toLocaleString("en-IN")} / month</strong>
                </div>
              </div>
              <div className="planner-inputs">
                <label className="field" htmlFor="sim-clients">
                  <span>Monthly Builds / Clients</span>
                  <input
                    id="sim-clients"
                    name="clientsPerMonth"
                    type="number"
                    min="0"
                    max="100"
                    className="input tabular-nums"
                    value={clientsPerMo}
                    onChange={(e) => setClientsPerMo(e.target.value)}
                  />
                </label>
                <label className="field" htmlFor="sim-pkg">
                  <span>Average Commission Tier</span>
                  <select
                    id="sim-pkg"
                    name="packagePrice"
                    className="input tabular-nums"
                    value={pkgPrice}
                    onChange={(e) => setPkgPrice(Number(e.target.value))}
                  >
                    <option value={1999}>₹1,999 Same-Day</option>
                    <option value={3999}>₹3,999 AI Lead Engine</option>
                    <option value={5999}>₹5,999 WebGPU Spatial</option>
                  </select>
                </label>
                <label className="field" htmlFor="sim-courses">
                  <span>Monthly Course / Vault Units</span>
                  <input
                    id="sim-courses"
                    name="courseSalesPerMonth"
                    type="number"
                    min="0"
                    max="500"
                    className="input tabular-nums"
                    value={courseSales}
                    onChange={(e) => setCourseSales(e.target.value)}
                  />
                </label>
                <div className="field">
                  <span>Kickoff Action</span>
                  <button
                    type="button"
                    className="btn btn-secondary btn-full"
                    onClick={() => jumpToCommission("full-automation-retainer")}
                  >
                    Commission This Stack
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FINALE: AUTOMATED INTAKE CONSOLE */}
        <LeadAutomationConsole
          selectedGoal={selectedGoal}
          onGoalChange={setSelectedGoal}
          onSelectItem={(itemId) => setCheckoutItemId(itemId)}
          onToast={(msg) => setToast(msg)}
        />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong>{brand.name}</strong>
            <p className="muted-xs">
              WebGPU + TSL Monograph Experience · Direct Kotak Settlement · Zero Platform Fees.
            </p>
          </div>
          <div className="footer-actions">
            <a className="btn btn-sm btn-ghost" href={whatsappBaseUrl} target="_blank" rel="noreferrer">
              WhatsApp Studio
            </a>
            <button type="button" className="btn btn-sm btn-secondary" onClick={() => setToolkitOpen(true)}>
              Open UPI QR Generator
            </button>
          </div>
        </div>
      </footer>

      <CheckoutModal
        itemId={checkoutItemId}
        onClose={() => setCheckoutItemId(null)}
        onToast={(msg) => setToast(msg)}
      />

      <ToolkitModal
        open={toolkitOpen}
        onClose={() => setToolkitOpen(false)}
        onToast={(msg) => setToast(msg)}
      />

      <LivePreviewModal
        niche={previewNiche}
        whatsappBaseUrl={whatsappBaseUrl}
        onClose={() => setPreviewNiche(null)}
        onBookTemplate={(pkgId) => setCheckoutItemId(pkgId)}
      />

      {syllabusCourse && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="syllabus-modal-title"
          onClick={(e) => e.target === e.currentTarget && setSyllabusCourse(null)}
        >
          <div className="modal editorial-panel">
            <div className="modal-head">
              <div>
                <span className="plate-tag">{syllabusCourse.category} · {syllabusCourse.level}</span>
                <h2 id="syllabus-modal-title">{syllabusCourse.title}</h2>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSyllabusCourse(null)}
                aria-label="Close syllabus dialog"
              >
                <IconClose size={16} />
              </button>
            </div>
            <p className="muted-sm">{syllabusCourse.summary}</p>
            <ul className="feature-list">
              {syllabusCourse.syllabus.map((m) => (
                <li key={m}>
                  <span className="check-icon"><IconCheck /></span>
                  <span>{m}</span>
                </li>
              ))}
            </ul>
            <div className="modal-actions syllabus-cta">
              <button
                type="button"
                className="btn btn-primary btn-full"
                onClick={() => {
                  const id = syllabusCourse.id;
                  setSyllabusCourse(null);
                  setCheckoutItemId(id);
                }}
              >
                Enroll via Direct UPI (₹{syllabusCourse.price})
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
