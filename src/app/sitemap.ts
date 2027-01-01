import type { MetadataRoute } from "next";
import { SITE, CLIENT_DATE, REVIEWED, pages } from "@/lib/site";
import publication from "../../public/documents/rldcoin-whitepaper-release-open-pow.json";

const clientPages = new Set([
  "",
  "download",
  "network",
  "node-network",
  "developers",
  "faq",
  "resources",
  "you-need-to-know",
  "rld",
  "whitepaper",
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
      clientPages.has(path)
        ? CLIENT_DATE
        : path === "about"
          ? publication.document_date
          : REVIEWED,
    ),
    changeFrequency: "monthly",
    priority: path ? 0.7 : 1,
  }));
}
