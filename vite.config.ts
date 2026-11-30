import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { profile } from "./src/content";

const esc = (s: string): string => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

// Fills the %PLACEHOLDERS% in index.html from src/content.js so SEO tags stay in sync.
const htmlMeta = () => ({
  name: "html-meta",
  transformIndexHtml: (html: string) =>
    html
      .replaceAll("%NAME%", esc(profile.name))
      .replaceAll("%TITLE%", esc(profile.title))
      .replaceAll("%DESCRIPTION%", esc(profile.tagline))
      .replaceAll("%URL%", esc(profile.siteUrl)),
});

export default defineConfig({
  // Relative paths work for both https://<user>.github.io/ and https://<user>.github.io/<repo>/
  base: "./",
  plugins: [react(), htmlMeta()],
});
