import type { MetadataRoute } from "next";
import { contact } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: contact.siteUrl, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${contact.siteUrl}/en`, lastModified: new Date(), changeFrequency: "weekly", priority: 0.9 },
  ];
}
