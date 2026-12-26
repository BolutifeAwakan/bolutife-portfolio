// Direction B — The Personal Editorial (Mason Wong as the reference).
// Night ground sampled from the studio portraits, so the dark shots melt
// into the page. One type family (Archivo, from its narrowest display cut
// to text widths) on a fixed scale, plus her signature script; her patchwork
// stripe is the one graphic device. Short lines; pictures do the talking.

import { esc, img, media } from "../../media.mjs";
import { photo, photos, photoUrl } from "../../photos.mjs";
import { headTags, href, paras, extAttrs, year } from "../../shell.mjs";
import { contentIndex } from "../../model.mjs";
import { markEditorial } from "../marks.mjs";
import * as makeMusicLagos from "../../../content/cases/make-music-lagos.mjs";

// Case studies with their own artwork and motion. The page frame stays the same for all of them;
// a case listed here only replaces the story sections. Everything else reads from Sanity.
const CUSTOM_CASES = { "make-music-lagos": makeMusicLagos };

// Primary navigation: WORK / VENTURES / THOUGHTS / ABOUT / SHOP, plus Say hello. No sub-menus.
const NAV = [
  { key: "work", path: "/work", label: "Work" },
  { key: "ventures", path: "/ventures", label: "Ventures" },
  { key: "thoughts", path: "/thoughts", label: "Thoughts" },
  { key: "about", path: "/about", label: "About" },
];
const navKey = { work: "work", case: "work", experiments: "work", ventures: "ventures", writing: "thoughts", article: "thoughts", speaking: "thoughts", about: "about", side: "about", shop: "shop", book: "shop", contact: "contact" };

const timeIn = (tz) => new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz });
const clocks = (cls = "") =>
  `<span class="ed-clocks ${cls}" role="group" aria-label="Local time in Lagos and London"><span><abbr title="Lagos">LAG</abbr> <time data-tz="Africa/Lagos">${timeIn("Africa/Lagos")}</time></span><span><abbr title="London">LDN</abbr> <time data-tz="Europe/London">${timeIn("Europe/London")}</time></span></span>`;

// Small label: project metadata, kinds, counts. Same family as everything else.
const br = (t) => (t ? `<span class="ed-br">${esc(t)}</span>` : "");
const pad = (n) => String(n).padStart(2, "0");

// Display line sized to fill its container (CSS estimate, refined in JS).
const fit = (text, { tag = "span", cls = "", id = "", split = false } = {}) =>
  `<${tag} class="ed-fit ${cls}"${id ? ` id="${id}"` : ""}${split ? " data-split" : ""} style="--n:${[...String(text)].length}"><span class="ed-fit__in">${split ? halves(text) : esc(text)}</span></${tag}>`;

// A headline that breaks in the middle on scroll: two halves, split at the
// space nearest the centre (or the centre letter for a single word).
function halves(text) {
  const t = String(text);
  const mid = t.length / 2;
  const spaces = [...t].map((c, i) => (c === " " ? i : -1)).filter((i) => i > 0);
  const at = spaces.length ? spaces.reduce((a, b) => (Math.abs(b - mid) < Math.abs(a - mid) ? b : a)) : Math.ceil(mid);
  return `<span class="ed-ch--l">${esc(t.slice(0, at))}</span><span class="ed-ch--r">${esc(t.slice(at))}</span>`;
}

// Glue the last two words so a line never ends with one word on its own.
const tail = (t) => esc(t).replace(/ (\S+)$/, "&nbsp;$1");

const stripe = (cls = "") => `<div class="ed-stripe ${cls}" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>`;

/* ---------- shell ---------- */

function shell(m, ctx, { title, description, image, body, cls = "", styles = [], scripts = [], head = "", tail = "" }) {
  const L = (p) => href(ctx, p);
  const active = navKey[ctx.pageKey];
  const cur = (k) => (active === k ? ' aria-current="page"' : "");
  return `<!doctype html>
<html lang="en" class="ed">
<head>
${headTags(ctx, { title, description, image, path: ctx.path })}
<link rel="preload" href="/assets/fonts/archivo-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/ms-madi-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<script>try{var t=localStorage.getItem("ba-theme");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="stylesheet" href="/assets/editorial.css?v=189">
<script src="/assets/editorial.js?v=186" defer></script>${styles.map((u) => `\n<link rel="stylesheet" href="${u}">`).join("")}${scripts.map((x) => `\n<script src="${x.src}"${x.base ? ` data-base="${x.base}"` : ""} defer></script>`).join("")}
${head}</head>
<body class="ed-page ed-page--${ctx.pageKey} ${cls}">
<a class="ed-skip" href="#main">Skip to content</a>
<header class="ed-head">
  <a class="ed-head__brand" href="${L("/")}" aria-label="Bolutife Awakan, home"><span>Bolutife Awakan</span></a>
  <nav class="ed-head__nav" aria-label="Main"><ul>${[...NAV, { key: "contact", path: "/contact", label: "Say hello" }].map((s) => `<li><a href="${L(s.path)}"${cur(s.key)}>${s.label}</a></li>`).join("")}</ul></nav>
  <div class="ed-head__end">
    ${clocks("ed-head__clocks")}
    <button class="ed-theme" type="button" data-theme-toggle aria-label="Switch to light mode"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path class="ed-theme__half" d="M12 1.5a10.5 10.5 0 0 1 0 21z" fill="currentColor"/><circle class="ed-theme__dot" cx="12" cy="12" r="3.2" fill="currentColor"/></svg></button>
    <button class="ed-head__menu" type="button" aria-expanded="false" aria-controls="ed-menu">Menu</button>
  </div>
</header>
<div class="ed-menu" id="ed-menu" role="dialog" aria-modal="true" aria-label="Menu" hidden>
  <div class="ed-menu__top"><span class="ed-menu__name">Bolutife Awakan</span><button class="ed-menu__close" type="button">Close</button></div>
  <nav aria-label="Menu"><ul>${[...NAV, { key: "contact", path: "/contact", label: "Say hello" }].map((s, i) => `<li style="--i:${i}"><a href="${L(s.path)}"${cur(s.key)}><span class="ed-roll" data-text="${esc(s.label)}"><span>${s.label}</span></span></a></li>`).join("")}</ul></nav>
  ${clocks()}
</div>
<main id="main">
${body}
</main>
${footer(m, ctx, { news: false })}
${tail}</body>
</html>`;
}

// Email sign-up form. Posts to the newsletter provider when its form URL is set
// in Sanity (Settings → Newsletter URL); until then it opens an email to Bolutife.
function signupForm(m, source, { quiet = false } = {}) {
  const n = m.newsletter;
  // The form posts to /api/subscribe, which passes the address on to her list (Conectr) on the server.
  return `<form class="ed-su${quiet ? " ed-su--quiet" : ""}" data-signup data-api="/api/subscribe" data-mailto="${esc(m.person.email)}" data-source="${esc(source)}"${n.url ? ` action="${esc(n.url)}" method="post" target="_blank"` : ""}>
      <label class="ed-vh" for="su-${esc(source)}">Your email</label>
      <input id="su-${esc(source)}" name="email" type="email" autocomplete="email" placeholder="Your email" required>
      <input type="hidden" name="source" value="${esc(source)}">
      <input class="ed-vh" name="company" tabindex="-1" autocomplete="off" aria-hidden="true">
      <button type="submit">Subscribe</button>
      <p class="ed-su__done" role="status" aria-live="polite"></p>
    </form>`;
}

function signup(m, { title, line, source }) {
  return `<section class="ed-signup" aria-label="Email sign-up" data-reveal>
    <div><h2 class="ed-signup__h">${esc(title)}</h2>${line ? `<p class="ed-signup__line">${esc(line)}</p>` : ""}</div>
    ${signupForm(m, source)}
  </section>`;
}

function footer(m, ctx, { news = true } = {}) {
  const L = (p) => href(ctx, p);
  const p = m.person;
  const links = [...NAV, { path: "/experiments", label: "Experiments" }, { path: "/contact", label: "Contact" }];
  return `<footer class="ed-foot">
  ${stripe()}
  <section class="ed-foot__cta" aria-labelledby="h-hello">
    <h2 class="ed-foot__h" id="h-hello">${fit("Say hello", { cls: "ed-fit--foot" })}</h2>
    <div class="ed-foot__row">
      <div><p class="ed-foot__lead">${esc(m.contactLine)}</p><p class="ed-sign ed-sign--foot" aria-hidden="true">Bolutife</p></div>
      <p class="ed-foot__mail"><a href="mailto:${esc(p.email)}" data-track="contact_cta" data-track-target="email">${esc(p.email)}</a></p>
      <p class="ed-actions"><a class="ed-btn" href="${L("/contact")}">Send a message</a>${m.bookingUrl ? `<a class="ed-btn ed-btn--line" href="${esc(m.bookingUrl)}" target="_blank" rel="noopener" data-track="call_click" data-track-target="footer">Book a call${ARROW.out}</a>` : `<a class="ed-btn ed-btn--line" href="${L("/contact?about=call")}">Book a call</a>`}</p>
    </div>
  </section>
  <div class="ed-foot__grid">
    <nav class="ed-foot__links" aria-label="Footer">
      <ul class="ed-foot__nav">${links.map((s) => `<li><a href="${L(s.path)}">${s.label}</a></li>`).join("")}</ul>
      <ul class="ed-foot__social">${p.socials.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}${ARROW.out}</a></li>`).join("")}</ul>
    </nav>
    <div class="ed-foot__meta"><p>&copy; Bolutife Awakan ${year()}</p><p>${esc(p.locations.join(" / "))}</p></div>
  </div>
</footer>`;
}

/* ---------- parts ---------- */

// Page opener: one giant condensed word, a count, a short line.
// The handwritten line on a page headline: letters appear in turn, and it leaves whole with the right half.
function signMarkup(sign) {
  let n = 0;
  const letters = [...String(sign)].map((c) => (c === " " ? " " : `<span style="--i:${n++}">${esc(c)}</span>`)).join("");
  return `<span class="ed-open__sign" aria-hidden="true"><span class="ed-open__w">${letters}</span></span>`;
}

// sign: a handwritten word that writes itself across the headline and leaves with its right half
const opener = (word, { count, line, lines, h = "h1", id, sign, curtain = false } = {}) => `<header class="ed-open${curtain ? " ed-open--curtain" : ""}"${curtain ? " data-curtain" : ""}>${curtain ? `<div class="ed-curtain"><i class="ed-curtain__p ed-curtain__p--l" aria-hidden="true"></i><i class="ed-curtain__p ed-curtain__p--r" aria-hidden="true"></i>` : ""}
  <${h} class="ed-open__h${sign ? " ed-open__h--sign" : ""}"${id ? ` id="${id}"` : ""}>${sign ? fit(word, { split: true }).replace(/<\/span>$/, `${signMarkup(sign)}</span>`) : fit(word, { split: true })}${count != null ? `<sup class="ed-open__n">${count}</sup>` : ""}</${h}>
  ${line ? `<div class="ed-open__line"><p>${esc(line)}</p></div>` : ""}
  ${lines ? `<div class="ed-open__line">${lines.map((l) => `<p>${esc(l)}</p>`).join("")}</div>` : ""}
${curtain ? "</div>" : ""}</header>`;

// Section heading at the second level of the scale (not a page-width word).
const secHead = (word, { id, line, h = "h2" } = {}) => `<div class="ed-split">
    <${h} class="ed-split__h" id="${id}">${fit(word, { cls: "ed-fit--left" })}</${h}>
    ${line ? `<p class="ed-split__line">${esc(line)}</p>` : ""}
  </div>`;

// Selected work: full-height cards that stack as you scroll. Each card keeps its
// words on a solid band below the picture, so they always read clearly.
function stack(L, projects, summaries = {}) {
  return `<ol class="ed-stack">${projects
    .map(
      (p, i) => `<li class="ed-stack__card" style="--i:${i}">
      <a class="ed-stack__a" href="${L(p.path)}" data-track="work_click" data-track-target="${esc(p.slug)}">
        ${stackPic(p)}
        <span class="ed-stack__band">
          <span class="ed-stack__meta">${br(p.services)}${br(p.year)}</span>
          <span class="ed-stack__t">${esc(p.title)}</span>
          <span class="ed-stack__s">${tail(summaries[p.slug] || p.summary)}</span>
          <span class="ed-stack__go">View project${ARROW.next}</span>
        </span>
      </a>
    </li>`
    )
    .join("")}</ol>`;
}

// A card's picture fills the card. It uses whichever of the project's pictures is the
// sharpest landscape image, so a small or square thumbnail never gets stretched or cropped hard.
function cardPic(p) {
  const opts = [p.thumbnail, p.cover].map((r) => ({ r, x: media(r) })).filter((o) => o.x);
  const score = (x) => (x.isVideo ? 4000 : x.w || 1000) * (x.w && x.h && x.w / x.h < 1.25 ? 0.4 : 1) * (x.isGif ? 0.7 : 1);
  const best = opts.sort((a, b) => score(b.x) - score(a.x))[0];
  return best ? best.r : null;
}
function stackPic(p) {
  const r = cardPic(p);
  const pic = r ? img(r, { width: 2400, alt: "" }) : "";
  // A project can give a portrait version of its card picture for phones (cards there are tall).
  const out = p.thumbnailPortrait && pic ? `<picture><source media="(max-width: 800px)" srcset="${esc(p.thumbnailPortrait)}">${pic}</picture>` : pic;
  return `<figure class="ed-stack__img">${out}</figure>`;
}

// All projects on the Work page: a two-up grid with the words under each picture.
function grid(L, projects) {
  return `<ul class="ed-grid">${projects
    .map(
      (p, i) => `<li class="ed-grid__item ed-grid__item--${i % 3 === 0 ? "wide" : "half"}" data-reveal>
      <a href="${L(p.path)}" data-track="work_click" data-track-target="${esc(p.slug)}">
        <figure>${img(p.thumbnail || p.cover, { width: i % 3 === 0 ? 2400 : 1400, alt: "" })}</figure>
        <span class="ed-grid__meta">${br(p.services)}${br(p.year)}</span>
        <h2 class="ed-grid__t">${esc(p.title)}</h2>
        <span class="ed-grid__s">${tail(p.summary)}</span>
        ${cardGo("View project")}
      </a>
    </li>`
    )
    .join("")}</ul>`;
}

// Big list rows with a photo that follows the pointer on wide screens.
function rows(items, { h = "h3", cls = "" } = {}) {
  return `<ul class="ed-rows ${cls}">${items
    .map(
      (r) => `<li class="ed-row"${r.preview ? ` data-preview="${esc(r.preview)}"` : ""}${r.tags ? ` data-tags="${esc(r.tags.join("|"))}"` : ""} data-reveal>
      ${(() => { const c = `ed-row__a${!r.k && !r.logo ? " ed-row__a--nok" : ""}${r.s && !r.go ? " ed-row__a--wide" : ""}`; return r.href ? `<a class="${c}" href="${esc(r.href)}"${r.ext ? ' target="_blank" rel="noopener"' : ""}${r.track ? ` data-track="${r.track}" data-track-target="${esc(r.trackTarget || "")}"` : ""}>` : `<div class="${c}">`; })()}
        <span class="ed-row__k">${r.logo ? `<span class="ed-logo" role="img" aria-label="${esc(r.k)}" style="--ar:${Number(r.ar) || 4};--sq:${Math.sqrt(Number(r.ar) || 4).toFixed(3)};-webkit-mask-image:url('${esc(r.logo)}');mask-image:url('${esc(r.logo)}')"></span>` : r.k ? br(r.k) : ""}</span>
        <${h} class="ed-row__t">${esc(r.t)}</${h}>
        <span class="ed-row__s">${esc(r.s || "")}</span>
        ${r.go ? `<span class="ed-row__go">${esc(r.go)}${r.href ? (r.ext ? ARROW.out : ARROW.next) : ""}</span>` : ""}
      ${r.href ? "</a>" : "</div>"}
    </li>`
    )
    .join("")}</ul>`;
}

const previewSrc = (raw, w = 800) => {
  const x = media(raw);
  return x && !x.isVideo ? img(x, { width: w }).match(/src="([^"]+)"/)?.[1] || "" : "";
};
const photoSrc = (slug) => `/assets/photos/${slug}-640.webp`;

// A way back to a list page. If you came from that page, it returns you to where you were on it.
const ARROW = {
  down: '<svg class="ed-ico ed-ico--down" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1.5v8M2.5 6.5 6 10l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  next: '<svg class="ed-ico ed-ico--next" viewBox="0 0 14 10" aria-hidden="true"><path d="M1 5h11.5M9 1.5 12.5 5 9 8.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  out: '<svg class="ed-ico ed-ico--out" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
// Picture cards say "open me" the same way as every other card on the site: a short label
// with the usual arrow under the words (↗ when it leaves the site).
const cardGo = (label, ext = false) => `<span class="ed-stack__go ed-card__go">${label}${ext ? ARROW.out : ARROW.next}</span>`;
const backLink = (url, label) => `<a class="ed-back" href="${url}" data-back><svg viewBox="0 0 14 10" aria-hidden="true"><path d="M13 5H1.5M5 1.5 1.5 5 5 8.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>${esc(label)}</a>`;

// What I do: three photo-led entries, each picture chosen to show the practice itself:
// the work cycling through for Branding, her on set for Creative direction, her in
// conversation on a panel for Design leadership.
const SANITY_IMG = "https://cdn.sanity.io/images/4t9br1cb/production/";
const WORK_REEL = [
  ["5370f7ce76ed1526a2ae43abe02725077c3a5c66-5490x3921.png", "Make Music Lagos, Shutdown concert posters"],
  ["d58d3cf173bcf22f5600ba07060bafa80e1df4c2-2088x1392.png", "Traction, payment terminal"],
  ["8c4c5e13b4b26c59d79966787d4688a606c8458d-4096x2585.png", "Design Spin-off"],
  ["16b8ad61ae97a81bb02f095f26b228c06c94ddbe-5000x3500.png", "Make Music Lagos, tote on a keyboard"],
  ["630001afeacc0d6eb00786405fba8ff93ba63b10-2784x1856.png", "HousePadi identity"],
  ["2777d97d2ad20822bd3bddbf9a047f268f2de534-4000x3000.png", "Make Music Lagos"],
  ["da1968e3cfde4135ea4fc4f7659310b662d0c6a2-1512x982.png", "Lemuwé identity"],
  ["37ac4de20f631672b964760df56ae27931b488db-2088x941.png", "Traction"],
];
// What I do: the same list rows as the notes, so they behave the same way (the row lights up,
// the title steps in, a picture follows the pointer), each opening the work it describes.
const PRACTICE_GO = [
  ["/work", "See work", () => `${SANITY_IMG}${WORK_REEL[0][0]}?w=640&h=800&fit=crop&auto=format&q=80`],
  ["/experiments", "See experiments", () => photoUrl("bts-set", 640)],
  ["/ventures", "See ventures", () => photoUrl("udc-stage", 640)],
];
function practiceCards(L, m, { h = "h3" } = {}) {
  return rows(
    m.practice.areas.map((a, i) => {
      const [path, go, pic] = PRACTICE_GO[i % PRACTICE_GO.length];
      return { href: L(path), t: a.title, s: a.body, go, preview: pic() };
    }),
    { h, cls: "ed-rows--notes ed-rows--do" }
  );
}

// Topics: the subjects set large as one run of words; pointing at or tapping one shows its line.
// Topics: the topics set large on the left; the one you point at (or tap) lights up, and on the
// right, level with the list, its name repeats over what the talk covers, so the two read as one.
function topicIndex(L, tracks) {
  return `<div class="ed-tops" data-tops>
    <ul class="ed-tops__list">${tracks
      .map((t, i) => `<li><span class="ed-tops__t" role="button" tabindex="0" data-i="${i}" aria-pressed="${i ? "false" : "true"}">${esc(t.title)}<span class="ed-vh">: ${esc(t.body)}</span></span></li>`)
      .join(" ")}</ul>
    <div class="ed-tops__side">
      <p class="ed-tops__cap" aria-hidden="true">${tracks.map((t, i) => `<span data-i="${i}"${i ? " hidden" : ""}><b class="ed-tops__name">${esc(t.title)}</b>${esc(t.body)}</span>`).join("")}</p>
      <a class="ed-link" href="${L("/contact?about=speaking")}">Invite me to speak on this</a>
    </div>
  </div>`;
}

const founded = (v) => (/^co-/i.test(v.role) ? "Co-founded by Bolutife" : "Founded by Bolutife");

// Home: the ventures as two picture-led cards of equal weight, side by side.
// Each whole card opens the venture's own site.
const VENTURE_PICS = {
  "design-lever": (v, sizes = "(max-width: 800px) 92vw, 48vw") => photo("udc-keynote", { sizes, alt: "Bolutife giving a keynote to a full hall of designers", pos: "50% 28%" }),
  "lilac-africa": (v) => `<img src="${esc(v.image.src)}" alt="${esc(v.image.alt || "")}" loading="lazy" decoding="async" style="object-position:${esc(v.image.pos || "50% 50%")}">`,
};
function ventureCards(L, ventures, { h = "h3" } = {}) {
  return `<ul class="ed-vc">${ventures
    .map((v, i) => {
      const pic = VENTURE_PICS[v.slug] ? VENTURE_PICS[v.slug](v) : v.image ? `<img src="${esc(v.image.src)}" alt="${esc(v.image.alt || "")}" loading="lazy" decoding="async">` : "";
      return `<li class="ed-vc__i" data-reveal>
      <a class="ed-vc__a" href="${esc(v.url || L(`/ventures#${v.slug}`))}"${v.url ? ' target="_blank" rel="noopener"' : ""} data-track="venture_click" data-track-target="${esc(v.slug)}">
        <figure class="ed-vc__f">${pic}</figure>
        <${h} class="ed-vc__t">${esc(v.name)}<span class="ed-vc__go" aria-hidden="true">${v.url ? ARROW.out : ARROW.next}</span>${v.url ? '<span class="ed-vh"> (opens their site)</span>' : ""}</${h}>
        ${v.kind ? `<p class="ed-vc__k">${esc(v.kind)}</p>` : ""}
        <p class="ed-vc__s">${tail(v.line)}</p>
      </a>
    </li>`;
    })
    .join("")}</ul>`;
}

function ventureRows(L, ventures, { h = "h3" } = {}) {
  return `<ul class="ed-vent">${ventures
    .map(
      (v) => `<li class="ed-vent__item" id="${esc(v.slug)}" data-reveal>
      <span class="ed-vent__k" aria-hidden="true"></span>
      <${h} class="ed-vent__name">${esc(v.name)}</${h}>
      <p class="ed-vent__line">${esc(v.line)}</p>
      ${v.url ? `<a class="ed-link" href="${esc(v.url)}" target="_blank" rel="noopener" data-track="venture_click" data-track-target="${esc(v.slug)}">Visit<span class="ed-vh"> ${esc(v.name)}</span>${ARROW.out}</a>` : ""}
    </li>`
    )
    .join("")}</ul>`;
}

// A book is an object: its photo or a typeset cover, in a framed panel.
const cover = (b, { eager = false } = {}) =>
  b.cover
    ? `<span class="ed-cover ed-cover--photo"><img src="${esc(b.cover)}" alt="${esc(b.title)}, the book" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></span>`
    : `<span class="ed-cover ed-cover--type" role="img" aria-label="${esc(b.title)} book cover"><span class="ed-cover__t">${esc(b.title)}</span>${b.subtitle ? `<span class="ed-cover__s">${esc(b.subtitle)}</span>` : ""}<span class="ed-cover__a">Bolutife Awakan</span></span>`;

function bookFeature(L, b, { h = "h3" } = {}) {
  return `<article class="ed-bookf" aria-label="${esc(b.title)}, a book" data-reveal>
    <a class="ed-bookf__a" href="${b.storeUrl ? esc(b.storeUrl) : L(b.path)}"${b.storeUrl ? ' target="_blank" rel="noopener"' : ""} data-track="book_click" data-track-target="${esc(b.slug)}">
      <span class="ed-bookf__obj">${cover(b)}</span>
      <span class="ed-bookf__text">
        <span class="ed-bookf__k">${br(b.byline)}${b.available === false ? br("Coming soon") : ""}</span>
        <${h} class="ed-bookf__t">${esc(b.title)}</${h}>
        <span class="ed-bookf__s">${esc(b.line)}</span>
        <span class="ed-link">${esc(b.cta)}</span>
      </span>
    </a>
  </article>`;
}

// Speaking and books as picture cards, on the same grid as the Work page.
function bookCard(L, b, { h = "h3" } = {}) {
  const ext = !!b.storeUrl;
  return `<li class="ed-grid__item" data-reveal>
    <a href="${ext ? esc(b.storeUrl) : L(b.path)}"${ext ? ' target="_blank" rel="noopener"' : ""} data-track="book_click" data-track-target="${esc(b.slug)}">
      <figure class="ed-grid__book">${cover(b)}</figure>
      ${b.available === false ? `<span class="ed-grid__meta">${br("Coming soon")}</span>` : ""}
      <${h} class="ed-grid__t">${esc(b.title)}</${h}>
      <span class="ed-grid__s">${tail(b.line)}</span>
      ${cardGo(ext ? "Get the book" : "About the book", ext)}
    </a>
  </li>`;
}

function speakingCard(m, L, { h = "h3" } = {}) {
  const s = m.speaking;
  return `<li class="ed-grid__item" data-reveal>
    <a href="${L("/thoughts#speaking")}" data-track="speaking_cta" data-track-target="home">
      <figure>${s.image ? img(s.image, { width: 1400, alt: "Bolutife speaking on stage" }) : photo("arch-white", { sizes: "(max-width: 800px) 92vw, 48vw", pos: "50% 30%" })}</figure>
      <${h} class="ed-grid__t">Talks and workshops</${h}>
      <span class="ed-grid__s">${tail(s.promise)}</span>
      ${cardGo("See talks")}
    </a>
  </li>`;
}

const thoughtPath = (n) => (n.path ? n.path.replace(/^\/writing\//, "/thoughts/") : null);

// Note topics are grouped into a few broad ones so the filter stays on one line.
const TAG_GROUPS = [
  ["Brand", ["brand identity", "brand strategy", "brand systems", "branding"]],
  ["Leadership", ["design leadership", "leadership", "teams"]],
  ["Strategy", ["strategy", "product & experience"]],
  ["Creativity", ["creativity", "design"]],
  ["Purpose", ["purpose", "community", "healthcare"]],
];
const tagGroups = (tags = []) => [...new Set(tags.map((t) => (TAG_GROUPS.find(([, l]) => l.includes(String(t).toLowerCase())) || [t])[0]))];
function noteRows(L, notes, { limit, h = "h3" } = {}) {
  const list = limit ? notes.slice(0, limit) : notes;
  return rows(
    list.map((n) => ({
      href: thoughtPath(n) ? L(thoughtPath(n)) : n.href || L("/thoughts"),
      ext: !thoughtPath(n) && /^https?:/.test(n.href || ""),
      t: n.title,
      s: n.summary || "",
      go: "Read",
      tags: tagGroups(n.tags || []),
      preview: previewSrc(n.thumbnail) || (n.photo ? photoSrc(n.photo) : ""),
    })),
    { h, cls: "ed-rows--notes" }
  );
}

// Inline photo chips inside a sentence. Decorative; the sentence reads whole.
const chip = (slug, grow = false) => `<span class="ed-chip"${grow ? " data-grow" : ""} aria-hidden="true">${photo(slug, { sizes: "160px", alt: "" })}</span>`;

// The desk: one card per interest. Open a card and the others make room, so
// the things she loves in that interest can be explored.
const NOTE_TONES = ["green", "red", "gold", "violet", "sky"];
const keyOf = (t) => t.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");

// What each interest opens into: a lookbook, a playlist that plays, a shelf of
// real covers, cinema tickets, and a wall of moments.
const ph = (i) => (i.ph ? " is-ph" : "");
// Book spines, each set from photographs of the printed book: colour, type, reading direction
// (top to bottom, as on English-language spines), order of title and author, and the
// publisher's mark. Widths and heights follow the books' real proportions on the shelf.
const SWOOSH = `<svg class="sp__swoosh" viewBox="0 0 40 14" aria-hidden="true"><path d="M39 1.5C28 6.8 13.6 12.5 7.6 12.9 3.4 13.2 1.2 11.4 2 8.4c.4-1.6 1.6-3.4 3.3-5.2-.8 2.4-.5 4.3 1.6 4.6 3 .4 14.3-2.9 32.1-6.3z" fill="#f05a28"/></svg>`;
const PLANE = `<svg class="sp__plane" viewBox="0 0 20 12" aria-hidden="true"><path d="M1 6.5 19 1l-6 10-3.2-3.6z" fill="#e2412f"/><path d="M9.8 7.4 19 1 7.2 6.1z" fill="#b3271a"/></svg>`;
const SPINES = {
  "the-creative-act": { w: 38, h: 204, html: `<span class="sp__h sp__serif">The<br>Creative<br>Act</span><span class="sp__dot" aria-hidden="true"></span><span class="sp__h sp__serif">Rick<br>Rubin</span><span class="sp__mark sp__mark--bars" aria-hidden="true"></span>` },
  "uplifting-design": { w: 30, h: 192, html: `<span class="sp__v sp__geo">Uplifting <span class="sp__flip">D</span>esign</span><span class="sp__v sp__by">Dan Makoski</span>` },
  "worth-the-work": { w: 22, h: 186, html: `<span class="sp__v sp__wtw">Worth <span class="sp__the">the</span> Work</span><span class="sp__v sp__by">Bolutife Awakan</span>` },
  "the-culture-map": { w: 30, h: 196, html: `<span class="sp__v sp__geo">The Culture Map</span><span class="sp__map" aria-hidden="true"></span><span class="sp__v sp__by">Erin Meyer</span><span class="sp__mark sp__mark--box" aria-hidden="true"></span>` },
  "becoming": { w: 44, h: 206, html: `<span class="sp__v sp__thin">Becoming &mdash; Michelle Obama</span><span class="sp__h sp__pub">Crown</span>` },
  "show-your-work": { w: 20, h: 158, html: `<span class="sp__v sp__hand">Show Your Work!</span><span class="sp__v sp__hand sp__by">Austin Kleon</span>` },
  "radical-candor": { w: 30, h: 198, html: `<span class="sp__v sp__marker">Radical Candor</span><span class="sp__v sp__cond">Kim Scott</span><span class="sp__mark sp__mark--pan" aria-hidden="true"></span>` },
  "good-strategy-bad-strategy": { w: 34, h: 202, html: `<span class="sp__h sp__din sp__rum">Richard P.<br>Rumelt</span><span class="sp__gs"><span class="sp__v sp__din">Good Strategy</span></span><span class="sp__bs"><span class="sp__v sp__din">Bad Strategy</span><span class="sp__mark sp__mark--crown" aria-hidden="true"></span></span>` },
  "shoe-dog": { w: 38, h: 204, html: `<span class="sp__v sp__heavy sp__gold">Phil Knight</span>${SWOOSH}<span class="sp__v sp__heavy">Shoe Dog</span><span class="sp__mark sp__mark--lamp" aria-hidden="true"></span>` },
  "the-making-of-a-manager": { w: 30, h: 200, html: `<span class="sp__v sp__futura">The Making of a Manager</span>${PLANE}<span class="sp__v sp__futura sp__by">Julie Zhuo</span>` },
  "start-with-why": { w: 28, h: 194, html: `<span class="sp__v sp__heavy">Start With Why</span><span class="sp__v sp__by sp__serifsm">Simon Sinek</span><span class="sp__mark sp__mark--penguin" aria-hidden="true"></span>` },
};

function world(x) {
  const items = x.items || [];
  switch (x.format) {
    case "lookbook": {
      // Fashion as a contact sheet of outfits from different days and shoots, unlabelled.
      // Choosing one brings it up large in the picture on the left (or,
      // on a phone, in the frame above the sheet).
      const g = x.gallery || [];
      return `<div class="ed-looks" data-looks>
        <figure class="ed-looks__main" aria-hidden="true">${g[0] ? photo(g[0], { sizes: "92vw" }) : ""}</figure>
        <ol class="ed-looks__sheet">${g.map((slug, n) => `<li><button type="button" class="ed-looks__b${n ? "" : " is-on"}" aria-pressed="${n ? "false" : "true"}" aria-label="Show this outfit large">
          <span class="ed-looks__f">${photo(slug, { sizes: "(max-width: 800px) 30vw, 150px" })}</span>
          <template>${photo(slug, { sizes: "(max-width: 800px) 92vw, 38vw" })}</template>
        </button></li>`).join("")}</ol>
      </div>`;
    }
    case "playlist":
      return `<ol class="ed-play" data-playlist>${items
        .map(
          (i) => `<li>
          <button type="button" class="ed-play__row" data-preview="${esc(i.preview || "")}" aria-label="Play a preview of ${esc(i.title)} by ${esc(i.by)}">
            <span class="ed-play__art"><img src="${esc(i.art)}" alt="" loading="lazy" decoding="async"></span>
            <span class="ed-play__t">${esc(i.title)}</span>
            <span class="ed-play__by">${esc(i.by)}${i.album ? `, ${esc(i.album)}` : ""}</span>
            <span class="ed-play__state" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
          ${i.note ? `<span class="ed-play__tag">${esc(i.note)}</span>` : ""}
          ${i.url ? `<a class="ed-play__go" href="${esc(i.url)}" target="_blank" rel="noopener">Listen${ARROW.out}</a>` : ""}
        </li>`
        )
        .join("")}</ol>
        <p class="ed-dp__fine">Tap a song for a 30-second preview.</p>`;
    case "shelf": {
      // Real covers, and each spine set the way the printed book's spine is: its own colours,
      // type, order and publisher mark, taken from photographs of the books. Hovering (or
      // focusing) a book turns it to face you. One shelf, filled end to end.
      const book = (i) => {
        const key = keyOf(i.title), sp = SPINES[key];
        return `<li class="ed-book${i.now ? " is-now" : ""}" style="--w:${sp ? sp.w : i.w || 32}px;--h:${sp ? sp.h : 196}px">
          <a href="${esc(i.url || "#")}" target="_blank" rel="noopener" aria-label="${esc(i.title)} by ${esc(i.by)}${i.now ? ", currently reading" : ""}">
            <span class="ed-book__3d">
              <span class="ed-book__spine sp sp--${key}" aria-hidden="true">${sp ? sp.html : `<span class="sp__v">${esc(i.title)}</span>`}</span>
              <span class="ed-book__cover"><img src="${esc(i.cover)}" alt="" loading="lazy" decoding="async"></span>
            </span>
          </a>
          <span class="ed-book__cap"><b>${esc(i.title)}</b> ${esc(i.by)}${i.now ? ` <em>Reading now</em>` : ""}</span>
        </li>`;
      };
      return `<div class="ed-shelves"><ul class="ed-shelf">${items.map(book).join("")}</ul></div>`;
    }
    case "posters":
      // Films as a cinema's letterboard; pointing at a title puts its title card on the screen beside it.
      return `<div class="ed-board" data-board>
        <div class="ed-board__face">
          <p class="ed-board__k" aria-hidden="true">Now showing</p>
          <ul class="ed-board__rows">${items.map((i, n) => `<li><button type="button" class="ed-board__r${n ? "" : " is-on"}" data-i="${n}" data-title="${esc(i.title)}" data-by="${esc(i.by)}" data-year="${esc(i.year)}" data-tc="${FILM_TONES[n % FILM_TONES.length]}" aria-pressed="${n ? "false" : "true"}"><span class="ed-board__t">${esc(i.title)}</span><span class="ed-board__y">${esc(i.year)}</span></button></li>`).join("")}</ul>
        </div>
      </div>`;
    case "sports":
      return `<ul class="ed-sports">${items.map((i) => `<li><span class="ed-sports__f"><img src="${esc(i.image)}" alt="${esc(i.alt || "")}" loading="lazy" decoding="async"></span><span class="ed-sports__t">${esc(i.title)}</span></li>`).join("")}</ul>`;
    case "moments":
      return `<ul class="ed-moments">${items.map((i) => `<li><span class="ed-moments__f"><img src="${esc(i.image)}" alt="${esc(i.alt || "")}" loading="lazy" decoding="async"></span></li>`).join("")}</ul>`;
    default:
      return items.length ? `<ul class="ed-dp__kinds">${items.map((k) => `<li class="${ph(k)}"><span class="ed-dp__k">${esc(k.title)}</span>${k.note ? `<span class="ed-dp__n">${esc(k.note)}</span>` : ""}</li>`).join("")}</ul>` : "";
  }
}

function desk(items) {
  let n = 0;
  const cards = items
    .map((x, i) => {
      const key = keyOf(x.title);
      const face = x.photo
        ? photo(x.photo, { sizes: "(max-width: 800px) 45vw, 24vw", alt: "" })
        : x.image
        ? `<img src="${esc(x.image)}" alt="" loading="lazy" decoding="async">`
        : `<span class="ed-memo ed-memo--${NOTE_TONES[n++ % NOTE_TONES.length]}"><span class="ed-memo__t">${esc(x.title)}</span></span>`;
      return `<figure class="ed-desk__p ed-desk__p--${i + 1}" data-drag data-interest="${key}" tabindex="0" role="button" aria-label="Explore ${esc(x.title)}" aria-expanded="false">${face}<figcaption>${br(x.title)}</figcaption></figure>`;
    })
    .join("");
  const panels = items.map((x) => `<section class="ed-dp ed-dp--${esc(x.format || "list")}" data-for="${keyOf(x.title)}" hidden>
        <h3 class="ed-dp__t">${esc(x.title)}</h3>
        ${x.body ? `<p class="ed-dp__s">${esc(x.body)}</p>` : ""}
        ${world(x)}
        <button type="button" class="ed-dp__close">Back to the desk</button>
      </section>`).join("");
  return `<div class="ed-desk" data-desk>${cards}<div class="ed-desk__panel" aria-live="polite">${panels}</div></div>`;
}

// Kind words: quotes from clients and teams, with a face beside each name.
const kindWords = (list = []) =>
  list.length
    ? `<section class="ed-sec ed-says" aria-labelledby="h-say">
    ${secHead("Kind words", { id: "h-say" })}
    <div class="ed-says__list">${list.map((t) => `<figure class="ed-say" data-reveal><blockquote><p>${tail(t.quote)}</p></blockquote><figcaption>${t.avatar ? `<span class="ed-say__av">${img(t.avatar, { width: 160, alt: "" })}</span>` : `<span class="ed-say__av ed-say__av--i" aria-hidden="true">${esc(String(t.name || "").split(" ").map((w) => w[0]).slice(0, 2).join(""))}</span>`}<span><b>${esc(t.name)}</b>${br(t.role)}</span></figcaption></figure>`).join("")}</div>
  </section>`
    : "";

// On the side: the interests as one large list. Pointing at one floods the section with it
// (its picture large on the right, a blurred wash of it behind everything); choosing one opens
// its little world in a drawer underneath.
function sideCount(x) {
  const n = (x.format === "lookbook" ? (x.gallery || []).length : (x.items || []).length) || 0;
  return n ? String(n) : "";
}
function sidePic(x, { sizes = "(max-width: 800px) 1px, 40vw", alt = "" } = {}) {
  if (x.preview) return `<picture><source type="image/webp" srcset="${esc(x.preview)}-640.webp 640w, ${esc(x.preview)}-1280.webp 1280w" sizes="${sizes}"><img src="${esc(x.preview)}-1280.jpg" alt="${esc(alt)}" loading="lazy" decoding="async"></picture>`;
  if (x.format === "posters" && (x.items || []).length) return titleCard(x.items[0]);
  if (x.photo) return photo(x.photo, { sizes, alt });
  if (x.image) return `<img src="${esc(x.image)}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
  return "";
}

// Films: each one shown as its title card on a dark screen, the way a film opens.
// Films: a film-leader card (the countdown circle at the head of a reel) in the film's own
// colour, with its year inside the circle and its title as the credit. No studio art, and no
// photos of her: hovering a film in the list changes the colour, year and credit.
const FILM_TONES = ["#5b3a1e", "#5a1c1c", "#1c3354", "#1d4744", "#3e2a55"];
const titleCard = (f, n = 0) => `<span class="ed-tc ed-tc--leader" data-titlecard style="--tc:${FILM_TONES[n % FILM_TONES.length]}"><span class="ed-tc__leader" aria-hidden="true"><span class="ed-tc__num">${esc(String(f.year || "").slice(-2))}</span></span><span class="ed-tc__in"><span class="ed-tc__t">${esc(f.title)}</span><span class="ed-tc__by">A film by ${esc(f.by)}</span><span class="ed-tc__y">${esc(f.year)}</span></span></span>`;

function sideSection(m, L, { h = "h2", link = false, id = "" } = {}) {
  const items = m.side.interests;
  // The picture stands on the left and stays with you; the interests run down the right, and
  // each one opens its little world directly beneath its own name.
  const list = items
    .map((x, i) => {
      const key = keyOf(x.title), n = sideCount(x);
      return `<li class="ed-om__item">
        <button type="button" class="ed-om__b${i ? "" : " is-hot"}" data-interest="${key}" data-i="${i}" aria-expanded="false" aria-controls="dp-${key}">
          <span class="ed-om__t">${n ? (() => { const w = String(x.title).split(" "); const last = w.pop(); return `${esc(w.join(" "))}${w.length ? " " : ""}<span class="ed-nobr">${esc(last)}<sup>${esc(n)}</sup></span>`; })() : esc(x.title)}</span>
          <span class="ed-om__plus" aria-hidden="true"></span>
        </button>
        <section class="ed-dp ed-dp--${esc(x.format || "list")}" id="dp-${key}" data-for="${key}" aria-label="${esc(x.title)}" inert>
          <div class="ed-dp__in">
            <div class="ed-dp__world">${world(x)}</div>
          </div>
        </section>
      </li>`;
    })
    .join("");
  const stage = items.map((x, i) => `<figure class="ed-om__shot${i ? "" : " is-on"}" data-i="${i}"><div class="ed-om__pic">${sidePic(x, { sizes: "(max-width: 800px) 1px, 38vw", alt: x.previewAlt || x.imageAlt || "" })}</div></figure>`).join("");
  const wash = items.map((x, i) => `<span class="ed-om__wash${i ? "" : " is-on"}" data-i="${i}">${x.preview ? `<img src="${esc(x.preview)}-640.jpg" alt="" loading="lazy" decoding="async">` : x.photo ? photo(x.photo, { sizes: "320px", alt: "" }) : x.image ? `<img src="${esc(x.image)}" alt="" loading="lazy" decoding="async">` : ""}</span>`).join("");
  return `<section class="ed-side ed-side--menu ed-side--duo"${id ? ` id="${id}"` : ""} aria-labelledby="h-side" data-offmenu>
  <div class="ed-om__bg" aria-hidden="true">${wash}</div>
  <div class="ed-side__top">
    <${h} class="ed-side__h" id="h-side"><span class="ed-fit ed-fit--left" style="--n:11"><span class="ed-fit__in">On the <span class="ed-side__l2"><span class="ed-side__w">side<span class="ed-sign ed-sign--side" aria-hidden="true">off duty</span></span></span></span></span></${h}>
    <div class="ed-side__aside"><p class="ed-side__line">${esc(m.side.intro)}</p>${link ? `<a class="ed-link" href="${L("/about#on-the-side")}">Life outside work</a>` : ""}</div>
  </div>
  <div class="ed-om">
    <div class="ed-om__stage" aria-hidden="true">${stage}</div>
    <ul class="ed-om__list">${list}</ul>
  </div>
</section>`;
}


function speakingBand(m, L, { h = "h2", eager = false, explore = true } = {}) {
  const s = m.speaking;
  return `<section class="ed-stage" id="speaking" aria-labelledby="h-stage">
  <figure class="ed-stage__img">${s.image ? img(s.image, { width: 2400, eager, alt: "Bolutife speaking on stage" }) : photo("colonnade", { sizes: "100vw", eager })}</figure>
  <div class="ed-stage__over">
    <${h} class="ed-stage__h" id="h-stage">${fit("Speaking", { cls: explore ? "" : "ed-fit--left" })}</${h}>
    <div class="ed-stage__cols">
      <p class="ed-stage__line">${esc(s.promise)}</p>
      <div><p class="ed-actions"><a class="ed-btn" href="${L("/contact?about=speaking")}" data-track="speaking_cta" data-track-target="${explore ? "home" : "thoughts"}">Invite me to speak</a>${explore ? `<a class="ed-btn ed-btn--line" href="${L("/thoughts#speaking")}">Explore talks</a>` : ""}</p></div>
    </div>
  </div>
</section>`;
}

/* ---------- pages ---------- */

function home(m, ctx) {
  const L = (p) => href(ctx, p);
  const p = m.person;
  const [p1, p2] = p.intro;
  // The intro tells its story as you scroll: words light up as they are read, and each
  // picture in the sentence takes over the big frame when its phrase is reached.
  const SANITY = "https://cdn.sanity.io/images/4t9br1cb/production/";
  const beats = {
    "brands,": { src: SANITY + "ef44be9613cbd006f3dba43c024947222e33593a-1368x1368.png?w=1368&auto=format&q=85", cap: "Make Music Lagos, identity" },
    "own.": { src: "/assets/talks/lilac-session-full.webp", cap: "A Lilac Africa session", pos: "50% 55%" },
  };
  const order = Object.keys(beats);
  const chipFor = (b, i) => `<span class="ed-chip" data-beat="${i}" aria-hidden="true">${b.photo ? photo(b.photo, { sizes: "160px", alt: "" }) : `<img src="${esc(b.src)}" alt="" loading="lazy" decoding="async">`}</span>`;
  let wi = 0;
  const storyText = (text) =>
    esc(text)
      .split(" ")
      .map((w) => {
        const i = wi++;
        const k = order.indexOf(w);
        if (k < 0) return `<span class="ed-w" data-w="${i}">${w}</span>`;
        const word = w.replace(/[.,]$/, ""), punct = w.slice(word.length);
        return `<span class="ed-nw"><span class="ed-w" data-w="${i}">${word}</span>&nbsp;${chipFor(beats[w], k)}${punct}</span>`;
      })
      // a short joining word never ends a line: it stays with the word after it
      .reduce((acc, h) => (acc.length && /data-w="\d+">(but|and|a|of|in|to|the|I)<\/span>$/.test(acc[acc.length - 1]) ? (acc[acc.length - 1] += "&nbsp;" + h, acc) : (acc.push(h), acc)), [])
      .join(" ");
  const intro1 = storyText(p1);
  const intro2 = storyText(p2);
  const stage = order
    .map((k, i) => {
      const b = beats[k];
      const pic = b.photo ? photo(b.photo, { sizes: "(max-width: 900px) 1px, 36vw", alt: "" }) : `<img src="${esc(b.src)}" alt="" loading="lazy" decoding="async"${b.pos ? ` style="object-position:${b.pos}"` : ""}>`;
      // a square piece of work is shown whole, on its own background colour, never cropped
      return `<figure class="ed-intro__shot${i ? "" : " is-on"}${b.whole ? " ed-intro__shot--whole" : ""}" data-beat="${i}"${b.whole ? ` style="background:${b.whole}"` : ""}>${pic}<figcaption>${esc(b.cap)}</figcaption></figure>`;
    })
    .join("");
  const [book] = m.books;
  const body = `
<section class="ed-hero" aria-labelledby="ed-hero-h">
  <figure class="ed-hero__photo">${photo("textile-dark", { sizes: "(max-width: 800px) 92vw, 44vw", eager: true })}<picture class="ed-hero__cut"><source type="image/webp" srcset="/assets/photos/textile-cutout-640.webp 640w, /assets/photos/textile-cutout-1280.webp 1280w, /assets/photos/textile-cutout-2000.webp 2000w" sizes="(max-width: 800px) 92vw, 44vw"><img src="/assets/photos/textile-cutout-1280.png" alt="" loading="lazy" decoding="async" width="2000" height="2483"></picture></figure>
  <div class="ed-hero__top">
    <p class="ed-hero__id">${p.identity.map((x, i, a) => `<span>${esc(x)}${i < a.length - 1 ? "," : ""}</span>`).join(" ")}</p>
  </div>
  <p class="ed-hero__head">${esc(p.headline)}</p>
  <h1 class="ed-hero__name" id="ed-hero-h"><span class="ed-fit ed-hero__first" style="--n:8"><span class="ed-fit__in">${[...p.first].map((ch, i, a) => `<span class="ed-ch ed-ch--${i < Math.ceil(a.length / 2) ? "l" : "r"}" style="--d:${i}">${esc(ch)}</span>`).join("")}</span></span><span class="ed-hero__last">${esc(p.last)}</span></h1>
  <a class="ed-hero__scroll" href="#intro">${br("Scroll down")}<svg class="ed-hero__arrow" viewBox="0 0 10 14" aria-hidden="true"><path d="M5 1v11M1.5 8.5 5 12l3.5-3.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
</section>
${stripe("ed-stripe--hero")}

<section class="ed-intro ed-intro--story" id="intro" aria-label="Introduction" data-story>
  <div class="ed-intro__pin">
    <div class="ed-intro__text">
      <p class="ed-intro__p">${intro1}</p>
      <p class="ed-intro__p ed-intro__p--2">${intro2}</p>
      <p class="ed-intro__more"><a class="ed-link" href="${L("/about")}">More about me</a></p>
    </div>
    <div class="ed-intro__stage" aria-hidden="true">${stage}</div>
  </div>
</section>

<section class="ed-work" id="work" aria-labelledby="h-work">
  <h2 class="ed-work__h" id="h-work">${fit("Selected work", { split: true })}</h2>
  <p class="ed-work__links"><a class="ed-link" href="${L("/work")}">All work</a><a class="ed-link" href="${L("/experiments")}">Experiments</a></p>
  ${stack(L, m.work.featured, m.work.summaries)}
</section>

<section class="ed-practice" aria-labelledby="h-practice">
  ${secHead("What I do", { id: "h-practice" })}
  ${practiceCards(L, m)}
</section>

<section class="ed-ventures" aria-labelledby="h-ventures">
  ${secHead("Things I'm building", { id: "h-ventures" })}
  ${ventureCards(L, m.ventures)}
</section>

<section class="ed-writing" aria-labelledby="h-writing">
  ${secHead("Thoughts", { id: "h-writing" })}
  <ul class="ed-grid ed-grid--pair">${speakingCard(m, L)}${bookCard(L, book)}</ul>
  <h3 class="ed-sub">Notes</h3>
  ${noteRows(L, m.writing.notes, { limit: 3 })}
  <p class="ed-more-row"><a class="ed-link" href="${L("/thoughts")}">All thoughts</a></p>
</section>

${sideSection(m, L)}`;
  return shell(m, ctx, { body, image: { url: "/assets/og/share-v2.jpg", w: 1200, h: 630, alt: "Bolutife Awakan, designer, design leader, founder" }, cls: "ed-has-hero" });
}

// The press kit, online and to download: her short bio (with a copy button), the headshots, each
// downloadable at full size, then the files. The same block on About and on Thoughts.
function pressKit(L, m, id) {
  const k = m.pressKit || {};
  const files = m.downloads || [];
  const dir = "/assets/press/headshots/";
  // Downloads sit at the foot of the bio column, level with the bottom of the headshots.
  const dl = files.length ? `<ul class="ed-press__dl">${files.map((d) => (d.file ? `<li><a class="ed-stack__go ed-card__go" href="${esc(d.file)}" download data-track="download" data-track-target="${esc(d.key)}">${esc(d.title)}${ARROW.down}</a></li>` : `<li><a class="ed-stack__go ed-card__go" href="${L(d.href)}">${esc(d.title)}${ARROW.out}</a></li>`)).join("")}</ul>` : "";
  return `<section class="ed-sec ed-press" id="${id}" aria-labelledby="h-${id}">
    ${secHead("Press kit", { id: `h-${id}` })}
    <div class="ed-press__grid">
      ${k.bio ? `<div class="ed-press__bio"><h3 class="ed-label ed-press__h">Short bio</h3><p data-bio>${esc(k.bio)}</p><button type="button" class="ed-btn ed-btn--line" data-copy-bio>Copy bio</button>${dl}</div>` : ""}
      ${k.shots && k.shots.length ? `<div class="ed-press__shots" data-reel><h3 class="ed-label ed-press__h">Headshots</h3><ul data-reel-track>${k.shots.map((h) => `<li><a href="${dir}bolutife-awakan-${esc(h.key)}.jpg" download data-track="download" data-track-target="headshot-${esc(h.key)}"><picture><source type="image/webp" srcset="${dir}${esc(h.key)}-640.webp"><img src="${dir}${esc(h.key)}-640.jpg" width="640" height="800" alt="${esc(h.alt)}" loading="lazy" decoding="async"></picture><span>Download</span></a></li>`).join("")}</ul><div class="ed-press__foot">${k.credit ? `<p class="ed-press__credit">${esc(k.credit)}</p>` : "<span></span>"}<span class="ed-reel__nav"><button type="button" class="ed-scroll-btn" data-reel-prev aria-label="Previous headshots" disabled><svg class="ed-ico" viewBox="0 0 14 10" aria-hidden="true"><path d="M13 5H1.5M5 1.5 1.5 5 5 8.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button type="button" class="ed-scroll-btn" data-reel-next aria-label="More headshots">${ARROW.next}</button></span></div></div>` : ""}
    </div>
  </section>`;
}

function about(m, ctx) {
  // The printed bone pass is the design; ?pass=1 still shows the earlier black one for reference.
  const passB = (ctx.query || {}).pass !== "1";
  const L = (p) => href(ctx, p);
  const a = m.about;
  // Her first two sentences set large; the rest of her words follow at reading size.
  const all = a.paragraphs.join("\n\n");
  const cut = all.split(/(?<=[.!?])\s+/);
  const lead = cut.slice(0, 2).join(" ");
  const rest = all.slice(lead.length).trim().split(/\n\n/).filter(Boolean);
  const s = m.side;
  const body = `<section class="ed-about-hero">
    <h1 class="ed-about-hero__h">${fit("About", { split: true })}</h1>
    <div class="ed-badge${passB ? " ed-badge--c" : ""}" data-badge>
      <span class="ed-badge__strap" aria-hidden="true"></span>
      <svg class="ed-badge__hook" viewBox="0 0 40 74" aria-hidden="true"><defs><linearGradient id="bdg-steel" x1="0" x2="1"><stop offset="0" stop-color="#5d5f63"/><stop offset=".35" stop-color="#e9ebee"/><stop offset=".55" stop-color="#9a9da3"/><stop offset="1" stop-color="#3b3d40"/></linearGradient></defs><rect x="9" y="0" width="22" height="13" rx="2" fill="url(#bdg-steel)"/><rect x="9" y="11" width="22" height="2" fill="#000" opacity=".35"/><rect x="16.5" y="13" width="7" height="9" rx="2" fill="url(#bdg-steel)"/><circle cx="20" cy="25" r="4.2" fill="none" stroke="url(#bdg-steel)" stroke-width="2.4"/><path d="M20 29.5 C 8 31, 6.5 44, 8.5 54 C 10.5 64, 15 71, 20 71 C 25 71, 29.5 64, 31.5 54 C 33.5 44, 32 31, 20 29.5 Z" fill="none" stroke="url(#bdg-steel)" stroke-width="2.6"/><rect x="28.6" y="38" width="5" height="11" rx="1.5" fill="url(#bdg-steel)"/></svg>
      <button type="button" class="ed-badge__card" data-badge-card aria-pressed="false" aria-label="${esc(`${m.person.first} ${m.person.last}, ${m.person.identity.join(", ")}. Turn the pass over`)}">
        <span class="ed-badge__shadow" aria-hidden="true"></span>
        <span class="ed-badge__slotfill" aria-hidden="true"></span>
${passB ? `
        <span class="ed-badge__face ed-badge__face--front">
          <span class="ed-badge__pic" aria-hidden="true"><picture><source type="image/webp" srcset="/assets/badge/pass-photo-640.webp 640w, /assets/badge/pass-photo-1200.webp 1200w" sizes="(max-width: 800px) 60vw, 24vw"><img src="/assets/badge/pass-photo-640.jpg" srcset="/assets/badge/pass-photo-640.jpg 640w, /assets/badge/pass-photo-1200.jpg 1200w" sizes="(max-width: 800px) 60vw, 24vw" width="1200" height="1500" alt="" fetchpriority="high"></picture></span>
          <span class="ed-badge__id2 ed-badge__id2--codes">
            <span class="ed-badge__nm"><span>${esc(m.person.first)}</span> <span>${esc(m.person.last)}</span></span>
            <span class="ed-badge__codes" title="Lagos, London"><span>LOS</span><span>LDN</span></span>
            <span class="ed-badge__role">${esc(m.person.identity.join(", "))}</span>
          </span>
          <span class="ed-badge__gloss" aria-hidden="true"></span>
          <span class="ed-badge__edge" aria-hidden="true"></span>
        </span>
` : `
        <span class="ed-badge__face ed-badge__face--front">
          <span class="ed-badge__waves" aria-hidden="true"></span>
          <span class="ed-badge__photo">${photo("textile-dark", { sizes: "(max-width: 800px) 60vw, 24vw", eager: true, alt: "", pos: "50% 18%" })}</span>
          <span class="ed-badge__top" aria-hidden="true"><span>All areas</span><span>2026</span></span>
          <span class="ed-badge__id">
            <span class="ed-badge__name"><span>${esc(m.person.first)}</span><span class="ed-badge__foil">${esc(m.person.last)}</span></span>
            <span class="ed-badge__roles">${esc(m.person.identity.join(", "))}</span>
          </span>
          <span class="ed-badge__foot" aria-hidden="true">
            <span class="ed-badge__city"><b>Lagos</b><span>6.52° N, 3.38° E</span></span>
            <span class="ed-badge__city"><b>London</b><span>51.51° N, 0.13° W</span></span>
            <span class="ed-badge__seal"></span>
          </span>
          <span class="ed-badge__laminate" aria-hidden="true"></span>
          <span class="ed-badge__edge" aria-hidden="true"></span>
        </span>
`}
        <span class="ed-badge__face ed-badge__face--back" aria-hidden="true">
          <span class="ed-badge__rosette"></span>
          <span class="ed-badge__note"><span>This pass belongs to</span><b>${esc(m.person.first)} ${esc(m.person.last)}</b><span>If you find it, please return it to bolutifeawakan.com</span></span>
          <span class="ed-badge__code"></span>
          <span class="ed-badge__edge"></span>
        </span>
      </button>
    </div>
  </section>

  <section class="ed-story" aria-label="My story">
    ${lead ? `<p class="ed-story__lead" data-reveal>${esc(lead)}</p>` : ""}
    <div class="ed-story__body" data-reveal>${rest.map((t) => `<p>${esc(t)}</p>`).join("")}</div>
    <figure class="ed-story__fla" data-reveal>${photo("fla-design-leaders", { sizes: "(max-width: 1100px) 92vw, 60vw" })}<figcaption>Graduating from the Design Leaders programme at Future London Academy, London. Photo credit: John Phillips for Getty Images</figcaption></figure>
    <figure class="ed-story__portrait" data-reveal>${photo("portrait-mono", { sizes: "(max-width: 1100px) 1px, 34vw", pos: "50% 30%" })}</figure>
  </section>

  <section class="ed-quote-big" aria-labelledby="h-belief" data-reveal>
    <h2 class="ed-label" id="h-belief">What I believe</h2>
    <blockquote><p>${esc(m.practice.belief).replace(/ (\S+)$/, "&nbsp;$1")}</p></blockquote>
  </section>

  <section class="ed-sec" aria-labelledby="h-path">
    ${secHead("My path", { id: "h-path" })}
    <div class="ed-path" data-path>
      <svg class="ed-path__svg" aria-hidden="true"><path class="ed-path__track"></path><path class="ed-path__line"></path></svg>
      <ol class="ed-path__stops">${a.path
        .map(
          (x, i) => `<li class="ed-path__stop ed-path__stop--${i % 2 ? "r" : "l"}">
          <span class="ed-path__dot" aria-hidden="true"></span>
          <div class="ed-path__card">
            <span class="ed-path__n">${esc(x.years)}</span>
            <h3 class="ed-path__when">${esc(x.when)}</h3>
            <p class="ed-path__text">${esc(x.text)}</p>
          </div>
        </li>`
        )
        .join("")}</ol>
    </div>
  </section>

  <section class="ed-sec ed-cv" aria-labelledby="h-exp">
    ${secHead("Experience", { id: "h-exp" })}
    <div class="ed-tabs" role="tablist" aria-label="Experience">
      ${[["roles", "Roles"], ["education", "Education"], ["recognition", "Recognition"], ["milestones", "Milestones"]]
        .map(([k, l], i) => `<button type="button" role="tab" id="tab-${k}" aria-controls="panel-${k}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}>${l}</button>`)
        .join("")}
    </div>
    ${[
      ["roles", (a.roles.length ? a.roles : a.experience).map((x) => ({ k: String(x.period || "").replace(/[()]/g, ""), t: x.role, s: [x.org, x.country].filter(Boolean).join(", ") }))],
      ["education", a.education.map((x) => ({ k: x.year, t: x.title, s: x.org }))],
      ["recognition", a.awards.map((x) => ({ k: x.year, t: x.title, s: x.org, preview: x.preview || (x.hoverImage ? `${x.hoverImage}${String(x.hoverImage).includes("?") ? "&" : "?"}w=720&auto=format` : "") }))],
      ["milestones", a.career.map((x) => ({ k: x.year, t: x.text, s: "" }))],
    ]
      .map(([k, items], i) => `<div class="ed-tabpanel" role="tabpanel" id="panel-${k}" aria-labelledby="tab-${k}"${i ? " hidden" : ""}>${rows(items, { cls: `ed-rows--cv${k === "milestones" ? " ed-rows--long" : ""}` })}</div>`)
      .join("")}
  </section>

  ${kindWords(a.testimonials)}

  ${sideSection(m, L, { link: false, id: "on-the-side" })}`;
  return shell(m, ctx, { title: "About", description: m.person.intro.join(" "), image: "photo:steps-seated", body });
}

function work(m, ctx) {
  const L = (p) => href(ctx, p);
  const shots = m.experiments.shots.map((x) => media(x.media)).filter(Boolean).slice(0, 8);
  const body = `${opener("Work")}
  <p class="ed-work__links ed-work__links--page"><a class="ed-link" href="#projects" aria-current="true">Case studies (${m.work.all.length})</a><a class="ed-link" href="${L("/experiments")}">Experiments${m.experiments.shots.length ? ` (${m.experiments.shots.length})` : ""}</a></p>
  <section class="ed-work ed-work--all" id="projects" aria-label="All projects">${stack(L, m.work.all, m.work.summaries)}</section>
  ${kindWords(m.about.testimonials)}`;
  return shell(m, ctx, { title: "Work", body });
}

// The story of a custom case: the same section heads and gallery grid as every other case study.
function customStory(custom, p) {
  const text = (s) => {
    const live = s.fromSanity && (p.sections || []).find((x) => x.heading === s.heading && x.body);
    return live ? paras(live.body) : s.body.map((t) => `<p>${t}</p>`).join("");
  };
  return `<div class="${custom.wrap}">${custom.sections
    .map(
      (s, i) => `<section class="ed-case__sec">
        <div class="ed-case__text" data-reveal><h2 class="ed-case__sh"><span class="ed-case__n">${i + 1}</span> ${esc(s.heading)}</h2><div class="ed-case__body">${text(s)}</div></div>
        ${s.gallery ? `<div class="ed-gallery gal">${s.gallery}</div>` : ""}
      </section>`
    )
    .join("")}</div>`;
}

function caseStudy(m, ctx) {
  const L = (p) => href(ctx, p);
  const p = ctx.project;
  const idx = m.work.all.findIndex((x) => x.slug === p.slug);
  const next = m.work.all[(idx + 1) % m.work.all.length];
  const gallery = (images = []) => {
    const items = (images || []).map(media).filter(Boolean);
    if (!items.length) return "";
    return `<div class="ed-gallery">${items.map((im) => `<figure class="ed-g ed-g--${im.size === "half" ? "half" : "full"}" data-reveal>${img(im, { width: im.size === "half" ? 1400 : 2400 })}</figure>`).join("")}</div>`;
  };
  const meta = [
    ["Client", p.client],
    ["Sector", p.services],
    ["Year", p.year],
    ["Scope", (p.tags || []).join(", ")],
  ].filter(([, v]) => v);
  const custom = CUSTOM_CASES[p.slug];
  const body = `<article class="ed-case">
    <header class="ed-case__head">
      <p class="ed-label">${backLink(L("/work"), "Back to Work")}</p>
      <h1 class="ed-case__t">${esc(p.title)}</h1>
      <p class="ed-case__s">${esc(p.summary)}</p>
      <dl class="ed-meta">${meta.map(([k, v]) => `<div><dt>${br(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    </header>
    ${(() => { const r = cardPic(p); return r ? `<figure class="ed-case__cover">${img(r, { width: 2400, eager: true, alt: p.title })}</figure>` : ""; })()}
    ${p.intro ? `<div class="ed-case__intro" data-reveal>${paras(p.intro)}</div>` : ""}
    ${custom ? customStory(custom, p) : (p.sections || [])
      .map(
        (s, i) => `<section class="ed-case__sec">
        ${s.heading || s.body ? `<div class="ed-case__text" data-reveal><h2 class="ed-case__sh"><span class="ed-case__n">${i + 1}</span> ${esc(s.heading || "")}</h2><div class="ed-case__body">${paras(s.body)}</div></div>` : ""}
        ${gallery(s.images)}
      </section>`
      )
      .join("")}
  </article>
  <section class="ed-next" aria-labelledby="h-next">
    <a href="${L(next.path)}">
      <span class="ed-label">Next project</span>
      <h2 class="ed-next__t" id="h-next">${esc(next.title)}</h2>
      <span class="ed-next__s">${esc(m.work.summaries[next.slug] || next.summary)}</span>
    </a>
  </section>`;
  return shell(m, ctx, { title: p.title, description: p.summary, image: p.cover || p.thumbnail, body, styles: custom?.styles, scripts: custom?.scripts });
}

// Hidden draft case studies (content/drafts): reached only by their address, never listed on Work,
// the home page, next-project links or the sitemap, and served noindex. The header, meta row, section
// text, next project and footer are the same markup as caseStudy(); the moving sections are the
// handoff's own markup, styled and driven by files under /assets/case/<slug>/.
function draftCase(m, ctx) {
  const L = (p) => href(ctx, p);
  const d = ctx.draft;
  const A = `/assets/case/${d.slug}/`;
  const V = "?v=10";
  const next = m.work.all.find((x) => x.slug === d.next) || m.work.all[0];
  const blocks = d.blocks
    .map((b) => {
      if (b.type === "intro") return `<div class="ed-case__intro" data-reveal><p>${b.html}</p></div>`;
      if (b.type === "text") return `</section><section class="ed-case__sec">
        <div class="ed-case__text" data-reveal><h2 class="ed-case__sh"><span class="ed-case__n">${b.n}</span> ${b.heading}</h2><div class="ed-case__body">${b.html}</div></div>`;
      return b.html;
    })
    .join("\n");
  const body = `<article class="ed-case tws">
    <header class="ed-case__head">
      <p class="ed-label">${backLink(L("/work"), "Back to Work")}</p>
      <h1 class="ed-case__t">${d.titleLines ? d.titleLines.map(esc).join("<br>") : esc(d.title)}</h1>
      <p class="ed-case__s">${esc(d.summary)}</p>
      <dl class="ed-meta">${d.meta.map(([k, v]) => `<div><dt>${br(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    </header>
    <section>${blocks}</section>
    <div class="tws-cred"><dl class="ed-meta">${d.credits.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>
    <button class="hold" type="button" aria-pressed="false">Pause motion</button>
  </article>
  ${next ? `<section class="ed-next" aria-labelledby="h-next">
    <a href="${L(next.path)}">
      <span class="ed-label">Next project</span>
      <h2 class="ed-next__t" id="h-next">${esc(next.title)}</h2>
      <span class="ed-next__s">${esc(m.work.summaries[next.slug] || next.summary)}</span>
    </a>
  </section>` : ""}`;
  const head = `<link rel="stylesheet" href="${A}tension.css${V}"><link rel="stylesheet" href="${A}tws.css${V}">\n`;
  const tail = `<script src="${A}words.js${V}"></script><script src="${A}tension.js${V}"></script><script src="${A}case.js${V}"></script>\n`;
  return shell(m, ctx, { title: d.title, description: d.summary, image: d.og, body, cls: "tws-page", head, tail });
}

function ventures(m, ctx) {
  const L = (p) => href(ctx, p);
  // The same stacked cards as Selected work on the home page: a photo, then one band.
  const cards = [
    ...m.ventures.map((v) => ({ id: v.slug, name: v.name, meta: [], line: v.line, image: v.image, href: v.url, ext: true, cta: v.cta, kind: v.kind })),
    { id: "mentoring", name: "Mentoring", meta: [], line: m.mentoring, image: { src: "/assets/photos/lawn-stand-1280.webp", alt: "Bolutife standing on a lawn", pos: "50% 28%" }, href: m.bookingUrl || L("/contact?about=mentoring"), ext: !!m.bookingUrl, cta: "Book a mentoring session" },
  ];
  const body = `${opener("Ventures")}
  <ol class="ed-stack ed-vstack">
  ${cards
    .map(
      (c, i) => `<li class="ed-stack__card" id="${esc(c.id)}">
      <a class="ed-stack__a" href="${esc(c.href)}"${c.ext ? ' target="_blank" rel="noopener"' : ""} data-track="venture_click" data-track-target="${esc(c.id)}">
        <figure class="ed-stack__img">${VENTURE_PICS[c.id] ? VENTURE_PICS[c.id](c, "100vw") : c.image ? `<img src="${esc(c.image.src)}" alt="${esc(c.image.alt)}"${i ? ' loading="lazy"' : ""} decoding="async" style="object-position:${esc(c.image.pos || "50% 50%")}">` : ""}</figure>
        <span class="ed-stack__band">
          ${c.kind ? `<span class="ed-stack__meta">${br(c.kind)}</span>` : ""}
          <h2 class="ed-stack__t">${esc(c.name)}</h2>
          <span class="ed-stack__s">${tail(c.line)}</span>
          <span class="ed-stack__go">${c.ext ? (c.id === "mentoring" ? `${esc(c.cta)}${ARROW.out}` : `Visit<span class="ed-vh"> ${esc(c.name)}</span>${ARROW.out}`) : `${esc(c.cta)}${ARROW.next}`}</span>
        </span>
      </a>
    </li>`
    )
    .join("")}
  </ol>`;
  return shell(m, ctx, { title: "Ventures", description: m.ventures.map((v) => `${v.name}: ${v.line}`).join(" "), body });
}

// Thoughts: speaking first, then the books, then the writing.
function writing(m, ctx) {
  const L = (p) => href(ctx, p);
  const s = m.speaking;
  const files = m.downloads;
  // Talks break the run of text after Topics: photo-led cards, then the venues on one line.
  const shots = (s.photos || []).filter((x) => media(x));
  const talkCards = s.talks
    .map(
      (t, i) => `<li class="ed-talk">
      <figure class="ed-talk__img">${t.image ? `<picture><source type="image/webp" srcset="${esc(t.image)}-640.webp 640w, ${esc(t.image)}-1200.webp 1200w" sizes="(max-width: 800px) 80vw, 31vw"><img src="${esc(t.image)}-1200.jpg" alt="" loading="lazy" decoding="async"></picture>` : shots.length ? img(shots[i % shots.length], { width: 1400, alt: "" }) : photo(["colonnade", "stairs-dark"][i % 2], { sizes: "(max-width: 800px) 92vw, 46vw", alt: "" })}</figure>
      <div class="ed-talk__body">
        <span class="ed-talk__k">${br(String(t.event || t.track || "Talk").replace(/,?\s*(?:[A-Z]{2,}\s+)?(?:19|20)\d{2}$/, ""))}</span>
        <h4 class="ed-talk__t">${esc(t.title)}</h4>
      </div>
    </li>`
    )
    .join("");
  // One system for the whole page: a section heading, then rows of the same size and rhythm.
  const body = `${opener("Thoughts", { sign: "out loud" })}
  <section class="ed-sec" id="writing" aria-labelledby="h-essays">
    ${secHead("Notes", { id: "h-essays" })}
    ${noteRows(L, m.writing.notes, { h: "h3", limit: NOTES_ON_THOUGHTS })}
    ${m.writing.notes.length > NOTES_ON_THOUGHTS ? `<p class="ed-actions ed-actions--pad"><a class="ed-btn ed-btn--line" href="${L("/thoughts/notes")}">All notes (${m.writing.notes.length})</a></p>` : ""}
  </section>
  <section class="ed-sec ed-speak" id="speaking" aria-labelledby="h-speak">
    ${secHead("Speaking", { id: "h-speak" })}
    <p class="ed-actions ed-actions--pad ed-speak__cta"><a class="ed-btn" href="${L("/contact?about=speaking")}" data-track="speaking_cta" data-track-target="thoughts">Invite me to speak</a><a class="ed-btn ed-btn--line" href="#press">Press kit</a></p>
    <div class="ed-talks-wrap">
      <ul class="ed-talks ed-talks--scroll" data-scroller>${talkCards}${m.pastTalks.map((t) => `<li class="ed-talk">
      <figure class="ed-talk__img"><img src="/assets/talks/${esc(t.img)}-full.webp" srcset="/assets/talks/${esc(t.img)}-640.webp 640w, /assets/talks/${esc(t.img)}-full.webp 1120w" sizes="(max-width: 800px) 80vw, 31vw" alt="Bolutife speaking at ${esc(t.event)}" loading="lazy" decoding="async"${t.pos ? ` style="object-position:${esc(t.pos)}"` : ""}></figure>
      <div class="ed-talk__body">
        <span class="ed-talk__k">${br(String(t.event).replace(/,?\s*(?:[A-Z]{2,}\s+)?(?:19|20)\d{2}$/, ""))}</span>
        <h4 class="ed-talk__t">${esc(t.title)}</h4>
      </div>
    </li>`).join("")}</ul>
      <div class="ed-scroll-btns"><button type="button" class="ed-scroll-btn" data-scroll="-1" aria-label="Previous talks"><svg viewBox="0 0 14 10" aria-hidden="true"><path d="M13 5H1.5M5 1.5 1.5 5 5 8.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button type="button" class="ed-scroll-btn" data-scroll="1" aria-label="More talks"><svg viewBox="0 0 14 10" aria-hidden="true"><path d="M1 5h11.5M9 1.5 12.5 5 9 8.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>
    </div>
    ${s.press.length ? `<p class="ed-actions ed-actions--pad ed-actions--gap">${s.press.map(([u, l]) => `<a class="ed-btn ed-btn--line" href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}${ARROW.out}</a>`).join("")}</p>` : ""}
    <h3 class="ed-label ed-label--pad ed-tops__h" id="h-topics">Topics I speak on</h3>
    ${topicIndex(L, s.tracks)}
  </section>
  ${m.press.length ? `<section class="ed-sec" id="in-the-press" aria-labelledby="h-inpress">
    ${secHead("In the press", { id: "h-inpress" })}
    ${rows(m.press.map((p) => ({ href: p.url, ext: true, k: p.pub, logo: `/assets/press/logos/${p.logo}.${p.ext || "png"}`, ar: p.ar, t: p.title, s: [p.kind, p.date].filter(Boolean).join(", "), go: p.url ? p.go || "Read" : "" })), { cls: "ed-rows--std ed-rows--press" })}
  </section>` : ""}

  ${pressKit(L, m, "press")}
  <section class="ed-sec" id="books" aria-labelledby="h-books">
    ${secHead("Books", { id: "h-books" })}
    <ul class="ed-grid ed-grid--pair">${m.books.map((b) => bookCard(L, b)).join("")}</ul>
  </section>
  ${signup(m, { title: "New thoughts by email", line: "Essays, books and resources when they're ready. Nothing else.", source: "thoughts" })}`;
  return shell(m, ctx, { title: "Thoughts", description: m.writing.intro, body });
}

// Thoughts shows the newest notes; the full list lives on its own page with a topic filter,
// so the page stays the same length however many notes there are.
const NOTES_ON_THOUGHTS = 4;
function notesPage(m, ctx) {
  const L = (p) => href(ctx, p);
  const notes = m.writing.notes;
  const used = new Set(notes.flatMap((n) => tagGroups(n.tags || [])));
  const tags = [...TAG_GROUPS.map(([g]) => g).filter((g) => used.has(g)), ...[...used].filter((g) => !TAG_GROUPS.some(([x]) => x === g)).sort()];
  const body = `<p class="ed-label ed-label--pad ed-label--top">${backLink(L("/thoughts"), "Back to Thoughts")}</p>
  ${opener("Notes", { count: notes.length })}
  <section class="ed-sec ed-sec--tight" aria-label="All notes" data-filterable>
    ${tags.length > 1 ? `<div class="ed-filter" role="group" aria-label="Filter by topic"><button type="button" class="ed-filter__b" aria-pressed="true" data-tag="">All</button>${tags.map((t) => `<button type="button" class="ed-filter__b" aria-pressed="false" data-tag="${esc(t)}">${esc(t)}</button>`).join("")}</div>` : ""}
    ${noteRows(L, notes, { h: "h2" })}
  </section>`;
  return shell(m, ctx, { title: "Notes", body });
}

function article(m, ctx) {
  const L = (p) => href(ctx, p);
  const n = ctx.note;
  const list = m.writing.notes.filter((x) => x.internal);
  const i = list.findIndex((x) => x.slug === n.slug);
  const next = list.length > 1 ? list[(i + 1) % list.length] : null;
  const body = `<article class="ed-article">
    <header class="ed-article__head">
      <p class="ed-label">${backLink(L("/thoughts/notes"), "Back to Notes")}</p>
      <h1 class="ed-article__t">${esc(n.title)}</h1>
      ${n.intro ? `<p class="ed-article__s">${esc(n.intro)}</p>` : n.summary ? `<p class="ed-article__s">${esc(n.summary)}</p>` : ""}
      <div class="ed-article__by"><span>By Bolutife Awakan</span></div>
    </header>
    ${media(n.thumbnail) ? `<figure class="ed-article__cover">${img(n.thumbnail, { width: 2400, eager: true, alt: "" })}</figure>` : ""}
    <div class="ed-read">
      ${(n.sections || [])
        .map(
          (s) => `${s.heading ? `<h2>${esc(s.heading)}</h2>` : ""}${paras(s.body)}
          ${s.pullQuote ? `<blockquote class="ed-pull"><p>${esc(s.pullQuote)}</p></blockquote>` : ""}
          ${media(s.image) ? `<figure class="ed-read__img">${img(s.image, { width: 1600, alt: s.image.alt || "" })}</figure>` : ""}`
        )
        .join("")}
      <p class="ed-read__end"><span class="ed-br">Bolutife Awakan</span><button class="ed-share" type="button" data-share>Copy link</button></p>
    </div>
  </article>
  ${next ? `<section class="ed-next" aria-labelledby="h-next"><a href="${L(thoughtPath(next))}"><span class="ed-label">Next thought</span><h2 class="ed-next__t ed-next__t--note" id="h-next">${esc(next.title)}</h2><span class="ed-next__s">${esc(next.summary || "")}</span></a></section>` : ""}`;
  return shell(m, ctx, { title: n.title, description: n.summary || n.title, image: n.thumbnail, body });
}

/* ---------- shop ---------- */

function shop(m, ctx) {
  const L = (p) => href(ctx, p);
  const body = `${opener("Shop")}
  <section class="ed-sec ed-sec--flush" aria-label="Books">
    ${m.books.map((b) => bookFeature(L, { ...b, line: b.editions ? `${b.subtitle} From ${lowest(b.editions)}.` : b.line }, { h: "h2" })).join("")}
  </section>
  <section class="ed-sec" aria-labelledby="h-more">
    <a class="ed-teaser" href="${esc(m.shop.storeUrl)}" target="_blank" rel="noopener" data-track="book_click" data-track-target="store" data-reveal>
      <span class="ed-teaser__k">${br("More resources")}</span>
      <h2 class="ed-teaser__t" id="h-more">The store</h2>
      <span class="ed-teaser__s">Guides, courses and consultations live in my online store.</span>
      <span class="ed-link">Visit the store</span>
    </a>
  </section>`;
  return shell(m, ctx, { title: "Shop", description: m.shop.intro, body });
}
const lowest = (eds) => eds.map((e) => e.price).sort((a, b) => parseFloat(a.replace(/[^\d.]/g, "")) - parseFloat(b.replace(/[^\d.]/g, "")))[0];

function book(m, ctx) {
  const L = (p) => href(ctx, p);
  const b = ctx.book;
  return b.slug === "worth-the-work" ? worthTheWork(m, ctx, L, b) : signature(m, ctx, L, b);
}

function bookHero(L, b, extra = "") {
  return `<section class="ed-bookhero">
    <p class="ed-label"><a href="${L("/thoughts#books")}">Books</a></p>
    <div class="ed-bookhero__grid">
      <div class="ed-bookhero__obj">${cover(b, { eager: true })}</div>
      <div class="ed-bookhero__text">
        <p class="ed-bookhero__by">${br("Book by Bolutife Awakan")}</p>
        <h1 class="ed-bookhero__t">${esc(b.title)}</h1>
        <p class="ed-bookhero__sub">${esc(b.subtitle)}</p>
        ${extra}
      </div>
    </div>
  </section>`;
}

function worthTheWork(m, ctx, L, b) {
  const learn = [
    ["Understand your costs", "Look beyond the visible deliverable and account for the time, resources, and expenses involved in delivering creative services."],
    ["Price with more clarity", "Understand how costs, margins, value, and business considerations influence what you charge."],
    ["Recognise bad revenue", "Learn to evaluate opportunities that may appear profitable but consume more resources than they're worth."],
    ["Make better business decisions", "Explore practical pricing situations that help you evaluate projects, negotiate scope, and make informed decisions."],
  ];
  const body = `${bookHero(L, b, `<p class="ed-actions"><a class="ed-btn" href="#editions" data-track="book_click" data-track-target="worth-the-work-get">Get Worth the Work</a></p><p class="ed-note">From ${esc(lowest(b.editions))}. Checkout and delivery are handled by Selar, my store.</p>`)}
  <section class="ed-copy" data-reveal>
    <p class="ed-copy__lead">You can be talented, consistently busy, and still struggle to make your creative work financially sustainable.</p>
    <p>I've seen how easily creatives can confuse having projects with making progress. We spend years improving our skills, building portfolios, and finding clients, but often give far less attention to understanding what our work costs, how to price it, or whether the opportunities we're accepting actually make business sense.</p>
    <p>I wrote Worth the Work to address that gap.</p>
  </section>
  <section class="ed-sec" aria-labelledby="h-inside">
    ${secHead("Inside the book", { id: "h-inside" })}
    ${rows(learn.map(([t, s]) => ({ t, s })), { cls: "ed-rows--md" })}
  </section>
  <section class="ed-sec" aria-labelledby="h-for">
    <h2 class="ed-label ed-label--pad" id="h-for">Who it's for</h2>
    <p class="ed-big-line" data-reveal>Designers, writers, photographers, illustrators, freelancers, and other independent creatives building a sustainable business around their skills.</p>
  </section>
  <section class="ed-quote-big" aria-label="Why I wrote it" data-reveal>
    <blockquote><p>I believe creative work deserves to be taken seriously as work.</p></blockquote>
    <div class="ed-quote-big__aside"><p>That means appreciating the craft, but also understanding the business that makes it possible to continue practising it.</p><p>You shouldn't have to choose between doing meaningful work and making a sustainable living from it.</p></div>
  </section>
  <section class="ed-sec" id="editions" aria-labelledby="h-editions">
    ${secHead("Get the book", { id: "h-editions" })}
    <ul class="ed-eds">${b.editions
      .map(
        (e) => `<li data-reveal><a class="ed-eds__a" href="${esc(e.url)}" target="_blank" rel="noopener" data-track="book_click" data-track-target="${esc(e.url.split("/").pop())}">
        <span class="ed-eds__t">${esc(e.title)}</span>
        <span class="ed-eds__d">${esc(e.detail)}</span>
        <span class="ed-eds__p">${esc(e.price)}</span>
        <span class="ed-eds__go">Buy on Selar</span>
      </a></li>`
      )
      .join("")}</ul>
    <p class="ed-note ed-note--pad">Prices are set in the store, which handles payment, delivery and your order confirmation.</p>
  </section>`;
  return shell(m, ctx, { title: "Worth the Work", description: b.subtitle, image: b.cover, body });
}

function signature(m, ctx, L, b) {
  const chapters = ["Embracing the Journey", "Who Am I?", "Understanding Branding", "Your Signature", "Becoming Your Brand", "How to Approach Branding Based on Personality", "Fine Details"];
  const body = `${bookHero(L, b, b.buyUrl ? `<p class="ed-actions"><a class="ed-btn" href="${esc(b.buyUrl)}" target="_blank" rel="noopener" data-track="book_click" data-track-target="signature-get">Get Signature${ARROW.out}</a></p><p class="ed-note">${esc(b.price || "")}. Checkout is handled by Paystack.</p>` : `<p class="ed-note">Signature is coming soon. Leave your email below and I'll let you know when it's out.</p>`)}
  <section class="ed-copy" data-reveal>
    <p class="ed-copy__lead">${esc(b.line)}</p>
    <p>Signature argues that a real personal brand begins with self-discovery, not with formulas. Without that self-knowledge, it's easy to end up keeping up a façade that never quite feels like you.</p>
    <p>The book moves from self-awareness and understanding what branding really is, to defining your purpose, values and ambitions, and then to expressing your brand with confidence.</p>
    <p>It's written for anyone building a personal brand: introverts and extroverts, multipotentialites, business owners, professionals, mums and creators.</p>
  </section>
  <section class="ed-sec" aria-labelledby="h-chapters">
    ${secHead("Chapters", { id: "h-chapters" })}
    ${rows(chapters.map((t, i) => ({ k: `Chapter ${i + 1}`, t })), { cls: "ed-rows--path" })}
  </section>
  ${b.buyUrl ? `<section class="ed-sec" aria-label="Get the book"><p class="ed-actions ed-actions--pad"><a class="ed-btn" href="${esc(b.buyUrl)}" target="_blank" rel="noopener" data-track="book_click" data-track-target="signature-get">Get Signature, ${esc(b.price || "")}${ARROW.out}</a></p></section>` : signup(m, { title: "Tell me when Signature is out", line: "One email when the book can be ordered.", source: "signature" })}`;
  return shell(m, ctx, { title: "Signature", description: b.line, image: b.cover, body });
}

const ABOUT = [
  ["project", "A brand or creative project"],
  ["call", "Booking a call"],
  ["cv", "Requesting my CV"],
  ["leadership", "Design leadership"],
  ["speaking", "Speaking at an event"],
  ["other", "Something else"],
];

// What the message box suggests, by subject.
const HINTS = {
  project: "What you're building, where it is now, and when you'd like to start",
  call: "What you'd like to talk about, and a few times that suit you",
  cv: "Who you are and what the CV is for",
  leadership: "Your team, what's working, and where design could do more",
  speaking: "The event, the date, the audience, and what you'd like me to speak on",
  mentoring: "Where you are in your career and what you'd like help with",
  other: "What's on your mind",
};

function contact(m, ctx) {
  const p = m.person;
  const about = ABOUT.some(([k]) => k === ctx.query.about) ? ctx.query.about : "project";
  const body = `${opener("Say hello")}
  <section class="ed-contact">
    <form class="ed-form ed-form--simple" data-mailto="${esc(p.email)}" data-hints="${esc(JSON.stringify(HINTS))}">
      <label class="ed-field"><span>What's it about?</span>
        <span class="ed-select"><select name="about">${ABOUT.map(([k, l]) => `<option value="${k}"${k === about ? " selected" : ""}>${esc(l)}</option>`).join("")}</select></span>
      </label>
      <div class="ed-form__pair">
        <label class="ed-field"><span>Your name</span><input name="name" autocomplete="name" required></label>
        <label class="ed-field"><span>Your email</span><input name="email" type="email" autocomplete="email" required></label>
      </div>
      <label class="ed-field"><span>Message</span><textarea name="message" rows="6" required placeholder="${esc(HINTS[about] || HINTS.project)}"></textarea></label>
      <div class="ed-form__send">
        <button class="ed-btn" type="submit">Send a message</button>
      </div>
    </form>
    <aside class="ed-contact__aside">
      <figure>${photo("garden-sun", { sizes: "(max-width: 800px) 60vw, 26vw" })}</figure>
      <dl class="ed-meta ed-meta--stack">
        <div><dt>Email</dt><dd><a href="mailto:${esc(p.email)}">${esc(p.email)}</a></dd></div>
        <div><dt>Based in</dt><dd>${esc(p.base)}</dd></div>
        ${m.bookingUrl ? `<div><dt>Call</dt><dd><a href="${esc(m.bookingUrl)}" target="_blank" rel="noopener" data-track="call_click" data-track-target="contact">Book a call${ARROW.out}</a></dd></div>` : ""}
        <div><dt>Paid consultation</dt><dd><a href="https://selar.com/i775xl96wj" target="_blank" rel="noopener">Book a consultation${ARROW.out}</a></dd></div>
        <div><dt>Elsewhere</dt><dd>${p.socials.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}${ARROW.out}</a>`).join(", ")}</dd></div>
      </dl>
    </aside>
  </section>`;
  return shell(m, ctx, { title: "Contact", body });
}

function index(m, ctx) {
  const L = (p) => href(ctx, p);
  const items = contentIndex(m).map((i) => ({ ...i, path: i.path && i.path.replace(/^\/writing/, "/thoughts").replace(/^\/speaking/, "/thoughts").replace(/^\/on-the-side/, "/about"), type: i.type === "Writing" ? "Thoughts" : i.type }));
  const groups = [...new Set(items.map((i) => i.type))];
  const body = `${opener("Everything")}
  <section class="ed-sec ed-sec--flush"><div class="ed-index">${groups
    .map(
      (g) => `<div><h2 class="ed-label">${esc(g)}</h2><ul>${items
        .filter((i) => i.type === g)
        .map((i) => {
          const h = i.path ? L(i.path) : i.href;
          return `<li><a href="${esc(h || L("/"))}"${i.path ? "" : extAttrs(h)}>${esc(i.title)}</a>${i.meta && i.type !== "Thoughts" ? br(i.meta) : ""}</li>`;
        })
        .join("")}</ul></div>`
    )
    .join("")}</div></section>`;
  return shell(m, ctx, { title: "Everything", body });
}

function experiments(m, ctx) {
  const L = (p) => href(ctx, p);
  const x = m.experiments;
  const shots = x.shots.map((s) => ({ ...s, m: media(s.media) })).filter((s) => s.m);
  const cats = [...new Set(shots.map((s) => s.category).filter(Boolean))];
  const body = `<p class="ed-label ed-label--pad ed-label--top">${backLink(L("/work"), "Back to Work")}</p>
  ${opener("Experiments")}
  <section class="ed-sec ed-sec--flush ed-exp" aria-label="Experiments">
    ${cats.length > 1 ? `<div class="ed-filter" role="group" aria-label="Filter experiments"><button type="button" data-filter="" aria-pressed="true">All</button>${cats.map((c) => `<button type="button" data-filter="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join("")}</div>` : ""}
    ${shots.length
      ? `<ul class="ed-shots">${shots
          .map(
            (s, i) => `<li class="ed-shot" data-cat="${esc(s.category || "")}" data-reveal>
          <figure>${img(s.m, { width: 1600, alt: s.title || "" })}
            <figcaption><span class="ed-shot__t">${esc(s.title || "")}</span>${s.category ? br(s.category) : ""}</figcaption>
          </figure>
        </li>`
          )
          .join("")}</ul>`
      : ""}
  </section>`;
  return shell(m, ctx, { title: "Experiments", description: x.intro, body });
}

function notFound(m, ctx) {
  const L = (p) => href(ctx, p);
  const body = `${opener("Lost", { line: "This page has moved or never existed. Everything else is a click away." })}
  <section class="ed-sec ed-sec--flush">${rows([...NAV, { path: "/contact", label: "Say hello" }].map((s) => ({ href: L(s.path), t: s.label })), { h: "h2", cls: "ed-rows--xl" })}</section>`;
  return shell(m, ctx, { title: "Not found", body });
}

// Speaking now lives on Thoughts and On the side on About; these keep old links working.
const speaking = (m, ctx) => writing(m, ctx);
const side = (m, ctx) => about(m, ctx);

const PAGES = { home, about, work, case: caseStudy, draftCase, ventures, speaking, writing, notes: notesPage, article, side, contact, index, experiments, shop, book, notFound };
export function render(key, m, ctx) {
  return (PAGES[key] || notFound)(m, ctx);
}
