import { findCatalogItem } from "../shared/catalog.js";
import { getServerPaymentConfig } from "./_config.js";

const GOAL_RECOMMENDATIONS = {
  "whatsapp-ai-bot": {
    label: "24/7 WhatsApp AI Lead & Qualification Bot",
    recommendedId: "pkg-growth-engine",
    playbook: "Capture peak intent in under 15 seconds, qualify budget automatically, and route warm buyers to instant UPI checkout."
  },
  "spatial-3d-site": {
    label: "Interactive 3D Spatial Storefront + Server API",
    recommendedId: "pkg-spatial-3d",
    playbook: "Replace generic templates with React + Three.js interactive demos, bento conversion hierarchy, and server-side checkout."
  },
  "high-income-skills": {
    label: "2026 High-Income Skills Cohort & Vault",
    recommendedId: "mcp-ai-agents-2026",
    playbook: "Master AI Agents, n8n workflow automation, and performance creative stacks to bill monthly retainers."
  },
  "full-automation-retainer": {
    label: "End-to-End Revenue & Funnel Automation",
    recommendedId: "pkg-spatial-3d",
    playbook: "Connect lead scraping, interactive product demos, automated quoting, and 0%-fee UPI collection in one stack."
  }
};

function normalizeWhatsapp(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (digits.length === 10) return `91${digits}`;
  if (digits.length >= 11 && digits.length <= 15) return digits;
  return "";
}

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

  const name = String(body?.name || "").trim().slice(0, 80);
  const business = String(body?.business || "").trim().slice(0, 120);
  const goalKey = String(body?.goal || "whatsapp-ai-bot").trim();
  const budget = String(body?.budget || "₹3,999 – ₹5,999").trim().slice(0, 40);
  const clientWhatsapp = normalizeWhatsapp(body?.whatsapp);
  const notes = String(body?.notes || "").trim().slice(0, 300);

  if (name.length < 2) {
    return res.status(400).json({ error: "Please enter your name (at least 2 characters)." });
  }
  if (!clientWhatsapp) {
    return res.status(400).json({ error: "Please enter a valid 10-digit WhatsApp number." });
  }

  const cfg = getServerPaymentConfig();
  const rec = GOAL_RECOMMENDATIONS[goalKey] || GOAL_RECOMMENDATIONS["whatsapp-ai-bot"];
  const recommendedItem = findCatalogItem(rec.recommendedId);
  const leadId = `LD-${Date.now().toString(36).toUpperCase()}`;

  const summaryLines = [
    `Hi ${cfg.payeeName}, automated inquiry via ${cfg.brandName}`,
    `Lead ID: ${leadId}`,
    `Name: ${name}`,
    business ? `Business / Niche: ${business}` : null,
    `Goal: ${rec.label}`,
    `Budget Tier: ${budget}`,
    `Client WhatsApp: +${clientWhatsapp}`,
    notes ? `Notes: ${notes}` : null
  ]
    .filter(Boolean)
    .join("\n");

  const whatsappUrl = `https://wa.me/${cfg.whatsappNumber}?text=${encodeURIComponent(summaryLines)}`;

  let webhookForwarded = false;
  const webhookUrl = (process.env.LEAD_WEBHOOK_URL || "").trim();
  if (webhookUrl) {
    try {
      const hookResp = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          leadId,
          name,
          business,
          goal: goalKey,
          budget,
          clientWhatsapp,
          notes,
          recommendedItemId: rec.recommendedId,
          createdAt: new Date().toISOString()
        })
      });
      webhookForwarded = hookResp.ok;
    } catch {
      webhookForwarded = false;
    }
  }

  return res.status(200).json({
    ok: true,
    leadId,
    goalLabel: rec.label,
    playbook: rec.playbook,
    recommendedItem: recommendedItem
      ? {
          id: recommendedItem.id,
          title: recommendedItem.title,
          amountInr: recommendedItem.amountInr
        }
      : null,
    whatsappUrl,
    webhookForwarded,
    createdAt: new Date().toISOString()
  });
}
