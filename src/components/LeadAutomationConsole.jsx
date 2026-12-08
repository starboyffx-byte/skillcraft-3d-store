import { useState } from "react";
import { IconArrowRight, IconCheck } from "./Icons";

const GOAL_OPTIONS = [
  { value: "whatsapp-ai-bot", label: "24/7 WhatsApp AI Lead Bot + Funnel" },
  { value: "spatial-3d-site", label: "Interactive 3D Website + Server Checkout" },
  { value: "high-income-skills", label: "2026 High-Income Skills Mentorship" },
  { value: "full-automation-retainer", label: "Complete Revenue & Lead Automation Stack" }
];

const BUDGET_OPTIONS = [
  "₹1,999 – ₹3,999 (Starter / Same-Day)",
  "₹3,999 – ₹5,999 (Growth & 3D Engine)",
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
        body: JSON.stringify({
          name,
          business,
          whatsapp,
          goal: selectedGoal,
          budget,
          notes
        })
      });
      const data = await resp.json();
      if (!resp.ok) {
        setFieldError(data.error || "Please verify your details and retry.");
        return;
      }
      setResult(data);
      onToast(`Lead ${data.leadId} captured`);
    } catch {
      setFieldError("Network error submitting inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="automate" className="section">
      <div className="container">
        <div className="automation-console glass-panel">
          <div className="console-copy">
            <span className="pill">Automated Intake Engine</span>
            <h2>Automate your funnel or book a build in 30 seconds</h2>
            <p className="muted">
              Submit your business goal below. Our server validates your stack requirements, selects the optimal 2026 automation playbook, and generates an instant WhatsApp kickoff brief.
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
                    Open Pre-Filled Brief on WhatsApp
                    <IconArrowRight size={15} />
                  </a>
                  <button type="button" className="btn btn-ghost" onClick={() => setResult(null)}>
                    Send Another Brief
                  </button>
                </div>
              </div>
            ) : (
              <ul className="feature-list">
                <li><span className="check-icon"><IconCheck /></span><span>Instant server-side scope routing &amp; zero manual back-and-forth</span></li>
                <li><span className="check-icon"><IconCheck /></span><span>Optional CRM/Webhook forwarding when `LEAD_WEBHOOK_URL` is configured</span></li>
                <li><span className="check-icon"><IconCheck /></span><span>50% advance UPI settlement directly to verified Kotak VPA</span></li>
              </ul>
            )}
          </div>

          <form className="console-form" onSubmit={handleSubmit} noValidate>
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
                  placeholder="e.g. AI Agency / Fitness Studio…"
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
                placeholder="e.g. Instagram link or target monthly leads…"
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
