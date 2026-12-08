import { findCatalogItem } from "../shared/catalog.js";
import { getServerPaymentConfig } from "./_config.js";

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.status(204).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid JSON payload." });
    }
  }

  const orderId = String(body?.orderId || "").trim().slice(0, 64);
  const itemId = String(body?.itemId || "").trim();
  const rawUtr = String(body?.utr || "").replace(/\s+/g, "").toUpperCase();
  const buyerName = String(body?.buyerName || "").trim().slice(0, 80);

  if (!orderId) {
    return res.status(400).json({ error: "Missing orderId for verification." });
  }
  if (!/^[A-Z0-9]{10,22}$/.test(rawUtr)) {
    return res.status(400).json({
      error: "Enter a valid 12-digit UPI UTR / Reference ID (alphanumeric, 10–22 chars)."
    });
  }

  const item = findCatalogItem(itemId);
  if (!item) {
    return res.status(404).json({ error: "Catalog item not found." });
  }

  const cfg = getServerPaymentConfig();
  let gatewayStatus = "recorded_direct_upi";
  const gatewayPaymentId = String(body?.gatewayPaymentId || "").trim();

  if (cfg.youpiApiUrl && gatewayPaymentId) {
    try {
      const headers = { "Content-Type": "application/json" };
      if (cfg.youpiMerchantKey) {
        headers["x-api-key"] = cfg.youpiMerchantKey;
      }
      const statusResp = await fetch(
        `${cfg.youpiApiUrl}/api/payment/${encodeURIComponent(gatewayPaymentId)}`,
        { headers }
      );
      if (statusResp.ok) {
        const data = await statusResp.json();
        gatewayStatus = data?.status || gatewayStatus;
      }
    } catch {
      gatewayStatus = "recorded_direct_upi";
    }
  }

  const receiptId = `RC-${Date.now().toString(36).toUpperCase()}`;
  const confirmMessage = [
    `Payment Verification — ${cfg.brandName}`,
    `Receipt: ${receiptId}`,
    `Order: ${orderId}`,
    `Item: ${item.title} (₹${item.amountInr})`,
    `UTR / Ref: ${rawUtr}`,
    buyerName ? `Buyer: ${buyerName}` : null,
    `Paid To: ${cfg.payeeName} (${cfg.payeeVpa})`,
    `Please unlock instant access.`
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUnlockUrl = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(
    confirmMessage
  )}`;

  return res.status(200).json({
    ok: true,
    receiptId,
    orderId,
    itemId: item.id,
    itemTitle: item.title,
    amountInr: item.amountInr,
    utr: rawUtr,
    payeeName: cfg.payeeName,
    payeeVpa: cfg.payeeVpa,
    gatewayStatus,
    whatsappUnlockUrl,
    verifiedAt: new Date().toISOString()
  });
}
