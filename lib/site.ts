// Vercel sets this to the live domain, so links in previews and the sitemap follow a domain change.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = host ? `https://${host}` : "http://localhost:3000";

// The Google Form's pre-filled link. CAFE is replaced with the café being reported.
export const REPORT_FORM = "https://docs.google.com/forms/d/e/1FAIpQLScUmFUWTFrUBQrSf7X17WIWMr0L8m0EU9lUBS0HyyxiuYdJ_g/viewform?usp=pp_url&entry.122738874=CAFE";

export function reportUrl(cafe: { id: string; name: string; area: string }, form = REPORT_FORM) {
  return form && form.replace("CAFE", encodeURIComponent(`${cafe.name}, ${cafe.area} (${cafe.id})`));
}

export const areaPath = (area: string) => `/area/${area.toLowerCase().replace(/[^a-z]+/g, "-")}`;
