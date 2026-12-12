import type { MetadataRoute } from "next";
import { firm } from "@/content/firm";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/" },
    { path: "/about" },
    { path: "/services" },
    { path: "/leadership" },
    { path: "/life-at-cfm" },
    { path: "/regulatory" },
    { path: "/contact" },
    { path: "/terms" },
    { path: "/disclaimer" },
    { path: "/privacy" },
    { path: "/accessibility" },
  ];

  // No lastModified/priority: a build-time date says nothing and Google ignores priority.
  return routes.map((r) => ({
    url: new URL(r.path.endsWith("/") ? r.path : `${r.path}/`, firm.url).toString(),
  }));
}
