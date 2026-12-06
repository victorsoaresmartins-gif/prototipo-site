import type { MetadataRoute } from "next";
import { DADOS_SITE } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${DADOS_SITE.urlSite}/sitemap.xml`,
  };
}
