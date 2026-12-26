// Parts of every page that must be identical in both directions:
// SEO metadata, canonical URLs, indexing rules and the analytics wiring.
// Keeping them here means neither direction gets an advantage in the test.

import { esc, media, src } from "./media.mjs";
import { photoUrl } from "./photos.mjs";

export const SITE = process.env.SITE_URL || "https://www.bolutifeawakan.com";

// ctx.base is "" in production and "/preview/<slug>" in a preview,
// so links inside a preview keep the visitor in the same direction.
export const href = (ctx, path) => (/^(https?:|mailto:|#)/.test(path) ? path : `${ctx.base}${path === "/" && ctx.base ? "" : path}` || "/");

export function headTags(ctx, { title, description, image, path }) {
  const name = "Bolutife Awakan";
  const full = title ? `${title} | ${name}` : `${name} | Designer, design leader, founder`;
  const desc = description || "I build brands, lead creative teams, and help businesses get more from design.";
  // Link previews (WhatsApp, iMessage, LinkedIn, X, Slack). Previews need a JPG or PNG, ideally
  // 1200x630, so SVG pictures fall back to the site's share card and Sanity images are asked for as JPG.
  const CARD = { url: "/assets/og/share.jpg", w: 1200, h: 630, alt: "Bolutife Awakan, designer, design leader, founder" };
  let og = "", ogW = 0, ogH = 0, ogAlt = "";
  if (typeof image === "string" && image.startsWith("photo:")) og = SITE + photoUrl(image.slice(6), 1280);
  else if (image) {
    const m = media(image);
    if (m && !/\.svg$/i.test(m.url) && !m.isVideo && !m.isGif) {
      og = src(m, 1200);
      if (og.startsWith("/")) og = SITE + og;
      if (/cdn\.sanity\.io/.test(og)) og = og.replace("auto=format", "fm=jpg");
      if (m.w && m.h && m.w <= 1200) { ogW = m.w; ogH = m.h; }
      ogAlt = m.alt || "";
    }
  }
  if (!og) { og = SITE + CARD.url; ogW = CARD.w; ogH = CARD.h; ogAlt = CARD.alt; }
  const canonical = SITE + (path === "/" ? "/" : path);
  const exp = {
    dir: ctx.direction,
    exp: ctx.experimentId || null,
    page: ctx.pageKey,
    slug: ctx.slug || null,
    preview: !!ctx.preview,
    measure: !!ctx.inExperiment && !ctx.preview && !ctx.internal,
  };
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(desc)}">
${ctx.notFound ? '<meta name="robots" content="noindex">' : ctx.noindex ? "" : `<link rel="canonical" href="${esc(canonical)}">`}
${(ctx.preview || ctx.noindex) && !ctx.notFound ? '<meta name="robots" content="noindex, nofollow">' : ""}
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="website">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:site_name" content="${name}">
<meta property="og:image" content="${esc(og)}">
${ogW ? `<meta property="og:image:width" content="${ogW}">\n<meta property="og:image:height" content="${ogH}">\n` : ""}${ogAlt ? `<meta property="og:image:alt" content="${esc(ogAlt)}">\n` : ""}<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(full)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${esc(og)}">
<link rel="icon" href="/favicon.ico?v=3" sizes="any">
<link rel="icon" href="/assets/favicon.svg?v=3" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=3">
<meta name="ba-exp" content="${esc(JSON.stringify(exp))}">
<script src="/assets/track.js?v=1" defer></script>
<script>${ANALYTICS}</script>`;
}

// Site analytics (Vercel Web Analytics): page views, visitors, referrers, countries and
// devices, read in the Vercel dashboard under the project's Analytics tab. Cookieless and no
// personal data. Visiting any page with ?ba-me=1 marks this browser as the owner's, so her own
// visits are left out (?ba-me=0 undoes it); reviewers who open /preview are marked the same way.
const ANALYTICS = `(function(){var q=location.search,c="ba_internal";if(/[?&]ba-me=1\\b/.test(q))document.cookie=c+"=1; Path=/; Max-Age=31536000; SameSite=Lax; Secure";if(/[?&]ba-me=0\\b/.test(q))document.cookie=c+"=; Path=/; Max-Age=0; SameSite=Lax; Secure";if(new RegExp("(^|; )"+c+"=1").test(document.cookie))return;window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};var s=document.createElement("script");s.defer=true;s.src="/_vercel/insights/script.js";document.head.appendChild(s)})();`;

// Small shared helpers for templates.
export const paras = (text = "", cls = "") =>
  String(text || "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p${cls ? ` class="${cls}"` : ""}>${esc(p).replace(/\n/g, "<br>")}</p>`)
    .join("");

export const ext = (u = "") => /^https?:/.test(u);
export const extAttrs = (u = "") => (ext(u) ? ' target="_blank" rel="noopener"' : "");
export const year = () => new Date().getFullYear();
export const fmtDate = (d) => (d ? new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) : "");
