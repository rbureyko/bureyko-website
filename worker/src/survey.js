// Break Up With Renting: the end-of-session feedback survey.
// One definition, used by the website (src/buwr.mjs builds /survey/session-N from it) and by the
// Worker (/survey checks each response against it, then emails Robin). Nothing is stored or logged.

export const SURVEY = {
  questions: [
    { id: "pace", type: "radio", required: true, label: "How did the pace feel?", options: ["Too slow", "Just right", "Too fast"] },
    { id: "amount", type: "radio", required: true, label: "How much was there to do?", options: ["Not enough", "About right", "Too much"] },
    { id: "useful", type: "scale", required: true, label: "How useful was this session for where you are right now?", min: 1, max: 5, low: "Not useful", high: "Very useful" },
    { id: "used", type: "checkbox", required: true, label: "Which parts did you actually use?", hint: "Tick all that apply.", none: "None of these",
      options: ["Tip videos", "Emails", "Texts", "Tools", "Instagram stories", "Live Q&A", "None of these"] },
    { id: "change", type: "textarea", required: false, label: "What's one thing we should change or add?", max: 1000 },
    { id: "firstName", type: "text", required: false, label: "Your first name", hint: "Leave it blank to stay anonymous.", max: 60 },
  ],
  sessions: [1, 2, 3, 4],
};

const clean = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, n);

// Check a response. Returns { ok, error } or { ok: true, session, sessionName, firstName, rows }.
export function checkSurvey(p) {
  const session = Number(p && p.session);
  if (!SURVEY.sessions.includes(session)) return { ok: false, error: "session" };
  const a = (p && typeof p.answers === "object" && p.answers) || {};
  const rows = [];
  for (const q of SURVEY.questions) {
    const v = a[q.id];
    let value = "";
    if (q.type === "radio") {
      if (v != null && v !== "" && !q.options.includes(v)) return { ok: false, error: q.id };
      value = v || "";
    } else if (q.type === "scale") {
      const n = Number(v);
      if (v != null && v !== "" && !(Number.isInteger(n) && n >= q.min && n <= q.max)) return { ok: false, error: q.id };
      value = v == null || v === "" ? "" : `${n} of ${q.max}` + (n === q.min ? ` (${q.low})` : n === q.max ? ` (${q.high})` : "");
    } else if (q.type === "checkbox") {
      const list = Array.isArray(v) ? v : [];
      if (list.some((x) => !q.options.includes(x))) return { ok: false, error: q.id };
      const picked = q.options.filter((o) => list.includes(o));
      value = picked.includes(q.none) ? q.none : picked.join(", ");
    } else {
      value = q.type === "text" ? clean(v, q.max).replace(/\s+/g, " ") : clean(v, q.max);
    }
    if (q.required && !value) return { ok: false, error: q.id };
    if (q.id !== "firstName") rows.push({ label: q.label, value: value || "(left blank)" });
  }
  const firstName = clean(a.firstName, 60).replace(/\s+/g, " ");
  const sessionName = clean(p.sessionName, 60).replace(/\s+/g, " ");
  return { ok: true, session, sessionName, firstName, rows };
}
