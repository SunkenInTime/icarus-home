import type { MetadataRoute } from "next";

import { absoluteUrl, ascent, siteConfig } from "@/app/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      images: [absoluteUrl(siteConfig.ogImage.url), absoluteUrl("/board-preview.png")],
    },
    {
      url: absoluteUrl(ascent.path),
      images: [absoluteUrl(ascent.image.url)],
    },
    {
      url: absoluteUrl("/lineups"),
      images: [absoluteUrl("/lineups/lineups-on-bind.png"), absoluteUrl("/lineups/lineups-one-spot.png")],
    },
    { url: absoluteUrl("/tos") },
  ];
}
