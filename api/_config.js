/**
 * Server-side payment & gateway configuration.
 * All gateway URLs and merchant API secrets live strictly in server environment variables.
 */
export function getServerPaymentConfig() {
  return {
    payeeVpa: (process.env.PAYEE_VPA || "8789221890@kotakbank").trim(),
    payeeName: (process.env.PAYEE_NAME || "Vicky Kumar Das").trim(),
    whatsappNumber: (process.env.WHATSAPP_NUMBER || "918789221890").replace(/\D/g, ""),
    brandName: (process.env.BRAND_NAME || "SkillCraft Studio & Academy").trim(),
    youpiApiUrl: (process.env.YOUPI_API_URL || "").trim().replace(/\/+$/, ""),
    youpiMerchantId: (process.env.YOUPI_MERCHANT_ID || "00000000-0000-0000-0000-000000000001").trim(),
    youpiMerchantKey: (process.env.YOUPI_MERCHANT_API_KEY || "").trim()
  };
}
