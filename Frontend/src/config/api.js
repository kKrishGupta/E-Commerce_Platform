const configuredApiUrl = String(import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");
const legacyRailwayUrl = "e-commerceplatform-production.up.railway.app";

// Keep older Vercel builds from calling the retired Railway service.
export const API_URL = configuredApiUrl.includes(legacyRailwayUrl)
  ? "https://e-commerce-platform-pcoq.onrender.com"
  : configuredApiUrl;
