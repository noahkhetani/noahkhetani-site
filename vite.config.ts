import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { projects } from "./src/data/projects";
import { site } from "./src/data/site";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// swaps the title + link preview tags. throws if a tag is gone so it cant break without me noticing
function withMeta(html: string, title: string, description: string, image?: string) {
  const swap = (from: RegExp, to: string) => {
    if (!from.test(html)) throw new Error(`index.html is missing ${from}`);
    html = html.replace(from, () => to);
  };
  swap(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`);
  swap(/<meta name="description".*?>/, `<meta name="description" content="${esc(description)}" />`);
  swap(/<meta property="og:title".*?>/, `<meta property="og:title" content="${esc(title)}" />`);
  swap(/<meta property="og:description".*?>/, `<meta property="og:description" content="${esc(description)}" />`);
  if (image) swap(/<meta property="og:image".*?>/, `<meta property="og:image" content="${site.url}${image}" />`);
  return html;
}

// render only serves files that exist, so /projects/whatever was a 404 unless u clicked there from home.
// this makes a real html file for every project, plus a 404.html
function projectPages(): Plugin {
  return {
    name: "project-pages",
    apply: "build",
    enforce: "post",
    generateBundle(_, bundle) {
      const index = bundle["index.html"];
      if (index?.type !== "asset") throw new Error("index.html didnt get built");
      const html = String(index.source);

      for (const p of projects) {
        const source = withMeta(html, `${p.name} · ${site.name}`, p.tagline, p.images?.[0]?.src);
        // both kinds so it works with and without a / on the end
        this.emitFile({ type: "asset", fileName: `projects/${p.slug}.html`, source });
        this.emitFile({ type: "asset", fileName: `projects/${p.slug}/index.html`, source });
      }
      this.emitFile({
        type: "asset",
        fileName: "404.html",
        source: withMeta(html, `Page not found · ${site.name}`, "That page doesn't exist."),
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), projectPages()],
  build: {
    target: "es2020",
  },
});
