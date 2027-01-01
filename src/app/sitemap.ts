import type { MetadataRoute } from "next";
import { SITE, REVIEWED, pages } from "@/lib/site";
import publication from "../../public/documents/rldcoin-whitepaper-release-open-pow.json";

const revised = new Set([
  "",
  "about",
  "whitepaper",
  "network",
  "node-network",
  "developers",
  "faq",
]);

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
    lastModified: new Date(
      revised.has(path) ? publication.document_date : REVIEWED,
    ),
    changeFrequency: "monthly",
    priority: path ? 0.7 : 1,
  }));
}
