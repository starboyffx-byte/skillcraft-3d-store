import { useEffect, useMemo, useState } from "react";
import { generateQrSvg } from "../utils/qr";
import { IconClose } from "./Icons";

export default function ToolkitModal({ open, onClose, onToast }) {
  const [biz, setBiz] = useState("SkillCraft Studio");
  const [vpa, setVpa] = useState("8789221890@kotakbank");
  const [client, setClient] = useState("Sample Client");
  const [service, setService] = useState("2026 WebGPU 3D Website + AI Bot");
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
      tn: `${service.slice(0, 30)} Adv`
    });
    const uri = `upi://pay?${params.toString()}`;
    const msg = `Hi ${client}, quote from ${biz}:\nService: ${service}\nTotal: ₹${safeTotal}\nAdvance (${advancePct}%): ₹${now}\nBalance after preview: ₹${rem}\nPay via UPI: ${vpa}`;
    const cleanWa = waNumber.replace(/\D/g, "") || "918789221890";
    return {
      nowAmount: now,
      remAmount: rem,
      upiUri: uri,
      qrSvg: generateQrSvg(uri, 168),
      waHref: `https://wa.me/${cleanWa}?text=${encodeURIComponent(msg)}`
    };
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
    a.download = `upi-qr-${nowAmount}.svg`;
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
      <div className="modal modal-wide editorial-panel">
        <div className="modal-head">
          <div>
            <span className="plate-tag">Free Utility</span>
            <h2 id="toolkit-modal-title">UPI QR &amp; 50% Quote Generator</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close toolkit dialog">
            <IconClose size={16} />
          </button>
        </div>

        <div className="toolkit-grid">
          <div className="field-stack">
            <label className="field" htmlFor="tk-brand">
              <span>Your Brand</span>
              <input id="tk-brand" className="input" value={biz} onChange={(e) => setBiz(e.target.value)} />
            </label>
            <label className="field" htmlFor="tk-vpa">
              <span>Receiving UPI VPA</span>
              <input id="tk-vpa" className="input mono" spellCheck={false} value={vpa} onChange={(e) => setVpa(e.target.value)} />
            </label>
            <label className="field" htmlFor="tk-client">
              <span>Client Name</span>
              <input id="tk-client" className="input" value={client} onChange={(e) => setClient(e.target.value)} />
            </label>
            <label className="field" htmlFor="tk-offer">
              <span>Service / Offer</span>
              <input id="tk-offer" className="input" value={service} onChange={(e) => setService(e.target.value)} />
            </label>
            <div className="split-2">
              <label className="field" htmlFor="tk-total">
                <span>Total (₹)</span>
                <input id="tk-total" className="input tabular-nums" type="number" min="1" value={total} onChange={(e) => setTotal(e.target.value)} />
              </label>
              <label className="field" htmlFor="tk-adv">
                <span>Advance %</span>
                <select id="tk-adv" className="input tabular-nums" value={advancePct} onChange={(e) => setAdvancePct(Number(e.target.value))}>
                  <option value={50}>50%</option>
                  <option value={100}>100%</option>
                  <option value={25}>25%</option>
                </select>
              </label>
            </div>
            <label className="field" htmlFor="tk-wa">
              <span>WhatsApp (91 + 10 digits)</span>
              <input id="tk-wa" className="input mono" value={waNumber} onChange={(e) => setWaNumber(e.target.value)} />
            </label>
          </div>

          <div className="quote-preview">
            <div className="invoice-card">
              <div className="invoice-top">
                <div>
                  <strong>{biz}</strong>
                  <div className="muted-dark">For: {client}</div>
                </div>
                <span className="tag-green">Advance QR</span>
              </div>
              <div className="invoice-line">
                <span>{service}</span>
                <strong className="tabular-nums">₹{Number(total || 0).toLocaleString("en-IN")}</strong>
              </div>
              <div className="invoice-line">
                <span>Pay Now ({advancePct}%)</span>
                <strong className="tabular-nums">₹{nowAmount.toLocaleString("en-IN")}</strong>
              </div>
              <div className="invoice-line">
                <span>Balance After Approval</span>
                <strong className="tabular-nums">₹{remAmount.toLocaleString("en-IN")}</strong>
              </div>
              <div className="invoice-qr" dangerouslySetInnerHTML={{ __html: qrSvg }} />
              <div className="muted-dark mono">{vpa}</div>
            </div>
            <div className="modal-actions syllabus-cta">
              <button type="button" className="btn btn-secondary" onClick={downloadSvg}>
                Download QR SVG
              </button>
              <a className="btn btn-primary" href={waHref} target="_blank" rel="noreferrer">
                Send Quote on WhatsApp
              </a>
              <a className="btn btn-ghost" href={upiUri}>
                Test UPI Deep Link
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
