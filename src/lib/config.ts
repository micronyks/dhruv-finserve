export const config = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  whatsapp: process.env.WHATSAPP_BUSINESS_NUMBER?.replace(/\D/g, "") || "",
  businessEmail: process.env.BUSINESS_EMAIL || "",
  businessPhone: process.env.BUSINESS_PHONE || "",
  location: process.env.BUSINESS_LOCATION || "",
  hours: process.env.BUSINESS_HOURS || "",
  adminEmails: (process.env.ADMIN_ALLOWED_EMAILS || "").split(",").map(v => v.trim().toLowerCase()).filter(Boolean),
  authConfigured: Boolean(process.env.AUTH_SECRET && process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET && (process.env.ADMIN_ALLOWED_EMAILS || "").split(",").some(value => value.trim()))
};
