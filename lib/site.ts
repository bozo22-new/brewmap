// Vercel sets this to the live domain, so links in previews and the sitemap follow a domain change.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = host ? `https://${host}` : "http://localhost:3000";
