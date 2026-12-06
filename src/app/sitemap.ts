import type { MetadataRoute } from "next";
import { headers } from "next/headers";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const headersList = headers();
  const host =
    headersList.get("x-forwarded-host") ||
    headersList.get("host") ||
    "techlifatech.in";
  const proto = headersList.get("x-forwarded-proto")?.split(",")[0] || "https";
  const baseUrl = `${proto}://${host}`;
  const lastModified = new Date();

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
