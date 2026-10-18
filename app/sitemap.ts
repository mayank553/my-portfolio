import type { MetadataRoute } from "next";
import { cases } from "@/content/site";

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site, priority: 1 },
    ...cases.map((c) => ({ url: `${site}/work/${c.slug}`, priority: 0.8 })),
  ];
}
