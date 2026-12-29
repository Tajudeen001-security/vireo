import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://vireo-rho.vercel.app").replace(/\/$/, "");
  return {
    rules: [{ userAgent: "*", allow: ["/", "/agents"], disallow: ["/api/", "/app/"] }],
    sitemap: `${base}/sitemap.xml`,
    host: base,
  };
}
