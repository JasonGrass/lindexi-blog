import { defineConfig, passthroughImageService } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import tailwindcss from "@tailwindcss/vite";
import react from "@astrojs/react";
import remarkToc from "remark-toc";
import remarkCollapse from "remark-collapse";
import remarkDirective from "remark-directive";
import sitemap from "@astrojs/sitemap";
import { SITE } from "./src/config";
import mdx from "@astrojs/mdx";
import rehypeExternalLinks from "rehype-external-links";
import expressiveCode from "astro-expressive-code";
import { asideAutoImport, remarkAsides } from "./src/utils/astro-asides";
import AutoImport from "astro-auto-import";

// https://astro.build/config
export default defineConfig({
  site: SITE.website,
  integrations: [
    AutoImport({
      imports: [asideAutoImport],
    }),
    expressiveCode({
      // You can set configuration options here
      themes: ["dracula", "github-light"],
      useDarkModeMediaQuery: false,
    }),
    react(),
    sitemap(),
    mdx(),
  ],
  markdown: {
    processor: unified({
      remarkPlugins: [
        remarkToc,
        [
          remarkCollapse,
          {
            test: "Table of contents",
          },
        ],
        remarkDirective,
        remarkAsides,
      ],
      rehypePlugins: [
        [
          rehypeExternalLinks,
          {
            target: "_blank",
            rel: ["noopener", "noreferrer"],
          },
        ],
      ],
    }),
  },
  image: {
    service: passthroughImageService(),
  },
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      exclude: ["@resvg/resvg-js"],
    },
  },
  scopedStyleStrategy: "where",
});
