// Vercel sets this to the live domain, so links in previews and the sitemap follow a domain change.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = host ? `https://${host}` : "http://localhost:3000";

// The Google Form's pre-filled link, made with CAFE typed as the café's name. The report link stays hidden while this is empty.
export const REPORT_FORM = process.env.NEXT_PUBLIC_REPORT_FORM ?? "";

export function reportUrl(cafe: { id: string; name: string; area: string }, form = REPORT_FORM) {
  return form && form.replace("CAFE", encodeURIComponent(`${cafe.name}, ${cafe.area} (${cafe.id})`));
}

export const areaPath = (area: string) => `/area/${area.toLowerCase().replace(/[^a-z]+/g, "-")}`;
