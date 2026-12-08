import React, { useEffect, useState } from "react";
import { generateQrSvg } from "../utils/qr.js";

export default function CheckoutModal({ itemId, onClose, onToast }) {
  const [customerName, setCustomerName] = useState("");
  const [utr, setUtr] = useState("");
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    async function createSession() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ itemId })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Checkout initialization failed");
        if (!cancelled) setSession(data);
      } catch (err) {
        if (!cancelled) setError(err.message || "Unable to connect to checkout API");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    if (itemId) createSession();
    return () => {
      cancelled = true;
    };
  }, [itemId]);

  if (!itemId) return null;

  const qrSvg = session?.upiUri ? generateQrSvg(session.upiUri, 196) : "";
  const waConfirmHref = session
    ? `${session.whatsappConfirmBaseUrl}${encodeURIComponent(
        `${utr.trim() ? ` ${utr.trim()}` : " (Screenshot attached)"}${customerName.trim() ? `\nBuyer: ${customerName.trim()}` : ""}`
      )}`
    : "#";

  const copyVpa = () => {
    if (!session?.payeeVpa) return;
    navigator.clipboard?.writeText(session.payeeVpa);
    onToast("Kotak UPI ID copied");
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal glass-panel">
        <div className="modal-head">
          <div>
            <span className="pill-sm">Direct Bank Settlement • 0% Fee</span>
            <h3>Instant Kotak UPI Checkout</h3>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        {loading && <p className="muted">Creating server-verified Kotak UPI session...</p>}
        {error && <p className="error-text">{error}</p>}

        {!loading && session && (
          <>
            <div className="checkout-summary">
              <div className="checkout-title">{session.itemTitle}</div>
              <div className="muted-sm">{session.note}</div>
              <div className="checkout-amount">₹{Number(session.amountInr).toLocaleString("en-IN")}</div>
              <div className="muted-xs">Order Ref: {session.orderId}</div>
            </div>

            <div className="qr-stage">
              <div className="qr-box" dangerouslySetInnerHTML={{ __html: qrSvg }} />
              <div className="vpa-bar">
                <span className="mono">{session.payeeVpa}</span>
                <button type="button" className="btn btn-ghost btn-xs" onClick={copyVpa}>
                  Copy UPI
                </button>
              </div>
              <div className="muted-xs">Pay directly to {session.payeeName} (Kotak Mahindra Bank)</div>
            </div>

            <div className="field-stack">
              <label className="field">
                <span>Your Name (for course/pack delivery)</span>
                <input
                  className="input"
                  placeholder="e.g. Aman Kumar"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                />
              </label>
              <label className="field">
                <span>12-Digit UPI UTR / Ref (after paying)</span>
                <input
                  className="input mono"
                  placeholder="e.g. 412345678901"
                  maxLength={24}
                  value={utr}
                  onChange={(e) => setUtr(e.target.value)}
                />
              </label>
            </div>

            <div className="modal-actions">
              {session.gatewayCheckoutUrl && (
                <a className="btn btn-secondary btn-full" href={session.gatewayCheckoutUrl} target="_blank" rel="noopener noreferrer">
                  Open Verified Gateway Portal
                </a>
              )}
              <a className="btn btn-primary btn-full" href={session.upiUri}>
                Open UPI App &amp; Pay ₹{Number(session.amountInr).toLocaleString("en-IN")}
              </a>
              <a className="btn btn-secondary btn-full" href={waConfirmHref} target="_blank" rel="noopener noreferrer">
                Confirm Order &amp; Unlock on WhatsApp
              </a>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
