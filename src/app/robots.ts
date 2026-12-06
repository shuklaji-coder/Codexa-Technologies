import type { MetadataRoute } from "next";
import { headers } from "next/headers";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const headersList = headers();
  const host =
    headersList.get("x-forwarded-host") ||
    headersList.get("host") ||
    "techlifatech.in";
  const proto = headersList.get("x-forwarded-proto")?.split(",")[0] || "https";
  const baseUrl = `${proto}://${host}`;

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
