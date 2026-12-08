import crypto from "node:crypto";
import { findCatalogItem } from "../shared/catalog.js";
import { getServerPaymentConfig } from "./_config.js";

function buildUpiUri({ payeeVpa, payeeName, amountInr, orderId, note }) {
  const params = new URLSearchParams({
    pa: payeeVpa,
    pn: payeeName,
    am: Number(amountInr).toFixed(2),
    cu: "INR",
    tr: orderId,
    tn: `${orderId} ${note}`.slice(0, 60)
  });
  return `upi://pay?${params.toString()}`;
}

async function tryCreateYoupiSession(cfg, item, orderId, customerName) {
  if (!cfg.youpiApiUrl || !cfg.youpiMerchantKey) {
    return null;
  }
  try {
    const resp = await fetch(`${cfg.youpiApiUrl}/api/v1/payments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Merchant-Id": cfg.youpiMerchantId,
        "X-Merchant-Key": cfg.youpiMerchantKey,
        "Idempotency-Key": orderId
      },
      body: JSON.stringify({
        orderId,
        amount: Number(item.amountInr).toFixed(2),
        currency: "INR",
        method: "MANUAL_UPI",
        metadata: {
          itemId: item.id,
          itemTitle: item.title,
          customerName: customerName || "Guest"
        }
      })
    });
    if (!resp.ok) return null;
    const data = await resp.json();
    return {
      paymentId: data.paymentId || data.id || null,
      checkoutUrl: data.checkoutUrl || null
    };
  } catch {
    return null;
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      res.status(400).json({ error: "Invalid JSON body" });
      return;
    }
  }
  const itemId = String(body?.itemId || "").trim();
  const customerName = String(body?.customerName || "").trim().slice(0, 80);
  const item = findCatalogItem(itemId);

  if (!item) {
    res.status(404).json({ error: "Unknown catalog item" });
    return;
  }

  const cfg = getServerPaymentConfig();
  const orderId = `SC-${Date.now().toString(36).toUpperCase()}-${crypto.randomBytes(2).toString("hex").toUpperCase()}`;
  const upiUri = buildUpiUri({
    payeeVpa: cfg.payeeVpa,
    payeeName: cfg.payeeName,
    amountInr: item.amountInr,
    orderId,
    note: item.title
  });

  const gatewaySession = await tryCreateYoupiSession(cfg, item, orderId, customerName);

  const waBase = cfg.whatsappNumber ? `https://wa.me/${cfg.whatsappNumber}` : "https://wa.me/";
  const waText = [
    `Hi ${cfg.payeeName}! Payment confirmation:`,
    `Order ID: ${orderId}`,
    `Item: ${item.title}`,
    `Amount: ₹${Number(item.amountInr).toLocaleString("en-IN")}`,
    `Paid To: ${cfg.payeeVpa}`,
    customerName ? `Name: ${customerName}` : null,
    `UTR / Ref:`
  ]
    .filter(Boolean)
    .join("\n");

  res.status(200).json({
    orderId,
    itemId: item.id,
    itemTitle: item.title,
    amountInr: item.amountInr,
    note: item.note,
    payeeVpa: cfg.payeeVpa,
    payeeName: cfg.payeeName,
    upiUri,
    whatsappConfirmBaseUrl: `${waBase}?text=${encodeURIComponent(waText)}`,
    gatewayCheckoutUrl: gatewaySession?.checkoutUrl || null,
    gatewayPaymentId: gatewaySession?.paymentId || null
  });
}
