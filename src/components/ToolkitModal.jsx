import { useEffect, useMemo, useState } from "react";
import { generateQrSvg } from "../utils/qr.js";
import { IconClose } from "./Icons.jsx";

export default function ToolkitModal({ open, onClose, onToast }) {
  const [biz, setBiz] = useState("SkillCraft Studio");
  const [vpa, setVpa] = useState("8789221890@kotakbank");
  const [client, setClient] = useState("Sample Client");
  const [service, setService] = useState("2026 Spatial 3D Website + AI Bot");
  const [total, setTotal] = useState(3999);
  const [advancePct, setAdvancePct] = useState(50);
  const [waNumber, setWaNumber] = useState("918789221890");

  const { nowAmount, remAmount, upiUri, qrSvg, waHref } = useMemo(() => {
    const safeTotal = Math.max(1, Number(total) || 0);
    const now = Math.round((safeTotal * advancePct) / 100);
    const rem = Math.max(0, safeTotal - now);
    const params = new URLSearchParams({
      pa: vpa.trim() || "8789221890@kotakbank",
      pn: biz.trim() || "Vicky Kumar Das",
      am: now.toFixed(2),
      cu: "INR",
      tn: service.slice(0, 50)
    });
    const uri = `upi://pay?${params.toString()}`;
    const svg = generateQrSvg(uri, 168);
    const cleanWa = waNumber.replace(/\D/g, "");
    const msg = `Hi ${client}! Quote from ${biz}:\nService: ${service}\nTotal: ₹${safeTotal}\n${advancePct}% Advance: ₹${now}\nUPI ID: ${vpa}`;
    const href = `${cleanWa ? `https://wa.me/${cleanWa}` : "https://wa.me/"}?text=${encodeURIComponent(msg)}`;
    return { nowAmount: now, remAmount: rem, upiUri: uri, qrSvg: svg, waHref: href };
  }, [biz, vpa, client, service, total, advancePct, waNumber]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const downloadSvg = () => {
    const blob = new Blob([qrSvg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "upi-quote-qr.svg";
    a.click();
    URL.revokeObjectURL(url);
    onToast("QR SVG downloaded");
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="toolkit-modal-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal modal-wide glass-panel">
        <div className="modal-head">
          <div>
            <span className="pill-sm">Free Micro-SaaS Utility</span>
            <h2 id="toolkit-modal-title">UPI QR &amp; 50% Quote Generator</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close toolkit dialog">
            <IconClose size={16} />
          </button>
        </div>

        <div className="toolkit-grid">
          <div className="field-stack">
            <label className="field">
              <span>Your Brand</span>
              <input className="input" value={biz} onChange={(e) => setBiz(e.target.value)} />
            </label>
            <label className="field">
              <span>Receiving UPI VPA</span>
              <input className="input mono" value={vpa} onChange={(e) => setVpa(e.target.value)} />
            </label>
            <label className="field">
              <span>Client Name</span>
              <input className="input" value={client} onChange={(e) => setClient(e.target.value)} />
            </label>
            <label className="field">
              <span>Service / Offer</span>
              <input className="input" value={service} onChange={(e) => setService(e.target.value)} />
            </label>
            <div className="split-2">
              <label className="field">
                <span>Total (₹)</span>
                <input className="input" type="number" min="1" value={total} onChange={(e) => setTotal(e.target.value)} />
              </label>
              <label className="field">
                <span>Advance %</span>
                <select className="input" value={advancePct} onChange={(e) => setAdvancePct(Number(e.target.value))}>
                  <option value={50}>50%</option>
                  <option value={100}>100%</option>
                  <option value={25}>25%</option>
                </select>
              </label>
            </div>
            <label className="field">
              <span>WhatsApp (91 + 10 digits)</span>
              <input className="input mono" value={waNumber} onChange={(e) => setWaNumber(e.target.value)} />
            </label>
          </div>

          <div className="quote-preview">
            <div className="invoice-card">
              <div className="invoice-top">
                <div>
                  <strong>{biz}</strong>
                  <div className="muted-dark">For: {client}</div>
                </div>
                <span className="tag-green">UPI QUOTE</span>
              </div>
              <div className="invoice-line">
                <span>Service</span>
                <strong>{service}</strong>
              </div>
              <div className="invoice-line">
                <span>Pay Now ({advancePct}%)</span>
                <strong style={{ color: "#059669" }}>₹{nowAmount.toLocaleString("en-IN")}</strong>
              </div>
              <div className="invoice-line">
                <span>Balance</span>
                <strong>₹{remAmount.toLocaleString("en-IN")}</strong>
              </div>
              <div className="invoice-qr" dangerouslySetInnerHTML={{ __html: qrSvg }} />
              <div className="mono" style={{ fontSize: "0.78rem", color: "#0f172a" }}>{vpa}</div>
            </div>

            <div className="modal-actions" style={{ marginTop: "12px" }}>
              <button type="button" className="btn btn-primary btn-full" onClick={downloadSvg}>
                Download QR SVG
              </button>
              <a className="btn btn-secondary btn-full" href={waHref} target="_blank" rel="noopener noreferrer">
                Send Quote on WhatsApp
              </a>
              <a className="btn btn-ghost btn-full" href={upiUri}>
                Test UPI Link
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
