import React, { useEffect, useMemo, useState } from "react";
import { CATALOG } from "../shared/catalog.js";
import HeroCanvas from "./components/HeroCanvas.jsx";
import CheckoutModal from "./components/CheckoutModal.jsx";
import ToolkitModal from "./components/ToolkitModal.jsx";

function formatInr(val) {
  return `₹${Number(val || 0).toLocaleString("en-IN")}`;
}

export default function App() {
  const [catalog, setCatalog] = useState(CATALOG);
  const [activeNicheId, setActiveNicheId] = useState(CATALOG.niches[0].id);
  const [courseCategory, setCourseCategory] = useState("All");
  const [courseSearch, setCourseSearch] = useState("");
  const [checkoutItemId, setCheckoutItemId] = useState(null);
  const [syllabusCourse, setSyllabusCourse] = useState(null);
  const [toolkitOpen, setToolkitOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [clients, setClients] = useState(3);
  const [ticket, setTicket] = useState(3999);
  const [enrollments, setEnrollments] = useState(4);
  const [courseAvg, setCourseAvg] = useState(899);

  useEffect(() => {
    fetch("/api/catalog")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.courses?.length) setCatalog(data);
      })
      .catch(() => {});
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2400);
  };

  const categories = useMemo(
    () => ["All", ...new Set(catalog.courses.map((c) => c.category))],
    [catalog.courses]
  );

  const filteredCourses = useMemo(() => {
    const q = courseSearch.trim().toLowerCase();
    return catalog.courses.filter((c) => {
      const catOk = courseCategory === "All" || c.category === courseCategory;
      const qOk =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.summary.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return catOk && qOk;
    });
  }, [catalog.courses, courseCategory, courseSearch]);

  const activeNiche = useMemo(
    () => catalog.niches.find((n) => n.id === activeNicheId) || catalog.niches[0],
    [catalog.niches, activeNicheId]
  );

  const projectedRevenue = clients * ticket + enrollments * courseAvg;

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">SC</span>
            <span>{catalog.brand.name}</span>
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#courses">2026 Skills</a>
            <a href="#bento">Stack</a>
            <a href="#demos">Live Demos</a>
            <a href="#packs">Digital Packs</a>
            <a href="#packages">Agency</a>
          </nav>
          <div className="nav-actions">
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setToolkitOpen(true)}>
              Free QR Tool
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => setCheckoutItemId("all-access-2026-bundle")}>
              All-Access Pass
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Spatial 3D WebGL Hero */}
        <section className="hero-3d">
          <HeroCanvas />
          <div className="container hero-overlay">
            <div className="hero-copy">
              <span className="pill">
                <span className="dot-live" /> 2026 Spatial Web + GitHub &amp; YouTube High-Income Stack
              </span>
              <h1 className="kinetic-title">
                Build <span className="gradient-text">AI Agents, 3D Web</span> &amp; High-Income Digital Systems.
              </h1>
              <p className="hero-sub">
                Master the highest-paying 2026 skills — MCP Servers, n8n Workflow Automation, React Three Fiber, Retention Video &amp; Performance Ads. Instant enrollment with <strong>0% fee direct Kotak UPI settlement</strong>.
              </p>
              <div className="hero-cta">
                <a href="#courses" className="btn btn-primary">
                  Explore 2026 Skill Courses (₹499+)
                </a>
                <button type="button" className="btn btn-secondary" onClick={() => setCheckoutItemId("all-access-2026-bundle")}>
                  Unlock All-Access Bundle (₹2,499)
                </button>
                <button type="button" className="btn btn-ghost" onClick={() => setToolkitOpen(true)}>
                  Open Free UPI QR Toolkit
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Asymmetric Glassmorphism 2.0 Bento Grid */}
        <section id="bento" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="eyebrow">2026 Market Shift</span>
                <h2>Why This Stack Prints Value in 2026</h2>
              </div>
            </div>
            <div className="bento-grid">
              <div className="bento-card bento-wide glass-panel">
                <span className="chip">Top GitHub 2026 Trend</span>
                <h3>MCP + Agentic Workflows</h3>
                <p className="muted">
                  Businesses no longer pay for basic prompts. Model Context Protocol (MCP) + n8n + FastAPI agents connect AI directly to CRMs, WhatsApp, and payment hooks.
                </p>
              </div>
              <div className="bento-card glass-panel">
                <span className="chip">Spatial UX</span>
                <h3>React Three Fiber</h3>
                <p className="muted">WebGL 3D depth + Glassmorphism 2.0 commands 3×–5× higher client retainers.</p>
              </div>
              <div className="bento-card glass-panel">
                <span className="chip">Direct Settlement</span>
                <h3>0% Gateway Cut</h3>
                <p className="muted">Server-verified checkout API routes every rupee straight to Kotak UPI.</p>
              </div>
              <div className="bento-card bento-wide glass-panel">
                <span className="chip">Creator Economy</span>
                <h3>Retention Editing + Performance Ads</h3>
                <p className="muted">
                  Combine 3-second hook video editing with Meta Advantage+ &amp; Google PMax funnels to run profitable D2C and creator growth retainers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* High-Income Courses Grid */}
        <section id="courses" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="eyebrow">Instant Access • Direct UPI</span>
                <h2>2026 High-Income Skill Courses</h2>
                <p className="muted">Researched from top 2026 GitHub repositories &amp; YouTube creator roadmaps.</p>
              </div>
            </div>

            <div className="filter-bar">
              <div className="tabs">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`tab-btn ${courseCategory === cat ? "active" : ""}`}
                    onClick={() => setCourseCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <input
                type="search"
                className="input search-input"
                placeholder="Search MCP, n8n, Three.js, Ads, Video..."
                value={courseSearch}
                onChange={(e) => setCourseSearch(e.target.value)}
              />
            </div>

            <div className="grid-3">
              {filteredCourses.map((course) => (
                <article key={course.id} className={`card glass-panel ${course.id === "all-access-2026-bundle" ? "featured-card" : ""}`}>
                  <div>
                    <div className="card-top">
                      <span className="chip">{course.category}</span>
                      <span className="badge-green">{course.badge}</span>
                    </div>
                    <h3>{course.title}</h3>
                    <div className="meta-row">
                      <span>{course.level}</span>
                      <span>•</span>
                      <span>{course.duration}</span>
                    </div>
                    <p className="muted-sm">{course.summary}</p>
                  </div>
                  <div>
                    <div className="price-row">
                      <span className="price-main">{formatInr(course.price)}</span>
                      <span className="price-strike">{formatInr(course.originalPrice)}</span>
                    </div>
                    <div className="card-actions">
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSyllabusCourse(course)}>
                        Syllabus
                      </button>
                      <button type="button" className="btn btn-primary btn-sm" onClick={() => setCheckoutItemId(course.id)}>
                        Enroll Now
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Digital Packs */}
        <section id="packs" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="eyebrow">Ready-to-Deploy Assets</span>
                <h2>Instant Digital Packs &amp; Templates</h2>
              </div>
            </div>
            <div className="grid-3">
              {catalog.digitalPacks.map((pack) => (
                <article key={pack.id} className="card glass-panel">
                  <div>
                    <div className="card-top">
                      <span className="chip">{pack.category}</span>
                      <span className="badge-green">{pack.badge}</span>
                    </div>
                    <h3>{pack.name}</h3>
                    <p className="muted-sm">{pack.summary}</p>
                    <ul className="feature-list">
                      {pack.includes.map((inc) => (
                        <li key={inc}>
                          <span className="check-dot">✓</span>
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="price-row">
                      <span className="price-main">{formatInr(pack.price)}</span>
                      <span className="price-strike">{formatInr(pack.originalPrice)}</span>
                    </div>
                    <button type="button" className="btn btn-primary btn-full" onClick={() => setCheckoutItemId(pack.id)}>
                      Buy Instant Pack • {formatInr(pack.price)}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Niche Live Demos */}
        <section id="demos" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="eyebrow">Interactive Preview</span>
                <h2>Niche Funnel &amp; Agency Demos</h2>
              </div>
            </div>
            <div className="tabs">
              {catalog.niches.map((niche) => (
                <button
                  key={niche.id}
                  type="button"
                  className={`tab-btn ${activeNicheId === niche.id ? "active" : ""}`}
                  onClick={() => setActiveNicheId(niche.id)}
                >
                  {niche.label}
                </button>
              ))}
            </div>
            <div className="demo-shell glass-panel">
              <div className="demo-preview-box">
                <span className="chip">{activeNiche.badge}</span>
                <h3>{activeNiche.demoTitle}</h3>
                <p className="muted-sm">{activeNiche.demoSubtitle}</p>
                <div className="demo-services">
                  {activeNiche.services.map((s) => (
                    <div key={s.name} className="demo-service-row">
                      <div>
                        <strong>{s.name}</strong>
                        <small>{s.time}</small>
                      </div>
                      <span className="badge-green">{s.price}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="demo-info-box">
                <h3>Ready to Sell to Clients Today</h3>
                <p className="muted-sm">
                  Use these interactive previews in WhatsApp outreach to close 50% advance client retainers fast.
                </p>
                <ul className="feature-list">
                  {activeNiche.highlights.map((h) => (
                    <li key={h}>
                      <span className="check-dot">✓</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <button type="button" className="btn btn-primary btn-full" onClick={() => setCheckoutItemId("pkg-growth-engine")}>
                  Order Custom Funnel Setup (50% Adv)
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Service Packages & Income Planner */}
        <section id="packages" className="section">
          <div className="container">
            <div className="section-head">
              <div>
                <span className="eyebrow">Done-For-You Builds</span>
                <h2>3D Websites &amp; AI Funnel Packages</h2>
              </div>
            </div>
            <div className="grid-3">
              {catalog.packages.map((pkg) => {
                const adv = Math.round((pkg.price * pkg.advancePercent) / 100);
                return (
                  <article key={pkg.id} className={`card glass-panel ${pkg.popular ? "featured-card" : ""}`}>
                    <div>
                      <div className="card-top">
                        <span className="chip">{pkg.delivery}</span>
                        {pkg.popular && <span className="badge-green">Most Popular</span>}
                      </div>
                      <h3>{pkg.name}</h3>
                      <p className="muted-sm">Best for: {pkg.bestFor}</p>
                      <div className="price-row">
                        <span className="price-main">{formatInr(pkg.price)}</span>
                        <span className="muted-xs">({pkg.advancePercent}% adv: {formatInr(adv)})</span>
                      </div>
                      <ul className="feature-list">
                        {pkg.features.map((f) => (
                          <li key={f}>
                            <span className="check-dot">✓</span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <button type="button" className="btn btn-primary btn-full" onClick={() => setCheckoutItemId(pkg.id)}>
                      Book Slot • Pay {formatInr(adv)} Advance
                    </button>
                  </article>
                );
              })}
            </div>

            <div className="planner-box glass-panel">
              <div>
                <h3>Monthly Income Simulator</h3>
                <p className="muted-sm">Model your client retainers + passive digital course sales.</p>
                <div className="kpi-readout">
                  <span>Projected Revenue</span>
                  <strong>{formatInr(projectedRevenue)}</strong>
                </div>
              </div>
              <div className="planner-inputs">
                <label className="field">
                  <span>Client Projects</span>
                  <input className="input" type="number" min="0" value={clients} onChange={(e) => setClients(Number(e.target.value) || 0)} />
                </label>
                <label className="field">
                  <span>Avg Package (₹)</span>
                  <input className="input" type="number" min="0" step="500" value={ticket} onChange={(e) => setTicket(Number(e.target.value) || 0)} />
                </label>
                <label className="field">
                  <span>Course Sales</span>
                  <input className="input" type="number" min="0" value={enrollments} onChange={(e) => setEnrollments(Number(e.target.value) || 0)} />
                </label>
                <label className="field">
                  <span>Avg Course Price (₹)</span>
                  <input className="input" type="number" min="0" step="100" value={courseAvg} onChange={(e) => setCourseAvg(Number(e.target.value) || 0)} />
                </label>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong>{catalog.brand.name}</strong> • {catalog.brand.city}
          </div>
          <div className="muted-xs">
            Direct Kotak UPI checkout verified server-side • All cybersecurity &amp; automation training is strictly for legal, authorized use.
          </div>
        </div>
      </footer>

      <CheckoutModal itemId={checkoutItemId} onClose={() => setCheckoutItemId(null)} onToast={showToast} />

      <ToolkitModal open={toolkitOpen} onClose={() => setToolkitOpen(false)} onToast={showToast} />

      {syllabusCourse && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && setSyllabusCourse(null)}>
          <div className="modal glass-panel">
            <div className="modal-head">
              <div>
                <span className="pill-sm">{syllabusCourse.category}</span>
                <h3>{syllabusCourse.title}</h3>
              </div>
              <button type="button" className="icon-btn" onClick={() => setSyllabusCourse(null)} aria-label="Close">
                ✕
              </button>
            </div>
            <p className="muted-sm">{syllabusCourse.summary}</p>
            <ul className="feature-list" style={{ margin: "14px 0 18px" }}>
              {syllabusCourse.syllabus.map((s) => (
                <li key={s}>
                  <span className="check-dot">✓</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={() => {
                const id = syllabusCourse.id;
                setSyllabusCourse(null);
                setCheckoutItemId(id);
              }}
            >
              Enroll Now • {formatInr(syllabusCourse.price)}
            </button>
          </div>
        </div>
      )}

      {toast && <div className="toast show">{toast}</div>}
    </div>
  );
}
