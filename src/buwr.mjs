// Break Up With Renting: the free 6-month first-time buyer program (January to June 2027).
// Public page, thank-you page, and the password-protected members area (hub + Session 1 tools).
// Dates, links, videos and downloads come from src/buwr/content.json.
import fs from "node:fs";
import path from "node:path";
import { SITE } from "./content.mjs";
import { loginForm, loginScript } from "./protect.mjs";
import { siteForm, SITE_FORM_SCRIPT } from "./siteforms.mjs";
import { SURVEY } from "../worker/src/survey.js";

const DIR = path.join(path.dirname(new URL(import.meta.url).pathname), "buwr");
export const BUWR = JSON.parse(fs.readFileSync(path.join(DIR, "content.json"), "utf8"));
const BASE = "/break-up-with-renting";
const MEMBERS = BASE + "/members";
const ext = `target="_blank" rel="noopener"`;
const arrow = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>`;
const lock = `<svg class="lock" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>`;


const TOOLS = [
  { slug: "scorecard", file: "scorecard.html", title: "Mortgage-Ready Scorecard", blurb: "Eight quick questions. Do it now, then again in June before graduation to see how far you've come." },
  { slug: "credit-decoder", file: "credit-decoder.html", title: "Credit Report Decoder", blurb: "Read your Equifax and TransUnion reports the way a lender does." },
  { slug: "budget", file: "budget.html", title: "Monthly Budget Tracker", blurb: "Planned vs actual, with student lines and a money-left-over check." },
  { slug: "debt-payoff", file: "debt-payoff.html", title: "Debt Payoff Planner", blurb: "Your debt-free date and the order to pay things off." },
];

// ---------- helpers ----------
const ytId = (url) => {
  if (!url) return null;
  const m = String(url).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{6,})/);
  return m ? m[1] : null;
};
const video = (url, title) => {
  const id = ytId(url);
  if (!id) return `<div class="video-slot"><span>Video coming soon</span></div>`;
  return `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${id}?rel=0" title="${title}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>`;
};
const people = (a) => `<div class="buwr-people">
  <figure><div class="portrait"><img src="${a("photos/robin.jpg")}" alt="Robin Bureyko" width="260" height="300"></div><figcaption><strong>Robin Bureyko</strong><span>Mortgage Professional</span></figcaption></figure>
  <figure><div class="portrait"><img src="${a("photos/sherri.jpg")}" alt="Sherri Bureyko" width="260" height="300"></div><figcaption><strong>Sherri Bureyko</strong><span>Mortgage Professional</span></figcaption></figure>
</div>`;
// Today in Calgary when the site is built (BUILD_DATE=YYYY-MM-DD overrides it for checking); the site rebuilds every morning
const TODAY = process.env.BUILD_DATE || new Intl.DateTimeFormat("en-CA", { timeZone: "America/Edmonton", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
// "Coming Tue Jan 19" (short weekday, short month, day), from a YYYY-MM-DD date
const comingLabel = (iso) =>
  "Coming " + new Date(iso + "T12:00:00Z").toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" }).replace(",", "");
// A Session 1 tip card. Everything is in the (encrypted) page; the browser decides what to show based on
// today's date in Calgary, so cards unlock on their own without a rebuild (see TIP_SCRIPT).
const tipCard = (tip, u, a) => `<article class="card tip-card" data-release="${tip.releaseDate}" data-video="${ytId(tip.videoUrl) || ""}" data-title="${tip.title.replace(/"/g, "&quot;")}" data-number="${tip.number}"${
  tip.page ? ` data-mp4="${a(tip.page.file)}" data-poster="${a(tip.page.poster)}" data-page="${u(tip.page.route)}"` : ""}>
  <span class="tip-num">Tip ${tip.number}</span>
  <h3>${tip.title}</h3>
  <p class="tip-coming">${comingLabel(tip.releaseDate)}</p>
  <div class="tip-body" hidden>
    <div class="tip-video-slot"></div>
    <ul class="tip-bullets">${tip.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
    <a class="btn btn-orange" href="${u(tip.toolLink)}">${tip.toolLabel} ${arrow}</a>
  </div>
</article>`;
const TIP_SCRIPT = `<script>
(() => {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Edmonton", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
  const showAll = new URLSearchParams(location.search).get("preview") === "all";
  document.querySelectorAll(".tip-card").forEach((card) => {
    if (!showAll && today < card.dataset.release) return; // not released yet: title and "Coming" label only
    card.classList.add("is-live");
    card.querySelector(".tip-coming").hidden = true;
    card.querySelector(".tip-body").hidden = false;
    const slot = card.querySelector(".tip-video-slot");
    if (card.dataset.mp4) {
      // On-site wide video (16:9), plus a link to the tip's own page with the week's steps
      slot.innerHTML = '<div class="tip-video-wide"><video controls playsinline preload="none"></video></div><a class="text-link tip-page-link"></a>';
      const v = slot.querySelector("video");
      v.poster = card.dataset.poster; v.src = card.dataset.mp4;
      v.setAttribute("aria-label", "Tip " + card.dataset.number + " video: " + card.dataset.title);
      const l = slot.querySelector(".tip-page-link");
      l.href = card.dataset.page; l.textContent = "Open Tip " + card.dataset.number + " with this week's steps →";
    } else if (card.dataset.video) {
      slot.innerHTML = '<div class="tip-video"><iframe loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>';
      const f = slot.querySelector("iframe");
      f.title = "Tip " + card.dataset.number + " video: " + card.dataset.title;
      f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(card.dataset.video) + "?rel=0&playsinline=1";
    } else {
      slot.innerHTML = '<div class="tip-video-soon"><span>Video coming soon</span></div>';
    }
  });
  if (showAll) { const n = document.getElementById("tipPreviewNote"); if (n) n.hidden = false; }
})();
</script>`;

// Member login: buttons, the panel on the public page, and the shared browser script
const loginOpts = (joinHref) => ({ joinHref, phone: SITE.robin.phone, tel: SITE.robin.tel });
const memberBtn = (u) => `<a class="btn btn-line" href="${u(BASE + "/login")}" data-member-login>Member login</a>`;
const loginKit = (u) => loginScript({ check: "__BUWR_LOGIN_CHECK__", membersUrl: u(MEMBERS + "/"), publicUrl: u(BASE + "/"), phone: SITE.robin.phone });
const loginSheet = () => `<dialog class="login-sheet" id="loginSheet" aria-labelledby="loginSheetTitle">
  <div class="sheet-inner">
    <button class="sheet-close" type="button" aria-label="Close">×</button>
    <h2 id="loginSheetTitle">Welcome back</h2>
    <p>Enter the members password from Robin's welcome email.</p>
    ${loginForm("sheetLogin", loginOpts("#join"))}
  </div>
</dialog>`;

// A program video stored on this site (plays inline on phones, never on its own). Vertical (9:16) unless wide.
const mp4 = (a, file, poster, wide = false) => `<video controls playsinline preload="metadata" poster="${a(poster)}" ${wide ? 'width="1280" height="720" class="wide"' : 'width="720" height="1280"'}>
      <source src="${a(file)}" type="video/mp4">
      Your browser can't play this video. <a href="${a(file)}">Download it here.</a>
    </video>`;

const backLink = (u) => `<a class="back-link" href="${u(MEMBERS + "/")}">← Back to members hub</a>`;

// The next live Q&A: the first one whose week hasn't ended yet (checked when the site is built)
// (null once every session Q&A is over; graduation is shown separately)
const buildDay = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Edmonton", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
const nextQA = () => BUWR.liveQA.find((q) => q.endsOn >= buildDay()) || null;
// "7:00–7:45 p.m.", or "11:30 a.m.–12:15 p.m." when it crosses noon
const timeRange = (a, b) => {
  if (!b) return fmtTime(a);
  const A = fmtTime(a), B = fmtTime(b);
  return A.slice(-4) === B.slice(-4) ? A.slice(0, -5) + "–" + B : A + "–" + B;
};
const eventWhen = (q) =>
  q.date && q.time
    ? `${fmtDay(q.date)}, ${timeRange(q.time, q.endTime)} (Calgary time)`
    : `${q.week ? "Week of " + q.week + ". " : ""}Exact day and time coming soon.`;
// An event's Zoom link: from its GitHub secret (named in the content file) so the passcode never sits in the public code
const zoomFor = (q) => (q && q.zoomSecret && process.env[q.zoomSecret]) || BUWR.zoomUrl || null;
const icsLink = (q) => {
  const zoom = zoomFor(q);
  if (!q.date || !q.time || !zoom) return "";
  const [h, m] = q.time.split(":").map(Number);
  const pad = (n) => String(n).padStart(2, "0");
  const start = `${q.date.replace(/-/g, "")}T${pad(h)}${pad(m)}00`;
  const [eh, em] = q.endTime ? q.endTime.split(":").map(Number) : [h + 1, m];
  const end = `${q.date.replace(/-/g, "")}T${pad(eh)}${pad(em)}00`;
  const ics = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Bureyko Mortgage Partners//Break Up With Renting//EN", "BEGIN:VEVENT",
    `UID:buwr-${q.session ? "qa-" + q.session : "graduation"}-${q.date}@bureykomortgages.ca`, `DTSTART;TZID=America/Edmonton:${start}`, `DTEND;TZID=America/Edmonton:${end}`,
    `SUMMARY:Break Up With Renting: ${q.label}`, `DESCRIPTION:Join on Zoom: ${zoom}`, `URL:${zoom}`, "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
  return `<a class="btn btn-line btn-sm" download="break-up-with-renting-${q.session ? "qa" : "graduation"}.ics" href="data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}">Add to calendar</a>`;
};
const fmtDay = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
const fmtTime = (t) => {
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "a.m." : "p.m."}`;
};

// Each tool keeps its own styles, scoped so they only apply inside the tool and can't clash with the site.
function scopeCss(css) {
  css = css.replace(/\/\*[\s\S]*?\*\//g, ""); // drop comments so they can't end up inside a selector
  css = css.replace(/:root\[data-theme="dark"\]\s*\{[^}]*\}/g, ""); // the claude.ai theme toggle doesn't exist here
  const scopeRules = (block) =>
    block.replace(/([^{}]+)\{([^{}]*)\}/g, (all, sel, body) => {
      const s = sel.split(",").map((x) => {
        x = x.trim();
        if (!x) return x;
        if (x === ":root" || x === "body" || x.startsWith(":root:not")) return ".tool";
        if (x === "*") return ".tool *";
        return ".tool " + x;
      });
      return s.join(", ") + " {" + body + "}";
    });
  let out = "";
  let i = 0;
  while (i < css.length) {
    const at = css.indexOf("@media", i);
    const end = at === -1 ? css.length : at;
    out += scopeRules(css.slice(i, end));
    if (at === -1) break;
    const open = css.indexOf("{", at);
    let depth = 1, j = open + 1;
    while (depth && j < css.length) { if (css[j] === "{") depth++; else if (css[j] === "}") depth--; j++; }
    out += css.slice(at, open) + "{" + scopeRules(css.slice(open + 1, j - 1)) + "}";
    i = j;
  }
  // Undo site styles that would otherwise leak into the tools' own classes, and use the site font
  return out + `
.tool { font-family: "Fira Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; border-radius: 14px; }
.tool .btn { white-space: normal; min-height: 0; transform: none; text-decoration: none; }
.tool .card { display: block; }
.tool .eyebrow::before { content: none; }
.tool .lead { font-size: inherit; max-width: 65ch; }
.tool p { margin: 0 0 10px; }
.tool .empty { border: 0; padding: 0; text-align: left; }
.tool [hidden] { display: none !important; }`;
}
// opts.publicMode: the public scorecard (same file as the members one): its own intro line, a block
// inserted under the results, and a flag the tool reads to drop the "which scorecard" question
function loadTool(file, opts = {}) {
  let html = fs.readFileSync(path.join(DIR, "tools", file), "utf8").replace(/__SEND_TO_ROBIN_URL__/g, BUWR.sendToRobinUrl);
  let css = "";
  html = html.replace(/<style>([\s\S]*?)<\/style>/g, (all, block) => { css += block + "\n"; return ""; });
  let flag = "";
  if (opts.publicMode) {
    const before = html;
    html = html.replace(/<p class="intro">[\s\S]*?<\/p>/, `<p class="intro">${opts.intro}</p>`).replace('<div id="s2rMount"></div>', opts.underResults + '<div id="s2rMount"></div>');
    if (html === before || !html.includes(opts.underResults)) throw new Error("Public scorecard: couldn't place the intro or the join block in " + file);
    flag = "<script>window.BWR_PUBLIC_SCORECARD = true;</script>\n";
  }
  return `<style>${scopeCss(css)}</style>\n${flag}<div class="tool">${html}</div>`;
}

// ---------- scorecard front door: deadline line, join block, "bring your person" ----------
const PREVIEW_BUILD = process.argv.includes("--preview");
// The honest deadline, from the content file (or the "full" message once the switch is on)
const crewLine = (withNextGroup) => {
  const f = BUWR.foundingCrew;
  if (f.full) return f.fullMessage;
  return `The Founding Crew is capped at ${f.cap}. Join before ${f.joinByLabel} to graduate with them in June.` + (withNextGroup && f.nextGroup ? ` The next group starts ${f.nextGroup}.` : "");
};
const SHARE_URL = "https://www.breakupwithrenting.ca/scorecard";
const SHARE_TEXT = "Took this 2-minute mortgage-ready quiz. See what you get: " + SHARE_URL;
// Phones get the built-in share sheet; elsewhere (or if it's not available) copy, text or email the link
const shareBlock = () => `<div class="share-person">
  <button class="sp-btn" type="button" data-share>Buying with someone? Send them the scorecard</button>
  <div class="sp-more" hidden>
    <button class="sp-link" type="button" data-copy>Copy the link</button>
    <a class="sp-link" href="sms:?&amp;body=${encodeURIComponent(SHARE_TEXT)}">Text it</a>
    <a class="sp-link" href="mailto:?subject=${encodeURIComponent("A 2-minute mortgage-ready quiz")}&amp;body=${encodeURIComponent(SHARE_TEXT)}">Email it</a>
    <span class="sp-msg" role="status" aria-live="polite"></span>
  </div>
</div>`;
const SHARE_SCRIPT = `<script>
(() => {
  const TEXT = ${JSON.stringify(SHARE_TEXT)}, LINK = ${JSON.stringify(SHARE_URL)};
  document.querySelectorAll(".share-person").forEach((box) => {
    const more = box.querySelector(".sp-more"), msg = box.querySelector(".sp-msg");
    box.querySelector("[data-share]").addEventListener("click", async () => {
      if (navigator.share && matchMedia("(pointer: coarse)").matches) {
        try { await navigator.share({ text: TEXT }); return; } catch (e) { if (e && e.name === "AbortError") return; }
      }
      more.hidden = false;
    });
    box.querySelector("[data-copy]").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(LINK); msg.textContent = "Link copied."; } catch (e) { msg.textContent = "Copy this link: " + LINK; }
    });
  });
})();
</script>`;
// Shown under the results on the public scorecard
const scorecardJoin = (u) => `<div class="pj">
  <h3 class="pj-h">Want to raise this score by June?</h3>
  <p class="pj-p">Join Break Up With Renting free. Robin walks you through the four things every lender looks at, one short tip at a time.</p>
  <a class="pj-btn" href="${u(BASE + "/#join")}">Join free →</a>
  <p class="pj-small">${crewLine(false)}</p>
  ${shareBlock()}
</div>`;

const download = (d) =>
  d.url
    ? `<li><a href="${d.url}" ${ext}>${d.title} ↗</a></li>`
    : `<li><span>${d.title}</span></li>`; // one "Coming soon" per card, not per item

// ---------- end-of-session survey (questions in worker/src/survey.js) ----------
const sq = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function surveyQuestion(q, n) {
  const req = q.required ? " required" : "";
  const star = q.required ? ` <span class="req" aria-hidden="true">*</span>` : "";
  const legend = `<legend><span class="sv-num">${n}.</span> ${sq(q.label)}${star}</legend>${q.hint && q.type !== "text" ? `<p class="sv-hint">${sq(q.hint)}</p>` : ""}`;
  if (q.type === "radio")
    return `<fieldset class="sf-field sf-choices" data-q="${q.id}">${legend}${q.options.map((o) => `<label class="sf-choice"><input type="radio" name="${q.id}" value="${sq(o)}"${req}><span>${sq(o)}</span></label>`).join("")}</fieldset>`;
  if (q.type === "scale") {
    const nums = Array.from({ length: q.max - q.min + 1 }, (_, i) => q.min + i);
    return `<fieldset class="sf-field sv-scale" data-q="${q.id}">${legend}<div class="sv-scale-row">${nums.map((v) => `<label class="sv-num-choice"><input type="radio" name="${q.id}" value="${v}"${req}><span>${v}</span></label>`).join("")}</div><div class="sv-scale-ends"><span>${q.min} = ${sq(q.low)}</span><span>${q.max} = ${sq(q.high)}</span></div></fieldset>`;
  }
  if (q.type === "checkbox")
    return `<fieldset class="sf-field sf-choices" data-q="${q.id}" data-required="${q.required}" data-none="${sq(q.none)}">${legend}${q.options.map((o) => `<label class="sf-choice"><input type="checkbox" name="${q.id}" value="${sq(o)}"><span>${sq(o)}</span></label>`).join("")}</fieldset>`;
  if (q.type === "textarea")
    return `<label class="sf-field" data-q="${q.id}"><span><span class="sv-num">${n}.</span> ${sq(q.label)}${star}</span><textarea name="${q.id}" rows="4" maxlength="${q.max}"${req}></textarea></label>`;
  return `<label class="sf-field" data-q="${q.id}"><span><span class="sv-num">${n}.</span> ${sq(q.label)}${star}</span><input name="${q.id}" maxlength="${q.max}" autocomplete="given-name"${req}><span class="sv-hint">${sq(q.hint || "")}</span></label>`;
}
const SURVEY_SCRIPT = `<script>
(() => {
  const form = document.getElementById("survey"); if (!form) return;
  const URL_ = ${JSON.stringify(BUWR.sendToRobinUrl + "/survey")};
  const started = Date.now();
  const status = form.querySelector(".sf-status"), btn = form.querySelector("button[type=submit]");
  // "None of these" can't be ticked with anything else
  form.querySelectorAll("fieldset[data-none]").forEach((fs) => {
    const none = fs.dataset.none;
    fs.addEventListener("change", (e) => {
      if (e.target.type !== "checkbox" || !e.target.checked) return;
      fs.querySelectorAll("input[type=checkbox]").forEach((b) => { if (e.target.value === none ? b !== e.target : b.value === none) b.checked = false; });
    });
  });
  const missing = () => {
    for (const fs of form.querySelectorAll("fieldset[data-q]")) {
      const boxes = fs.querySelectorAll("input"), needed = fs.querySelector("input[required]") || fs.dataset.required === "true";
      fs.classList.remove("sv-missing");
      if (needed && ![...boxes].some((b) => b.checked)) { fs.classList.add("sv-missing"); return fs; }
    }
    return null;
  };
  form.addEventListener("change", () => { if (form.classList.contains("sf-tried")) missing(); });
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.className = "sf-status"; status.textContent = "";
    const gap = missing();
    if (gap) {
      form.classList.add("sf-tried");
      status.textContent = "Please answer question " + gap.querySelector(".sv-num").textContent.replace(".", "") + ". Questions 1 to 4 are required.";
      status.className = "sf-status err";
      gap.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const answers = {};
    for (const el of form.elements) {
      if (!el.name || el.name === "website") continue;
      if (el.type === "radio") { if (el.checked) answers[el.name] = el.value; continue; }
      if (el.type === "checkbox") { answers[el.name] = answers[el.name] || []; if (el.checked) answers[el.name].push(el.value); continue; }
      answers[el.name] = el.value.trim();
    }
    btn.disabled = true; const label = btn.textContent; btn.textContent = "Sending…";
    try {
      const r = await fetch(URL_, { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session: Number(form.dataset.session), sessionName: form.dataset.sessionName, answers, website: form.elements.website.value, t: Date.now() - started }) });
      const res = await r.json().catch(() => ({}));
      if (!r.ok || !res.ok) throw new Error("send");
      form.hidden = true;
      const done = document.getElementById("survey-done"); done.hidden = false; done.focus();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      status.textContent = "We couldn't send that right now. Please try again, or text Robin at 403-540-0629.";
      status.className = "sf-status err";
      btn.disabled = false; btn.textContent = label;
    }
  });
})();
</script>`;

// ---------- pages ----------
export function buwrPages() {
  const list = [];
  const S = BUWR;

  // Public page
  list.push({
    route: BASE + "/",
    title: "Break Up With Renting",
    exactTitle: "Break Up With Renting | Free 6-Month First-Time Buyer Program in Calgary",
    description: "A free 6-month program for Calgarians in their 20s and 30s. Learn the four things every lender looks at, join live Q&As, and graduate with your real numbers.",
    body: ({ u, a }) => `
<section class="buwr-hero">
  <div class="wrap">
    <div class="stack">
      <span class="eyebrow">Free 6-month program · ${S.programDates}</span>
      <h1>Break Up<br><em>With Renting.</em></h1>
      <p class="lead">We help Calgarians in their 20s and 30s find out exactly what it takes to buy their first home, without a sales pitch, homework, or feeling dumb about money.</p>
      <p>A free 6-month program. Learn what lenders look at, then graduate in June with your real numbers. Real tips, no homework.</p>
      <div class="actions"><a class="btn btn-orange" href="#join">Join free ${arrow}</a><a class="btn btn-line" href="${u(BASE + "/scorecard")}">Take the 2-minute scorecard</a></div>
      <p class="hero-note">Free. Always. No credit check to join.</p>
      <p class="hero-note">${crewLine(true)}</p>
      <p class="hero-member">Already a member? <a class="text-link" href="${u(BASE + "/login")}" data-member-login>Member login</a></p>
    </div>
    <div class="stack">
      ${people(a)}
      ${ytId(S.videos.welcome) ? video(S.videos.welcome, "Why we started Break Up With Renting") : ""}
    </div>
  </div>
</section>

<section class="band band-mist">
  <div class="wrap">
    <div class="sec-head"><span class="eyebrow">Is this you?</span><h2>Built for where you are right now.</h2><p>You don't need a down payment or a plan yet. That's what the program is for.</p></div>
    <div class="cards">
      <div class="card"><h3>Renting</h3><p>You're paying someone else's mortgage every month, and you'd rather be paying your own.</p></div>
      <div class="card"><h3>Living with your parents</h3><p>You've got a chance to save, and you want a real plan for getting out on your own.</p></div>
      <div class="card"><h3>Still in school</h3><p>Buying is a few years away, and you want to start smart with your credit and money.</p></div>
    </div>
    <p class="buwr-fit">If your friends are buying and you're still renting, this is for you. If you already own, <a class="text-link" href="${u("/")}">our main site</a> is the place for you.</p>
  </div>
</section>

<section class="band">
  <div class="wrap approach">
    <div class="stack">
      <span class="eyebrow">How it works</span>
      <h2>Light effort. Real progress.</h2>
      <p>Tips, tricks and plain-language information. Not homework. A few minutes every two weeks, then weekly in May and June.</p>
    </div>
    <ol class="steps">
      <li class="step"><div><h3>Sign up free.</h3><p>Join any time. Each session leads into the next.</p></div></li>
      <li class="step"><div><h3>Get a short tip from Robin every two weeks.</h3><p>Then weekly in May and June. By email and text, straight to your phone.</p></div></li>
      <li class="step"><div><h3>Join a live Q&amp;A each session.</h3><p>On Zoom, or in person at Office Hours with Robin.</p></div></li>
      <li class="step"><div><h3>Graduate in June with a pre-approval.</h3><p>See your real numbers and exactly where you stand.</p></div></li>
    </ol>
  </div>
</section>

<section class="band band-mist">
  <div class="wrap">
    <div class="sec-head"><span class="eyebrow">The 4 things every lender looks at</span><h2>${S.lenderHook.title}</h2><p>${S.lenderHook.text}</p></div>
    <div class="lender-four">
      ${S.sessions.map((s) => `<div class="card"><span class="lender-num">${s.number}</span><h3>${s.lenderLooksAt}</h3><p class="lender-q">“${s.question}”</p><p class="lender-session">Session ${s.number}: ${s.name}</p></div>`).join("")}
    </div>
  </div>
</section>

<section class="band">
  <div class="wrap">
    <div class="sec-head"><span class="eyebrow">Six months at a glance</span><h2>Four sessions, ${S.programDates}.</h2><p>One session for each thing a lender looks at, ending with graduation in June.</p></div>
    <ol class="buwr-sessions">
      ${S.sessions.map((s) => `<li><span class="when">Session ${s.number} · ${s.months}</span><h3>${s.name}</h3><p class="session-q">“${s.question}”</p><ul>${s.covers.map((c) => `<li>${c}</li>`).join("")}</ul>${s.guests ? `<p class="session-guests">Plus ${s.guests}.</p>` : ""}</li>`).join("")}
    </ol>
  </div>
</section>

<section class="band band-mist">
  <div class="wrap">
    <div class="sec-head"><span class="eyebrow">What members get</span><h2>Tools that make it simple.</h2><p>Members only. You'll get the link and password in Robin's welcome message.</p></div>
    <figure class="tool-sample">
      <img src="${a("buwr/scorecard-sample.png")}" width="372" height="784" loading="lazy" alt="Sample Mortgage-Ready Scorecard results: 11 out of 24, rated Building. Strong on credit history lenders can see, a clean credit report and low monthly debts. Focus next: check your free credit score, put every bill on autopay, and get each card under 30% of its limit.">
      <figcaption><strong>Sample results</strong> from the Mortgage-Ready Scorecard, using made-up answers. Your own results stay private unless you choose to send them to Robin.</figcaption>
    </figure>
    <div class="buwr-locked">
      ${TOOLS.map((t) => `<div class="card">${lock}<h3>${t.title}</h3><p>${t.blurb}</p><span class="members-only">Members only</span></div>`).join("")}
      <div class="card">${lock}<h3>More every session</h3><p>New tools each session, plus "Questions to ask" scripts for lenders, realtors, inspectors, condo boards, insurance brokers and lawyers.</p><span class="members-only">Members only</span></div>
      <div class="card">${lock}<h3>Live Q&amp;As and graduation</h3><p>A live Q&amp;A every session plus a June graduation. Catch the recording if you miss one.</p><span class="members-only">Members only</span></div>
    </div>
    <div class="member-login-row"><p>Already a member?</p>${memberBtn(u)}</div>
  </div>
</section>

<section class="band">
  <div class="wrap split">
    <div class="stack">
      <span class="eyebrow">Meet Robin and Sherri</span>
      <h2>We don't just understand mortgages. We understand credit.</h2>
      <p class="lead">We're Robin and Sherri Bureyko, a small, family-run team in Calgary. Robin spent 20+ years in credit adjudication and risk. Sherri spent 5 years in high-volume mortgage underwriting.</p>
      ${S.googleRating ? `<a class="g-rating" href="${SITE.reviewsUrl}" ${ext}><span class="stars" aria-hidden="true">★★★★★</span><span><span class="visually-hidden">Rated 5 out of 5 stars on </span>Google reviews · Read them here ↗</span></a>` : ""}
    </div>
    ${people(a)}
  </div>
</section>

${S.proofStories.length ? `<section class="band">
  <div class="wrap">
    <h2 style="margin-bottom:24px">They bought in their 20s.</h2>
    <div class="cards proof-cards">
      ${S.proofStories.map((p) => `<figure class="card proof-card">${p.photo ? `<img src="${a("buwr/" + p.photo)}" alt="${p.name}" width="120" height="120" loading="lazy">` : ""}<blockquote>“${p.quote}”</blockquote><figcaption><strong>${p.name}</strong>${p.detail ? `<span>${p.detail}</span>` : ""}</figcaption></figure>`).join("")}
    </div>
  </div>
</section>` : ""}
${S.promises.approved || PREVIEW_BUILD ? `<section class="band">
  <div class="wrap">
    <h2 style="margin-bottom:24px">${S.promises.title}</h2>
    <ol class="promises">${S.promises.items.map((p, i) => `<li><span class="promise-num">${i + 1}</span><div><h3>${p.title}</h3><p>${p.text}</p></div></li>`).join("")}</ol>
  </div>
</section>` : ""}

<section class="band band-mist">
  <div class="wrap narrow">
    <h2 style="margin-bottom:24px">Questions you might have</h2>
    <div class="faq">
      <details><summary>Is it really free?</summary><p>Yes. Free, always. There's no credit check to join.</p></details>
      <details><summary>Is this a sales pitch?</summary><p>We're upfront about it. In June we offer a free pre-approval so you can see your real numbers. You don't have to take it.</p></details>
      <details><summary>Will this hurt my credit?</summary><p>No. Nothing in the program checks your credit.</p></details>
      <details><summary>How long is it?</summary><p>Six months, January to June 2027.</p></details>
      <details><summary>How much time does it take?</summary><p>A few minutes every two weeks, then weekly in May and June. It's tips and information, not homework.</p></details>
      <details><summary>Can I join partway?</summary><p>Yes. You'll start with the current session, and all earlier tools stay open to you.</p></details>
      <details><summary>I'm not planning to buy for years. Is this for me?</summary><p>Perfect. You'll graduate knowing exactly where you stand, then we'll keep helping you save until you're ready.</p></details>
      <details><summary>Who sees my information?</summary><p>Only Robin and Sherri. When you sign up, or send your results to Robin from a tool, your answers are emailed to us. They aren't stored on this website, and they're never shared or sold. Your budget and debt numbers stay on your own phone or computer unless you choose to send them. <a class="text-link" href="${u("/privacy")}">Our privacy policy</a> has the details.</p></details>
      <details><summary>Do I have to share my numbers?</summary><p>No. Your tools stay on your phone unless you choose to send them to Robin.</p></details>
      <details><summary>I'm in my 30s. Is this for me?</summary><p>Yes. It's for anyone in their 20s or 30s who hasn't bought yet.</p></details>
      <details><summary>Can I do this with my partner or roommate?</summary><p>Yes, and we'd love that. You both sign up, and you go through it together.</p></details>
      <details><summary>Do I have to come in person?</summary><p>No. Everything works from your phone. Live Q&amp;As are on Zoom, with an in-person option if you'd like to meet.</p></details>
    </div>
  </div>
</section>

<section class="band" id="join">
  <div class="wrap narrow">
    <div class="stack" style="margin-bottom:24px">
      <span class="eyebrow">Join free</span>
      <h2>Ready to break up with renting?</h2>
      <p class="lead">Sign up below. You'll get a quick note from Robin now, and your members link and password in December.</p>
      <p class="crew-line">${crewLine(true)}</p>
      <div class="member-login-row"><p>Already a member?</p>${memberBtn(u)}</div>
    </div>
    ${siteForm("crew", { source: "website_buwr", success: u(BASE + "/welcome") })}
  </div>
</section>
${loginSheet()}
${loginKit(u)}
${SITE_FORM_SCRIPT}`,
  });

  // Login page: for anyone without the panel, and where members pages send visitors who aren't logged in
  list.push({
    route: BASE + "/login",
    title: "Member Login: Break Up With Renting",
    description: "Log in to the Break Up With Renting members area.",
    noindex: true,
    body: ({ u }) => `
<section class="band">
  <div class="wrap narrow">
    <div class="card login-page">
      <span class="eyebrow">Break Up With Renting · Members</span>
      <h1>Welcome back</h1>
      <p>Enter the members password from Robin's welcome email.</p>
      ${loginForm("pageLogin", loginOpts(u(BASE + "/#join")))}
    </div>
  </div>
</section>
${loginKit(u)}`,
  });

  // Thank-you page
  list.push({
    route: BASE + "/welcome",
    title: "You're In: Break Up With Renting",
    description: "Welcome to Break Up With Renting.",
    noindex: true,
    body: ({ u, a }) => `
<section class="band">
  <div class="wrap narrow buwr-welcome">
    <span class="eyebrow">Break Up With Renting</span>
    <h1>You're in! <span aria-hidden="true">🎉</span></h1>
    <p class="lead">Check your inbox for a quick note from Robin. In December, you'll get your welcome email and text with your link and password to the members area. We kick off in January 2027.</p>
    <div class="actions"><a class="btn btn-orange" href="${S.instagramUrl}" ${ext}>Follow ${S.instagramHandle} ↗</a><a class="btn btn-line" href="${u(BASE + "/")}">Back to the program</a></div>
    ${shareBlock()}
  </div>
</section>
${SHARE_SCRIPT}`,
  });

  // Members hub
  list.push({
    route: MEMBERS + "/",
    title: "Members Hub: Break Up With Renting",
    description: "Break Up With Renting members area.",
    noindex: true,
    protect: true,
    body: ({ u, a }) => {
      const q = nextQA();
      const g = S.graduation;
      const s1 = S.sessions[0];
      const zoomBtn = zoomFor(q) ? `<a class="btn btn-orange" href="${zoomFor(q)}" ${ext}>Join on Zoom ↗</a>` : `<span class="btn btn-line is-disabled" aria-disabled="true">Zoom link coming soon</span>`;
      // A Zoom-only Q&A (zoomOnly in content.json) shows no in-person line; a Q&A's own note (e.g. about the recording) shows under it
      const venue = q && q.zoomOnly ? "" : `Prefer in person? Office Hours with Robin: ${S.officeHoursVenue ? S.officeHoursVenue : "venue coming soon"}.`;
      return `
<section class="band-tight buwr-members-top">
  <div class="wrap">
    <div class="welcome-bar">
      <div class="portrait small"><img src="${a("photos/robin.jpg")}" alt="Robin Bureyko" width="96" height="110"></div>
      <div><span class="eyebrow">Members hub</span><h1>Welcome to the crew.</h1><p>Glad you're here. Start with the Mortgage-Ready Scorecard, then pick one tool a week. Questions any time: text me at ${SITE.robin.phone}. <em>Robin</em></p><button class="logout-link" type="button" data-member-logout>Log out</button></div>
    </div>
    ${shareBlock()}
  </div>
</section>

<section class="band-tight session-block" id="session-1">
  <div class="wrap">
    <h2 class="hub-title">Session 1: ${s1.name} · ${s1.months} · “${s1.question}”</h2>
    ${S.videos.session1Intro && S.videos.session1Intro.page
      ? `<div class="session-video">${mp4(a, S.videos.session1Intro.file, S.videos.session1Intro.poster, !!S.videos.session1Intro.wide)}</div>`
      : `<div class="session-intro-video">${video(S.videos.session1Intro, "Session 1 intro")}</div>`}

    <p class="tip-preview-note" id="tipPreviewNote" hidden>Preview mode: every tip is showing, including ones that aren't released yet.</p>
    <div class="tip-grid">${S.session1Tips.map((tip) => tipCard(tip, u, a)).join("")}</div>

    <div class="qa-row">
      ${q ? `<div class="qa-card">
        <span class="eyebrow">Next live Q&amp;A</span>
        <h2>${q.label}</h2>
        <p class="when">${eventWhen(q)}</p>
        <div class="actions">${zoomBtn}${icsLink(q)}</div>
        ${venue ? `<p class="fine">${venue}</p>` : ""}${q.note ? `<p class="fine">${q.note}</p>` : ""}
      </div>` : ""}
      <div class="qa-card qa-grad">
        <span class="eyebrow">Graduation${g.eyebrow ? " · " + g.eyebrow : ""}</span>
        <h2>${g.label}</h2>
        <p>${g.text}</p>
        ${g.date && g.time ? `<p class="when">${eventWhen(g)}</p>` : ""}
        <div class="actions">${icsLink(g)}</div>
      </div>
    </div>

    <h3 class="session-sub">Session 1 tools</h3>
    <div class="tool-grid">
      ${TOOLS.map((t) => `<a class="card tool-card" href="${u(MEMBERS + "/" + t.slug)}"><h3>${t.title}</h3><p>${t.blurb}</p><span class="more">Open ${arrow}</span></a>`).join("")}
    </div>

    <h3 class="session-sub">Extras</h3>
    <div class="cards">
      <div class="card"><h3>Your free credit reports</h3><ul class="downloads">${S.session1Extras.creditReports.map((l) => `<li><a href="${l.url}" ${ext}>${l.label} ↗</a></li>`).join("")}</ul></div>
      <a class="card" href="${S.session1Extras.homebuyerGuide.url}" ${ext}><h3>${S.session1Extras.homebuyerGuide.label} ↗</h3><p>Our free guide, a good companion to the whole program. Read or download it any time.</p></a>
    </div>
  </div>
</section>
${TIP_SCRIPT}
${loginKit(u)}
${SHARE_SCRIPT}

<section class="band-tight">
  <div class="wrap">
    <h2 class="hub-title">Coming up</h2>
    <div class="cards">
      ${S.sessions.slice(1).map((s) => { const d = S.downloads["session" + s.number]; return `<div class="card"><span class="eyebrow">Session ${s.number} · ${s.months}</span><h3>${s.name}</h3><p class="session-q">“${s.question}”</p><ul class="downloads">${d.tools.map(download).join("")}</ul>${s.guests ? `<p class="session-guests">Plus: ${s.guests}.</p>` : ""}${d.tools.every((t) => t.url) ? "" : `<span class="soon">Coming soon</span>`}</div>`; }).join("")}
      ${(() => { const q = S.downloads.questionsToAsk; const ready = q.scripts.some((x) => x.url); return `<div class="card"><span class="eyebrow">Sessions 3 and 4</span><h3>${q.title}</h3><p>${q.intro}</p><ul class="who-list">${q.scripts.map((x) => `<li>${x.url ? `<a href="${x.url}" ${ext}>${x.who} ↗</a>` : x.who}</li>`).join("")}</ul>${ready ? "" : `<span class="soon">Coming soon</span>`}</div>`; })()}
    </div>
  </div>
</section>

<section class="band-tight">
  <div class="wrap">
    <h2 class="hub-title">Videos</h2>
    <div class="video-grid">
      ${[2, 3, 4].filter((n) => S.videos["session" + n + "Intro"]).map((n) => `<div><h3>Session ${n} intro</h3>${video(S.videos["session" + n + "Intro"], "Session " + n + " intro")}</div>`).join("")}
      ${[1, 2, 3].filter((n) => S.videos["qa" + n + "Recording"]).map((n) => `<div><h3>Session ${n} live Q&amp;A recording</h3>${video(S.videos["qa" + n + "Recording"], "Session " + n + " live Q&A recording")}</div>`).join("")}
      ${S.videos.graduationRecording ? `<div><h3>Graduation recording</h3>${video(S.videos.graduationRecording, "Graduation recording")}</div>` : ""}
    </div>
    ${(S.guestInterviews || []).length ? `<h3 class="session-sub">Session 4 guest interviews</h3>
    <div class="guest-grid">${S.guestInterviews.map((gi) => {
      const ready = gi.video && gi.releaseDate <= TODAY;
      const body = !ready ? `<p class="guest-when">${comingLabel(gi.releaseDate).replace("Coming ", "")}</p><span class="soon">Coming soon</span>`
        : typeof gi.video === "string" ? video(gi.video, gi.title) : mp4(a, gi.video.file, gi.video.poster, !!gi.video.wide);
      return `<div class="card guest-card"><h4>${gi.title}</h4>${body}</div>`; }).join("")}</div>` : ""}
    <p class="fine">Session intros, guest interviews, Q&amp;A recordings and the graduation recording appear here as each one is ready.</p>
  </div>
</section>

<section class="band-tight">
  <div class="wrap">
    <h2 class="hub-title">More tools</h2>
    <div class="cards">
      <a class="card" href="${SITE.appUrl}" ${ext}><h3>Current rates and calculators ↗</h3><p>Robin's mortgage app. Download it and create an account.</p></a>
      <a class="card" href="${S.instagramUrl}" ${ext}><h3>Members-only Instagram ↗</h3><p>Follow ${S.instagramHandle} and watch for stories with a green ring. Only members can see them: quick tips, polls and reminders.</p></a>
    </div>
  </div>
</section>

<section class="contact">
  <div class="wrap">
    <span class="eyebrow">Graduating in June? This is your next step</span>
    <div class="contact-head"><h2>Get pre-approved when you're ready.</h2><p>It's the best way to see your real numbers and exactly where you stand.</p></div>
    <div class="actions"><a class="btn btn-orange" href="${SITE.applyUrl}" ${ext}>Start my pre-approval ↗</a><a class="btn btn-line" href="sms:${SITE.robin.tel}">Text Robin · ${SITE.robin.phone}</a></div>
    <p class="contact-more"><span>Email <a href="mailto:${SITE.robin.email}">${SITE.robin.email}</a></span></p>
  </div>
</section>`;
    },
  });

  // Session 1 video (members only; linked from the Jan 5 email and the members hub)
  // "Wednesday, February 17, 7:00 pm MT" for the first live Q&A (from content.json), or null if not set
  const qa = S.liveQA[0];
  const qaWhen = qa.date && qa.time
    ? new Date(qa.date + "T12:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) + ", " +
      (() => { const [h, m] = qa.time.split(":").map(Number); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "am" : "pm"} MT`; })()
    : null;
  const s1v = S.videos.session1Intro;
  if (s1v && s1v.page) {
    list.push({
      route: s1v.page.replace(/^\/break-up-with-renting/, BASE),
      title: "Session 1 Video: Credit Glow-Up",
      description: "Robin's Session 1 intro: Credit Glow-Up.",
      noindex: true,
      robots: "noindex, nofollow",
      protect: true,
      body: ({ u, a }) => `
<section class="band">
  <div class="wrap narrow welcome-video">
    <span class="eyebrow">Session 1 · ${S.sessions[0].months}</span>
    <h1>${S.sessions[0].name}</h1>
    ${mp4(a, s1v.file, s1v.poster, !!s1v.wide)}
    <a class="btn btn-orange" href="${u(MEMBERS + "/")}">Back to your members area ${arrow}</a>
    <p>${qaWhen ? `Live Q&amp;A: ${qaWhen}. ` : ""}Questions? Text Robin at <a class="text-link" href="sms:${SITE.robin.tel}">${SITE.robin.phone}</a>.</p>
    <p class="fine">General information, not financial advice.</p>
  </div>
</section>`,
    });
  }

  // Session 1 tip pages (members only; each linked from that tip's email and its card on the members hub).
  // Wide 16:9 videos. Text and file names live in content.json (session1Tips[].page).
  for (const tip of S.session1Tips.filter((t) => t.page)) {
    const P = tip.page;
    if (P.note.includes("{qa1}") && !qaWhen) throw new Error(`Tip ${tip.number} note needs the first live Q&A date`);
    list.push({
      route: P.route.replace(/^\/break-up-with-renting/, BASE),
      title: `Tip ${tip.number}: ${P.title}`,
      description: `Session 1, Tip ${tip.number}: ${P.title}.`,
      noindex: true,
      robots: "noindex, nofollow",
      protect: true,
      body: ({ u, a }) => `
<section class="band">
  <div class="wrap narrow tip-page">
    <span class="eyebrow">Session 1 · ${S.sessions[0].name} · Tip ${tip.number}</span>
    <h1>${P.title}</h1>
    ${mp4(a, P.file, P.poster, true)}
    <div class="tip-steps">
      <h2>${P.stepsHeading}</h2>
      <ol>${P.steps.map((s) => `<li>${s.replace("{scorecard}", u(MEMBERS + "/scorecard"))}</li>`).join("")}</ol>
      ${P.note ? `<p class="small">${P.note.replace("{qa1}", qaWhen)}</p>` : ""}
    </div>
    ${P.buttonLabel ? `<a class="btn btn-orange" href="${u(tip.toolLink)}">${P.buttonLabel} ${arrow}</a>` : ""}
    <a class="back-link" href="${u(MEMBERS + "/")}">← Back to your members area</a>
    <p class="fine">General information, not financial advice.</p>
  </div>
</section>`,
    });
  }

  // End-of-session feedback surveys (hidden, no password). One page per session listed in content.json "surveys".
  for (const n of S.surveys || []) {
    const sess = S.sessions.find((x) => x.number === n);
    if (!sess) throw new Error(`Survey for session ${n}: no such session in content.json`);
    list.push({
      route: `${BASE}/survey/session-${n}`,
      title: `Session ${n} survey`,
      exactTitle: `How was Session ${n}? | Break Up With Renting`,
      description: `A one-minute feedback survey for Break Up With Renting Session ${n}.`,
      noindex: true,
      robots: "noindex, nofollow",
      body: ({ u }) => `
<section class="band">
  <div class="wrap narrow survey">
    <span class="eyebrow">Break Up With Renting · Session ${n}</span>
    <h1>How was Session ${n}: ${sess.name}?</h1>
    <p class="lead">Five quick questions, about a minute. Your answers help us make the next session better.</p>
    <form class="site-form card survey-form" id="survey" data-session="${n}" data-session-name="${sess.name.replace(/"/g, "&quot;")}" novalidate>
      <p class="fine"><span class="req" aria-hidden="true">*</span> Required</p>
      ${SURVEY.questions.map((q, i) => surveyQuestion(q, i + 1)).join("\n      ")}
      <div class="sf-hp" aria-hidden="true"><label>Leave this empty<input name="website" tabindex="-1" autocomplete="off"></label></div>
      <button class="btn btn-orange" type="submit">Send my answers</button>
      <p class="sf-status" role="status" aria-live="polite"></p>
    </form>
    <div class="card survey-done" id="survey-done" hidden tabindex="-1">
      <h2>Thank you! We read every one.</h2>
      <a class="btn btn-orange" href="${u(MEMBERS + "/")}">Back to your members area ${arrow}</a>
    </div>
  </div>
</section>
${SURVEY_SCRIPT}`,
    });
  }

  // Welcome video (linked from Robin's welcome email). Hidden: not in menus or the sitemap, noindex/nofollow,
  // but no password, so it plays straight from the email. Later videos follow the same pattern at /video/<name>.
  list.push({
    route: BASE + "/welcome-video",
    title: "Welcome to Break Up With Renting",
    exactTitle: "Welcome to Break Up With Renting",
    description: "A quick hello from Robin.",
    noindex: true,
    robots: "noindex, nofollow",
    body: ({ u, a }) => `
<section class="band">
  <div class="wrap narrow welcome-video">
    <h1>Welcome to Break Up With Renting</h1>
    <p class="lead">A quick hello from Robin</p>
    ${mp4(a, "video/welcome.mp4", "video/welcome-poster.jpg")}
    <a class="btn btn-orange" href="${u(MEMBERS + "/scorecard")}">Take the Mortgage-Ready Scorecard ${arrow}</a>
    <p>Members password is in your welcome email. Questions? Text Robin at <a class="text-link" href="sms:${SITE.robin.tel}">${SITE.robin.phone}</a>.</p>
  </div>
</section>`,
  });

  // Public scorecard: the front door. Same tool as the members scorecard, no password, then an invitation to join.
  list.push({
    route: BASE + "/scorecard",
    title: "Mortgage-Ready Scorecard",
    exactTitle: "Am I Mortgage-Ready? Free 2-Minute Scorecard | Break Up With Renting",
    description: "8 quick questions for Calgarians in their 20s and 30s. See your score straight away, no sign-up needed.",
    ogImage: "buwr/og-scorecard.png",
    body: ({ u }) => `
<section class="band-tight buwr-tool">
  <div class="wrap">
    <a class="back-link" href="${u(BASE + "/")}">← Break Up With Renting</a>
    ${loadTool("scorecard.html", {
      publicMode: true,
      intro: "2 minutes. 8 questions. See how mortgage-ready you are. Nobody sees your answers unless you choose to send them to Robin.",
      underResults: scorecardJoin(u),
    })}
  </div>
</section>
${SHARE_SCRIPT}`,
  });

  // Session 1 tool pages
  for (const t of TOOLS) {
    list.push({
      route: MEMBERS + "/" + t.slug,
      title: t.title + ": Break Up With Renting",
      description: t.blurb,
      noindex: true,
      protect: true,
      body: ({ u }) => `
<section class="band-tight buwr-tool">
  <div class="wrap">
    ${backLink(u)}
    ${loadTool(t.file)}
    ${backLink(u)}
  </div>
</section>`,
    });
  }
  return list;
}
