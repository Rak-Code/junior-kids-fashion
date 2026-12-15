import { defineNitroConfig } from "nitro/config";

export default defineNitroConfig({
  prerender: {
    crawlLinks: true,
    routes: ["/sitemap.xml", "/robots.txt"],
  },
  routeRules: {
    "/**": { cache: false, prerender: false },
  },
  compatibilityDate: "2024-01-01",
});
