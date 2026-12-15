import type { MetadataRoute } from "next";
import { getSite } from "@/lib/content";
import { defaultLocale } from "@/lib/i18n";

export default function robots(): MetadataRoute.Robots {
  const base = getSite(defaultLocale).siteUrl.replace(/\/$/, "");
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/admin/"] }], sitemap: `${base}/sitemap.xml` };
}
