import type { MetadataRoute } from "next";
import { days, exercises } from "@/lib/workout-data";

const SITE_URL = "https://devarc-vs-ps-projects.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const dayEntries: MetadataRoute.Sitemap = days.map((d) => ({
    url: `${SITE_URL}/day/${d.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const exerciseEntries: MetadataRoute.Sitemap = Object.values(exercises).map(
    (e) => ({
      url: `${SITE_URL}/exercise/${e.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.6,
    })
  );

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...dayEntries,
    ...exerciseEntries,
  ];
}
