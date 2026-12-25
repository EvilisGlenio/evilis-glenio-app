import type { MetadataRoute } from "next";
import { site } from "@/conteudo/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }];
}
