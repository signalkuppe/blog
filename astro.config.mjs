import { defineConfig, fontProviders, svgoOptimizer } from "astro/config";
import netlify from "@astrojs/netlify";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { readFile, writeFile } from "node:fs/promises";

// The Mailchimp template (src/pages/newsletter.astro) is pasted into
// emails, where scripts are stripped or flagged: drop the ones Astro injects
// into every page (prefetch)
const newsletterNoScripts = {
  name: "newsletter-no-scripts",
  hooks: {
    "astro:build:done": async ({ dir }) => {
      const file = new URL("newsletter/index.html", dir);
      const html = await readFile(file, "utf8").catch(() => null);
      if (html === null) return;
      await writeFile(
        file,
        html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, ""),
      );
    },
  },
};

// https://astro.build/config
export default defineConfig({
  site: "https://www.signalkuppe.com",
  output: "static",
  compressHTML: true,
  // every internal link prefetches on tap (not hover: hover + Netlify's
  // must-revalidate HTML caching hit a Chromium race where the real
  // navigation right after a prefetch occasionally lands on an empty
  // response body — a blank page with no console error, self-healing
  // on reload). The Meteo header link overrides this with "load" to
  // mask its slow server render.
  prefetch: true,
  adapter: netlify({
    imageCDN: false,
  }), // https://docs.astro.build/en/guides/deploy/netlify/#image-cdn
  integrations: [
    newsletterNoScripts,
    mdx(),
    sitemap({
      // SSR pages are excluded automatically; meteo is worth indexing
      // no trailing slash: must match the page's canonical and header links
      customPages: ["https://www.signalkuppe.com/meteo-concenedo"],
      // the Mailchimp newsletter template is not a page for visitors
      filter: (page) => !page.endsWith("/newsletter/"),
    }),
  ],
  build: {
    inlineStylesheets: "auto",
  },
  vite: {
    server: {
      allowedHosts: [".ngrok-free.app"],
    },
  },
  fonts: [
    {
      provider: fontProviders.fontsource(),
      name: "JetBrains Mono",
      cssVariable: "--base-font",
      // JetBrains Mono tops out at ExtraBold 800 (there is no 900); this
      // range serves the variable font covering every weight the CSS uses
      weights: ["400 800"],
      styles: ["normal"],
      subsets: ["latin"],
      formats: ["woff2"],
      fallbacks: ["monospace"],
    },
  ],
});
