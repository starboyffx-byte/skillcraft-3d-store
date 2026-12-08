import { useEffect, useState } from "react";
import { IconCheck, IconClose } from "./Icons";

export default function LivePreviewModal({ niche, whatsappBaseUrl, onClose, onBookTemplate }) {
  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0);

  useEffect(() => {
    setSelectedServiceIndex(0);
  }, [niche?.id]);

  useEffect(() => {
    if (!niche) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [niche, onClose]);

  if (!niche) return null;

  const activeService = niche.services[selectedServiceIndex] || niche.services[0];
  const sampleInquiryHref = `${whatsappBaseUrl}?text=${encodeURIComponent(
    `Hi, I tested the interactive "${niche.demoTitle}" live prototype and want to book "${activeService.name}" (${activeService.price}).`
  )}`;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="modal modal-wide glass-panel">
        <div className="modal-head">
          <div>
            <span className="pill-sm">{niche.badge}</span>
            <h2 id="preview-modal-title">{niche.demoTitle}</h2>
            <p className="muted-sm">{niche.demoSubtitle}</p>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close live preview">
            <IconClose size={16} />
          </button>
        </div>

        <div className="prototype-device">
          <div className="prototype-bar" style={{ borderColor: niche.accent }}>
            <span className="mono muted-xs">https://{niche.id}.skillcraft.live</span>
            <span className="badge-green">Mobile Conversion Mode</span>
          </div>

          <div className="prototype-body">
            <div>
              <h3>Select a sample customer offer to test the flow</h3>
              <div className="demo-services">
                {niche.services.map((srv, idx) => (
                  <button
                    key={srv.name}
                    type="button"
                    className={`demo-service-btn ${selectedServiceIndex === idx ? "active" : ""}`}
                    onClick={() => setSelectedServiceIndex(idx)}
                  >
                    <span>
                      <strong>{srv.name}</strong>
                      <small>{srv.time}</small>
                    </span>
                    <strong className="mono tabular-nums">{srv.price}</strong>
                  </button>
                ))}
              </div>
            </div>

            <div className="prototype-summary">
              <span className="muted-xs">Included Conversion Mechanics</span>
              <ul className="feature-list">
                {niche.highlights.map((item) => (
                  <li key={item}>
                    <span className="check-icon"><IconCheck /></span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="prototype-cta-stack">
                <a className="btn btn-primary btn-full" href={sampleInquiryHref} target="_blank" rel="noreferrer">
                  {niche.ctaLabel} ({activeService.price})
                </a>
                <button
                  type="button"
                  className="btn btn-secondary btn-full"
                  onClick={() => {
                    onClose();
                    onBookTemplate("pkg-same-day");
                  }}
                >
                  Deploy This Template for My Brand (₹999 Adv)
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
