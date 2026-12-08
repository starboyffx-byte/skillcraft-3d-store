import { getServerPaymentConfig } from "./_config.js";

export default function handler(req, res) {
  const cfg = getServerPaymentConfig();
  res.status(200).json({
    ok: true,
    service: "skillcraft-3d-api",
    directSettlement: "Kotak UPI",
    gatewayConfigured: Boolean(cfg.youpiApiUrl && cfg.youpiMerchantKey),
    timestamp: new Date().toISOString()
  });
}
