import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/packages/",
          "/blog/",
          "/gallery/",
          "/about/",
          "/contact/",
          "/sundarban-tour-package-from-kolkata",
          "/kolkata-to-sundarban-tour-package",
          "/sundarban-tour-from-kolkata",
          "/cheap-sundarban-tour-package-from-kolkata",
          "/sundarban-tour-cost-from-kolkata",
          "/sundarban-1-night-2-days-package-from-kolkata",
          "/*.css$",
          "/*.js$",
          "/*.jpg$",
          "/*.jpeg$",
          "/*.png$",
          "/*.webp$",
          "/*.svg$",
        ],
        disallow: [
          "/admin/",
          "/api/",
          "/?s=",
          "/search/",
          "/*?replytocom=",
          "/*?orderby=",
          "/*?filter=",
          "/*?utm*",
          "/*?fbclid=",
          "/*?gclid=",
        ],
      },
    ],
    sitemap: "https://sundarbanbengaltrip.com/sitemap.xml",
    host: "https://sundarbanbengaltrip.com",
  };
}
