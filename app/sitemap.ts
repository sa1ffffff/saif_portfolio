import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const site = "https://saifullahwaseem.dev";
  const lastModified = new Date();
  return [
    { url: site, lastModified, changeFrequency: "monthly", priority: 1 },
    { url: `${site}/safar`, lastModified, changeFrequency: "monthly", priority: 0.9 }
  ];
}
