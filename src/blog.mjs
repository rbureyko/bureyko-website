// Blog posts: reads src/posts/*.md, fills in {{TOKENS}} from links.json, and turns Markdown into HTML.
// Post wording is final (supplied by Sherri). Nothing here changes the text; it only handles links and layout.
import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

const DIR = path.join(path.dirname(new URL(import.meta.url).pathname), "posts");
const LINKS = JSON.parse(fs.readFileSync(path.join(DIR, "links.json"), "utf8"));
const HUBS = JSON.parse(fs.readFileSync(path.join(DIR, "hubs.json"), "utf8")).hubs;

const fillTokens = (text, file) =>
  text.replace(/\{\{([A-Z_]+)\}\}/g, (m, key) => {
    const v = LINKS[key];
    if (v == null || v === "") throw new Error(`No value for ${m} (used in ${file}). Add it to src/posts/links.json.`);
    return v;
  });

// Front matter values are JSON-style: "strings", numbers, true/false, ["lists"]
function parseFrontMatter(block, file) {
  const data = {};
  for (const line of block.split("\n")) {
    const i = line.indexOf(":");
    if (i <= 0) continue;
    const key = line.slice(0, i).trim();
    const raw = line.slice(i + 1).trim();
    try { data[key] = JSON.parse(raw); } catch { data[key] = raw.replace(/^["']|["']$/g, ""); }
  }
  if (!data.title || !data.slug) throw new Error("Post is missing a title or slug: " + file);
  return data;
}

export const hubLabel = (slug) =>
  (HUBS.find((h) => h.slug === slug) || {}).label ||
  String(slug || "Articles").replace(/-/g, " ").replace(/^\w/, (c) => c.toUpperCase());
export const hubOrder = (slug) => {
  const i = HUBS.findIndex((h) => h.slug === slug);
  return i === -1 ? 999 : i;
};

// BUILD_DATE=YYYY-MM-DD builds the site as of that day (for checking scheduled posts); normally it's today.
const todayInCalgary = () => process.env.BUILD_DATE ||
  new Intl.DateTimeFormat("en-CA", { timeZone: "America/Edmonton", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());

export function loadPosts({ includeDrafts = false } = {}) {
  return fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      // Remove internal notes (e.g. <!-- SERVICE-LINK ... -->) before anything else, so they never reach a page.
      const raw = fs.readFileSync(path.join(DIR, f), "utf8").replace(/<!--[\s\S]*?-->\n?/g, "");
      const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
      if (!m) throw new Error("Missing front matter in " + f);
      const d = parseFrontMatter(fillTokens(m[1], f), f);
      return {
        file: f,
        slug: d.slug,
        route: "/blog/" + d.slug,
        title: d.title,
        seoTitle: d.seoTitle || d.title,
        description: d.description || "",
        date: d.date,
        order: Number(d.order) || 999,
        hub: d.hub || "",
        hubMain: d.hubMain === true,
        author: d.author || "Sherri Bureyko",
        authorTitle: d.authorTitle || "",
        company: d.company || "Bureyko Mortgage Partners",
        lastReviewed: d.lastReviewed || "",
        lastVerified: d.lastVerified || "",
        dateModified: d.dateModified || "",
        fitTables: d.fitTables === true,
        video: d.video && d.video.id ? d.video : null,
        keywords: Array.isArray(d.keywords) ? d.keywords : [],
        related: Array.isArray(d.related) ? d.related : [],
        draft: d.draft === true,
        md: fillTokens(m[2], f),
      };
    })
    // A post goes live on its date (Calgary time): drafts and future-dated posts only appear in preview builds.
    // The site rebuilds every morning (.github/workflows/deploy.yml), so a dated post appears that day on its own.
    .filter((p) => includeDrafts || (!p.draft && !(p.date > todayInCalgary())))
    // Newest first; posts with the same date keep their set order
    .sort((a, b) => String(b.date).localeCompare(String(a.date)) || a.order - b.order);
}

// YouTube embed for posts: privacy-enhanced domain, 16:9, YouTube's default player settings (no autoplay, not muted).
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
export const youtubeEmbed = (id, title) =>
  `<div class="video post-video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}" title="${esc(title)}" loading="lazy" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>`;

// Markdown -> HTML, with the site's link rules:
//   other websites open in a new tab; pages on this site open in the same tab (and get the right address via u()).
export function renderPost(md, u, video = null) {
  let html = marked.parse(md);
  // A line with just [[video]] in a post becomes the post's video (set by "video" in its front matter)
  html = html.replace(/<p>\[\[video\]\]<\/p>/g, () => {
    if (!video) throw new Error("A post uses [[video]] but has no video in its front matter.");
    return youtubeEmbed(video.id, video.iframeTitle || video.name);
  });
  html = html.replace(/<a href="([^"]+)"/g, (m, href) =>
    /^https?:/.test(href) ? `<a href="${href}" target="_blank" rel="noopener"` : `<a href="${u(href)}"`
  );
  html = html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, "</table></div>");
  // The closing italic line is the legal disclaimer
  html = html.replace(/<p><em>((?:(?!<\/em>)[^])*?)<\/em><\/p>(\s*(?:<h2[^>]*>Sources<\/h2>[^]*)?)$/, '<p class="post-disclaimer"><em>$1</em></p>$2');
  return html;
}
