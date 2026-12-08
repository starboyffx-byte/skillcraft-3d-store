import { useState } from "react";
import { IconArrowRight, IconCheck } from "./Icons";

const GOAL_OPTIONS = [
  { value: "whatsapp-ai-bot", label: "24/7 WhatsApp AI Lead Bot + Funnel" },
  { value: "spatial-3d-site", label: "WebGPU 3D Storytelling Site + API" },
  { value: "high-income-skills", label: "2026 High-Income Skills Mentorship" },
  { value: "full-automation-retainer", label: "Complete Revenue & Lead Automation Stack" }
];

const BUDGET_OPTIONS = [
  "₹1,999 – ₹3,999 (Same-Day Launch)",
  "₹3,999 – ₹5,999 (Growth & WebGPU Engine)",
  "₹6,000+ (Custom Full-Stack Retainer)"
];

export default function LeadAutomationConsole({ selectedGoal, onGoalChange, onSelectItem, onToast }) {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [fieldError, setFieldError] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFieldError("");
    setSubmitting(true);

    try {
      const resp = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, business, whatsapp, goal: selectedGoal, budget, notes })
      });
      const data = await resp.json();
      if (!resp.ok) {
        setFieldError(data.error || "Please verify your details and retry.");
        return;
      }
      setResult(data);
      onToast(`Brief ${data.leadId} ready`);
    } catch {
      setFieldError("Network error submitting inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="commission" className="chapter chapter-dark">
      <div className="container">
        <div className="chapter-meta-bar">
          <span className="mono chapter-code">FINALE · AUTOMATED INTAKE</span>
          <span className="mono chapter-line" />
        </div>

        <div className="commission-grid">
          <div className="console-copy">
            <h2 className="chapter-title">
              Commission your 2026 <em className="serif-italic">autonomous funnel</em>
            </h2>
            <p className="lead-copy">
              Share your target below. Our server pairs your niche with the matching workflow blueprint, allocates a tracked Lead ID, and builds a 1-tap WhatsApp kickoff sheet.
            </p>

            {result ? (
              <div className="lead-result-card" aria-live="polite">
                <div className="receipt-badge">
                  <IconCheck size={16} />
                  <span>Brief Ready · {result.leadId}</span>
                </div>
                <h3>{result.goalLabel}</h3>
                <p className="muted-sm">{result.playbook}</p>
                {result.recommendedItem && (
                  <div className="recommended-box">
                    <div>
                      <span className="muted-xs">Recommended Stack</span>
                      <strong>{result.recommendedItem.title}</strong>
                    </div>
                    <button
                      type="button"
                      className="btn btn-sm btn-secondary"
                      onClick={() => onSelectItem(result.recommendedItem.id)}
                    >
                      Pay ₹{Number(result.recommendedItem.amountInr).toLocaleString("en-IN")} Now
                    </button>
                  </div>
                )}
                <div className="console-result-actions">
                  <a className="btn btn-primary" href={result.whatsappUrl} target="_blank" rel="noreferrer">
                    Open Brief on WhatsApp
                    <IconArrowRight size={15} />
                  </a>
                  <button type="button" className="btn btn-ghost" onClick={() => setResult(null)}>
                    New Brief
                  </button>
                </div>
              </div>
            ) : (
              <div className="editorial-plate">
                <img
                  src="/images/chapter-settlement.jpg"
                  alt="Emerald crystal monolith and brushed titanium card resting on dark stone"
                  width="1280"
                  height="720"
                  loading="lazy"
                  className="plate-image"
                />
                <div className="plate-caption">
                  <span className="mono">SETTLEMENT PLATE 04</span>
                  <span>Direct Kotak VPA Settlement · 0% Third-Party Fee</span>
                </div>
              </div>
            )}
          </div>

          <form className="editorial-panel console-form" onSubmit={handleSubmit} noValidate>
            <div className="split-2">
              <label className="field" htmlFor="lead-name">
                <span>Your Name</span>
                <input
                  id="lead-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  className="input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rohan Sharma…"
                  required
                />
              </label>

              <label className="field" htmlFor="lead-whatsapp">
                <span>WhatsApp Number</span>
                <input
                  id="lead-whatsapp"
                  name="whatsapp"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  className="input mono"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="e.g. 9876543210…"
                  required
                />
              </label>
            </div>

            <div className="split-2">
              <label className="field" htmlFor="lead-business">
                <span>Business / Niche</span>
                <input
                  id="lead-business"
                  name="business"
                  type="text"
                  autoComplete="organization"
                  className="input"
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                  placeholder="e.g. AI Agency / Studio…"
                />
              </label>

              <label className="field" htmlFor="lead-budget">
                <span>Investment Tier</span>
                <select
                  id="lead-budget"
                  name="budget"
                  className="input"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </label>
            </div>

            <label className="field" htmlFor="lead-goal">
              <span>Primary Growth Goal</span>
              <select
                id="lead-goal"
                name="goal"
                className="input"
                value={selectedGoal}
                onChange={(e) => onGoalChange(e.target.value)}
              >
                {GOAL_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </label>

            <label className="field" htmlFor="lead-notes">
              <span>Current Bottleneck or URL (Optional)</span>
              <input
                id="lead-notes"
                name="notes"
                type="text"
                autoComplete="off"
                className="input"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Instagram link or target leads…"
              />
            </label>

            {fieldError && (
              <p className="error-text form-error" role="alert" aria-live="polite">
                {fieldError}
              </p>
            )}

            <button type="submit" className="btn btn-primary btn-full" disabled={submitting}>
              {submitting ? "Generating Automated Brief…" : "Generate Automated Growth Brief"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
