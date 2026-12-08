import { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { CATALOG } from "../shared/catalog.js";
const HeroCanvas = lazy(() => import("./components/HeroCanvas.jsx"));
import CheckoutModal from "./components/CheckoutModal.jsx";
import ToolkitModal from "./components/ToolkitModal.jsx";
import LeadAutomationConsole from "./components/LeadAutomationConsole.jsx";
import LivePreviewModal from "./components/LivePreviewModal.jsx";
import { IconArrowRight, IconBolt, IconCheck, IconClose, IconQr, IconSpark } from "./components/Icons.jsx";

const HERO_PILLARS = [
  {
    id: "agents",
    label: "Agentic AI Funnels",
    caption: "24/7 WhatsApp + CRM qualification bots capture leads in under 15s."
  },
  {
    id: "funnel",
    label: "Spatial 3D UX",
    caption: "Interactive React + Three.js showcases build trust before the scroll ends."
  },
  {
    id: "settlement",
    label: "0%-Fee Kotak UPI",
    caption: "Server-signed UPI orders + instant UTR verification settle straight to bank."
  }
];

export default function App() {
  const [brand, setBrand] = useState(CATALOG.brand);
  const [activePillar, setActivePillar] = useState("agents");
  const [pause3D, setPause3D] = useState(false);
  const [activePatternId, setActivePatternId] = useState(CATALOG.growthPatterns[0].id);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [activeNicheId, setActiveNicheId] = useState(CATALOG.niches[0].id);
  const [previewNiche, setPreviewNiche] = useState(null);
  const [selectedGoal, setSelectedGoal] = useState("whatsapp-ai-bot");
  const [clientsPerMo, setClientsPerMo] = useState(5);
  const [pkgPrice, setPkgPrice] = useState(3999);
  const [courseSales, setCourseSales] = useState(12);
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
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(""), 2600);
    return () => clearTimeout(t);
  }, [toast]);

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

  const activePillarMeta = useMemo(
    () => HERO_PILLARS.find((p) => p.id === activePillar) || HERO_PILLARS[0],
    [activePillar]
  );

  const projectedMonthly = useMemo(() => {
    const safeClients = Math.max(0, Number(clientsPerMo) || 0);
    const safeCourseSales = Math.max(0, Number(courseSales) || 0);
    return safeClients * Number(pkgPrice) + safeCourseSales * 399;
  }, [clientsPerMo, pkgPrice, courseSales]);

  const whatsappBaseUrl = `https://wa.me/${brand.whatsappNumber}`;

  const jumpToAutomation = (goalValue) => {
    setSelectedGoal(goalValue);
    document.getElementById("automate")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#top" className="brand">
            <span className="brand-mark" aria-hidden="true">SC</span>
            <span>{brand.name}</span>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#growth-engine">Growth Engine</a>
            <a href="#demos">Live Demos</a>
            <a href="#courses">2026 Skills</a>
            <a href="#packs">Vaults</a>
            <a href="#automate">Automate</a>
          </nav>

          <div className="nav-actions">
            <button type="button" className="btn btn-sm btn-ghost" onClick={() => setToolkitOpen(true)}>
              <IconQr size={15} />
              <span>UPI QR Tool</span>
            </button>
            <a className="btn btn-sm btn-primary" href="#automate">
              Book Setup
            </a>
          </div>
        </div>
      </header>

      <main id="main-content">
        <section id="top" className="hero-3d">
          <Suspense fallback={<div className="hero-fallback-orb" aria-hidden="true" />}>
            <HeroCanvas activePillar={activePillar} paused={pause3D} />
          </Suspense>

          <div className="container hero-overlay">
            <div className="hero-grid">
              <div className="hero-copy">
                <div className="pill">
                  <span className="dot-live" aria-hidden="true" />
                  <span>Direct Kotak Settlement · Verified Spatial Engine</span>
                </div>

                <h1 className="kinetic-title">
                  One automated 3D system for leads, high-income skills, and direct UPI revenue.
                </h1>

                <p className="hero-sub">
                  Built on 2026 growth patterns: capture warm buyers in under 15 seconds, demonstrate live agency templates, sell high-income skill tracks, and settle directly into your Kotak bank account with zero gateway fees.
                </p>

                <div className="hero-cta">
                  <a className="btn btn-primary" href="#automate">
                    <span>Launch Automated Inquiry</span>
                    <IconArrowRight size={16} />
                  </a>
                  <a className="btn btn-secondary" href="#courses">
                    <span>Explore 9 High-Income Skills</span>
                  </a>
                  <button type="button" className="btn btn-ghost" onClick={() => setToolkitOpen(true)}>
                    <IconQr size={15} />
                    <span>Free Quote + QR Tool</span>
                  </button>
                </div>

                <div className="hero-metrics">
                  <div className="metric-item">
                    <strong className="tabular-nums">0%</strong>
                    <span className="muted-xs">Gateway Commission</span>
                  </div>
                  <div className="metric-item">
                    <strong className="tabular-nums">9 Tracks</strong>
                    <span className="muted-xs">2026 Career Skills</span>
                  </div>
                  <div className="metric-item">
                    <strong className="tabular-nums">&lt; 15s</strong>
                    <span className="muted-xs">WhatsApp Lead Routing</span>
                  </div>
                </div>
              </div>

              <aside className="hero-control-dock glass-panel" aria-label="3D spatial system telemetry">
                <div className="dock-header">
                  <span className="muted-xs mono">SPATIAL_CORE_R3F</span>
                  <button
                    type="button"
                    className="btn btn-xs btn-ghost"
                    onClick={() => setPause3D((prev) => !prev)}
                  >
                    {pause3D ? "Resume 3D" : "Pause 3D"}
                  </button>
                </div>

                <div className="pillar-tabs" role="tablist" aria-label="System pillars">
                  {HERO_PILLARS.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      role="tab"
                      aria-selected={activePillar === p.id}
                      className={`pillar-btn ${activePillar === p.id ? "active" : ""}`}
                      onClick={() => setActivePillar(p.id)}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>

                <p className="muted-sm">{activePillarMeta.caption}</p>

                <div className="dock-actions">
                  <button
                    type="button"
                    className="btn btn-sm btn-primary btn-full"
                    onClick={() => setCheckoutItemId("pkg-spatial-3d")}
                  >
                    Reserve 3D Storefront Build (₹2,999 Adv)
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section id="growth-engine" className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">2026 Business Pattern Recognition</span>
              <h2>Pick your stage to inspect the automated growth loop</h2>
              <p className="muted">
                Modern buyers expect interactive proof, instant WhatsApp responses, and one-tap UPI checkout instead of slow static brochures.
              </p>
            </div>

            <div className="tabs" role="tablist" aria-label="Business growth stage selector">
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

            <div className="pattern-stage glass-panel">
              <div className="pattern-col">
                <div className="pattern-label">
                  <IconBolt size={15} />
                  <span>Observed Signal &amp; Bottleneck</span>
                </div>
                <h3>{activePattern.stage}</h3>
                <p className="muted-sm"><strong>Buyer signal:</strong> {activePattern.signal}</p>
                <p className="muted-sm"><strong>Revenue leak:</strong> {activePattern.bottleneck}</p>
              </div>

              <div className="pattern-col">
                <div className="pattern-label">
                  <IconSpark size={15} />
                  <span>Automated 2026 Architecture</span>
                </div>
                <p className="pattern-flow">{activePattern.automationLoop}</p>
                <div className="pattern-kpis">
                  <div>
                    <span className="muted-xs">Impact</span>
                    <strong className="tabular-nums">{activePattern.liftMetric}</strong>
                  </div>
                  <div>
                    <span className="muted-xs">Benchmark</span>
                    <strong className="tabular-nums">{activePattern.benchmark}</strong>
                  </div>
                </div>
                <div className="pattern-actions">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => jumpToAutomation(activePattern.recommendedGoal)}
                  >
                    Route to Automated Setup
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setCheckoutItemId(activePattern.recommendedItemId)}
                  >
                    Unlock Recommended Stack
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="demos" className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Embedded Niche Prototypes</span>
              <h2>Interactive high-converting templates inside this single site</h2>
              <p className="muted">
                Inspect AI agencies, fitness studios, and creator cohorts live, or open the interactive mobile prototype drawer before ordering.
              </p>
            </div>

            <div className="tabs" role="tablist" aria-label="Interactive template niches">
              {CATALOG.niches.map((niche) => (
                <button
                  key={niche.id}
                  type="button"
                  role="tab"
                  aria-selected={niche.id === activeNiche.id}
                  className={`tab-btn ${niche.id === activeNiche.id ? "active" : ""}`}
                  onClick={() => setActiveNicheId(niche.id)}
                >
                  {niche.label}
                </button>
              ))}
            </div>

            <div className="demo-shell glass-panel">
              <div>
                <span className="pill-sm">{activeNiche.badge}</span>
                <h3>{activeNiche.demoTitle}</h3>
                <p className="muted-sm">{activeNiche.demoSubtitle}</p>
                <ul className="feature-list">
                  {activeNiche.highlights.map((item) => (
                    <li key={item}>
                      <span className="check-icon"><IconCheck /></span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="demo-action-row">
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => setPreviewNiche(activeNiche)}
                  >
                    Open Interactive Prototype
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setCheckoutItemId("pkg-same-day")}
                  >
                    Launch in 6 Hours (₹999 Adv)
                  </button>
                </div>
              </div>

              <div className="demo-services">
                {activeNiche.services.map((srv) => (
                  <div className="demo-service-row" key={srv.name}>
                    <div>
                      <strong>{srv.name}</strong>
                      <small>{srv.time}</small>
                    </div>
                    <strong className="mono tabular-nums">{srv.price}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="courses" className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">2026 High-Income Skills Academy</span>
              <h2>9 job-ready AI, automation &amp; engineering tracks</h2>
              <p className="muted">
                Practical curriculum curated for Indian founders and freelancers—enroll once via direct Kotak UPI and receive access immediately.
              </p>
            </div>

            <div className="filter-bar">
              <div className="tabs" role="tablist" aria-label="Filter courses by category">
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
                <span className="sr-only">Search courses</span>
                <input
                  id="course-search"
                  name="courseSearch"
                  type="search"
                  className="input search-input"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search MCP, n8n, Three.js, Ads…"
                />
              </label>
            </div>

            {filteredCourses.length === 0 ? (
              <div className="empty-state glass-panel">
                <p className="muted">No skill track matches “{search}”. Reset filters to view all 9 tracks.</p>
                <button
                  type="button"
                  className="btn btn-sm btn-secondary"
                  onClick={() => {
                    setCategory("All");
                    setSearch("");
                  }}
                >
                  Show All Courses
                </button>
              </div>
            ) : (
              <div className="grid-3">
                {filteredCourses.map((course) => (
                  <article className="card glass-panel" key={course.id}>
                    <div>
                      <div className="card-top">
                        <span className="chip">{course.category}</span>
                        <span className="badge-green">{course.level}</span>
                      </div>
                      <h3>{course.title}</h3>
                      <p className="muted-sm">{course.summary}</p>
                      <div className="meta-row tabular-nums">
                        <span>{course.duration}</span>
                        <span>·</span>
                        <span>{course.badge}</span>
                      </div>
                    </div>

                    <div>
                      <div className="price-row tabular-nums">
                        <span className="price-main">₹{course.price}</span>
                        <span className="price-strike">₹{course.originalPrice}</span>
                      </div>
                      <div className="card-actions">
                        <button type="button" className="btn btn-ghost" onClick={() => setSyllabusCourse(course)}>
                          Syllabus
                        </button>
                        <button type="button" className="btn btn-primary" onClick={() => setCheckoutItemId(course.id)}>
                          Buy UPI
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="packs" className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Instant Digital Vaults</span>
              <h2>Deploy faster with templates, closing scripts &amp; Python CLI</h2>
            </div>

            <div className="grid-3">
              {CATALOG.digitalPacks.map((pack) => (
                <article className="card glass-panel" key={pack.id}>
                  <div>
                    <div className="card-top">
                      <span className="chip">{pack.category}</span>
                      <span className="badge-green">{pack.badge}</span>
                    </div>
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

                  <div>
                    <div className="price-row tabular-nums">
                      <span className="price-main">₹{pack.price}</span>
                      <span className="price-strike">₹{pack.originalPrice}</span>
                    </div>
                    <button type="button" className="btn btn-primary btn-full" onClick={() => setCheckoutItemId(pack.id)}>
                      Unlock Pack via Direct UPI
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="packages" className="section">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Done-For-You Agency Packages</span>
              <h2>Launch a conversion site or automated AI growth stack</h2>
              <p className="muted">Reserve with a 50% token advance; pay the remaining half only after preview approval.</p>
            </div>

            <div className="grid-3">
              {CATALOG.packages.map((pkg) => {
                const advanceInr = Math.round((pkg.price * pkg.advancePercent) / 100);
                return (
                  <article className={`card glass-panel ${pkg.popular ? "featured-card" : ""}`} key={pkg.id}>
                    <div>
                      <div className="card-top">
                        <span className="chip">{pkg.delivery}</span>
                        {pkg.popular && <span className="badge-green">Best ROI</span>}
                      </div>
                      <h3>{pkg.name}</h3>
                      <p className="muted-sm">{pkg.bestFor}</p>
                      <div className="price-row tabular-nums">
                        <span className="price-main">₹{pkg.price.toLocaleString("en-IN")}</span>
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

            <div className="planner-box glass-panel">
              <div>
                <span className="eyebrow">Revenue Simulator</span>
                <h3>Project monthly cashflow with SkillCraft</h3>
                <div className="kpi-readout">
                  <span>Projected Monthly Income (0% gateway fees)</span>
                  <strong className="tabular-nums">₹{projectedMonthly.toLocaleString("en-IN")} / month</strong>
                </div>
              </div>
              <div className="planner-inputs">
                <label className="field" htmlFor="sim-clients">
                  <span>Website / Automation Clients per month</span>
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
                  <span>Average Build Package (₹)</span>
                  <select
                    id="sim-pkg"
                    name="packagePrice"
                    className="input tabular-nums"
                    value={pkgPrice}
                    onChange={(e) => setPkgPrice(Number(e.target.value))}
                  >
                    <option value={1999}>₹1,999 Same-Day</option>
                    <option value={3999}>₹3,999 AI Lead Engine</option>
                    <option value={5999}>₹5,999 3D Spatial Stack</option>
                  </select>
                </label>
                <label className="field" htmlFor="sim-courses">
                  <span>Course / Vault Sales per month</span>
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
                  <span>Quick Action</span>
                  <button
                    type="button"
                    className="btn btn-secondary btn-full"
                    onClick={() => jumpToAutomation("full-automation-retainer")}
                  >
                    Build This Income Stack
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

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
            <p className="muted-xs">All-in-one Spatial Web, AI Automation &amp; 0%-Fee Kotak UPI Settlement.</p>
          </div>
          <div className="footer-actions">
            <a className="btn btn-sm btn-ghost" href={`${whatsappBaseUrl}`} target="_blank" rel="noreferrer">
              WhatsApp Support
            </a>
            <button type="button" className="btn btn-sm btn-secondary" onClick={() => setToolkitOpen(true)}>
              Open UPI QR Tool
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
          <div className="modal glass-panel">
            <div className="modal-head">
              <div>
                <span className="pill-sm">{syllabusCourse.category} · {syllabusCourse.level}</span>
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
    </>
  );
}
