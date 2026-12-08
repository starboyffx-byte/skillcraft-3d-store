import { useEffect, useState } from "react";
import { generateQrSvg } from "../utils/qr";
import { IconCheck, IconClose } from "./Icons";

export default function CheckoutModal({ itemId, onClose, onToast }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);
  const [buyerName, setBuyerName] = useState("");
  const [utr, setUtr] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState("");
  const [receipt, setReceipt] = useState(null);

  useEffect(() => {
    if (!itemId) return undefined;
    let cancelled = false;
    setLoading(true);
    setError("");
    setOrder(null);
    setReceipt(null);
    setUtr("");
    setVerifyError("");

    fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ itemId })
    })
      .then(async (r) => {
        const data = await r.json();
        if (!r.ok) throw new Error(data.error || "Unable to create order");
        if (!cancelled) setOrder(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message || "Network error creating order");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [itemId]);

  useEffect(() => {
    if (!itemId) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [itemId, onClose]);

  if (!itemId) return null;

  const qrSvg = order ? generateQrSvg(order.upiUri, 196) : "";

  const copyVpa = async () => {
    if (!order?.payeeVpa) return;
    try {
      await navigator.clipboard.writeText(order.payeeVpa);
      onToast(`Copied UPI ID: ${order.payeeVpa}`);
    } catch {
      onToast(order.payeeVpa);
    }
  };

  const handleVerifyUtr = async (event) => {
    event.preventDefault();
    if (!order) return;
    setVerifyError("");
    setVerifying(true);
    try {
      const resp = await fetch("/api/verify-utr", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          orderId: order.orderId,
          itemId: order.itemId,
          utr,
          buyerName,
          gatewayPaymentId: order.gatewayPaymentId || ""
        })
      });
      const data = await resp.json();
      if (!resp.ok) {
        setVerifyError(data.error || "UTR verification failed.");
        return;
      }
      setReceipt(data);
      onToast(`Receipt ${data.receiptId} verified`);
    } catch {
      setVerifyError("Network error while verifying UTR. Please retry.");
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      onClick={onClose}
    >
      <div className="modal editorial-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <span className="plate-tag">Direct Settlement · 0% Gateway Cut</span>
            <h2 id="checkout-modal-title">Kotak UPI Instant Checkout</h2>
          </div>
          <button className="icon-btn" type="button" onClick={onClose} aria-label="Close checkout dialog">
            <IconClose size={16} />
          </button>
        </div>

        <div aria-live="polite">
          {loading && <p className="muted">Creating server-signed UPI order…</p>}
          {error && <p className="error-text">{error}</p>}
        </div>

        {order && !receipt && (
          <>
            <div className="checkout-summary">
              <div className="checkout-title">{order.itemTitle}</div>
              <div className="muted-xs mono">Order {order.orderId}</div>
              <div className="checkout-amount tabular-nums">
                ₹{Number(order.amountInr).toLocaleString("en-IN")}
              </div>
              <p className="muted-xs">{order.note}</p>
            </div>

            <div className="qr-stage">
              <div className="qr-box" dangerouslySetInnerHTML={{ __html: qrSvg }} />
              <div className="vpa-bar">
                <span className="mono">{order.payeeVpa}</span>
                <button type="button" className="btn btn-xs btn-ghost" onClick={copyVpa}>
                  Copy VPA
                </button>
              </div>
              <div className="muted-xs">Payee: {order.payeeName} (Direct Bank Account Settlement)</div>
            </div>

            <div className="modal-actions">
              {order.gatewayCheckoutUrl && (
                <a className="btn btn-secondary" href={order.gatewayCheckoutUrl} target="_blank" rel="noreferrer">
                  Open Gateway Checkout Page
                </a>
              )}
              <a className="btn btn-primary" href={order.upiUri}>
                Pay ₹{Number(order.amountInr).toLocaleString("en-IN")} in UPI App
              </a>
            </div>

            <form className="utr-verify-form" onSubmit={handleVerifyUtr}>
              <div className="split-2">
                <label className="field" htmlFor="checkout-buyer-name">
                  <span>Your Name</span>
                  <input
                    id="checkout-buyer-name"
                    name="buyerName"
                    type="text"
                    autoComplete="name"
                    className="input"
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    placeholder="e.g. Aarav Verma…"
                  />
                </label>
                <label className="field" htmlFor="checkout-utr-input">
                  <span>12-Digit UPI UTR / Ref</span>
                  <input
                    id="checkout-utr-input"
                    name="utr"
                    type="text"
                    inputMode="text"
                    autoComplete="off"
                    spellCheck={false}
                    className="input mono"
                    value={utr}
                    onChange={(e) => setUtr(e.target.value)}
                    placeholder="e.g. 432198765432…"
                  />
                </label>
              </div>
              {verifyError && (
                <p className="error-text form-error" role="alert">
                  {verifyError}
                </p>
              )}
              <button type="submit" className="btn btn-secondary btn-full" disabled={verifying}>
                {verifying ? "Generating Verified Receipt…" : "Verify UTR & Unlock Instant Access"}
              </button>
            </form>
          </>
        )}

        {receipt && (
          <div className="receipt-panel" aria-live="polite">
            <div className="receipt-badge">
              <IconCheck size={16} />
              <span>UTR Recorded · Ready for Instant Unlock</span>
            </div>
            <div className="receipt-rows">
              <div><span className="muted-xs">Receipt ID</span><strong className="mono">{receipt.receiptId}</strong></div>
              <div><span className="muted-xs">Order ID</span><strong className="mono">{receipt.orderId}</strong></div>
              <div><span className="muted-xs">UTR / Reference</span><strong className="mono">{receipt.utr}</strong></div>
              <div><span className="muted-xs">Amount</span><strong className="tabular-nums">₹{Number(receipt.amountInr).toLocaleString("en-IN")}</strong></div>
              <div><span className="muted-xs">Payee</span><strong>{receipt.payeeName}</strong></div>
            </div>
            <div className="modal-actions">
              <a className="btn btn-primary btn-full" href={receipt.whatsappUnlockUrl} target="_blank" rel="noreferrer">
                Claim Instant Access on WhatsApp
              </a>
              <button type="button" className="btn btn-ghost btn-full" onClick={() => setReceipt(null)}>
                Edit UTR Reference
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
