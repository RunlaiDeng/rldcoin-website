import type { MetadataRoute } from "next";
import { SITE, REVIEWED, pages } from "@/lib/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "download",
    "forum",
    "whitepaper",
    "node-network",
    ...Object.keys(pages),
  ].map((path) => ({
    url: `${SITE}/${path}`,
    lastModified: new Date(REVIEWED),
    changeFrequency: "monthly",
    priority: path ? 0.7 : 1,
  }));
}
