// Shared helpers: DOM building, text normalisation, answer checking, dates, events.

export const bus = new EventTarget();
export const emit = (type, detail) => bus.dispatchEvent(new CustomEvent(type, { detail }));
export const on = (type, fn) => bus.addEventListener(type, (e) => fn(e.detail));

export function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === "class") el.className = v;
      else if (k === "style") el.style.cssText = v;
      else if (k === "html") el.innerHTML = v;
      else if (k === "dataset") Object.assign(el.dataset, v);
      else if (k.startsWith("on") && typeof v === "function") el.addEventListener(k.slice(2).toLowerCase(), v);
      else if (v === true) el.setAttribute(k, "");
      else el.setAttribute(k, v);
    }
  }
  appendKids(el, kids);
  return el;
}
function appendKids(el, kids) {
  for (const k of kids) {
    if (k == null || k === false) continue;
    if (Array.isArray(k)) appendKids(el, k);
    else el.append(k instanceof Node ? k : String(k));
  }
}

export const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = (Math.random() * (i + 1)) | 0;
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
export const pick = (a) => a[(Math.random() * a.length) | 0];
export const sample = (a, n) => shuffle(a).slice(0, n);
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const uniq = (a) => [...new Set(a)];

export const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
// Allow only <b>, <i>, <br> from content files.
export const safeRich = (s) => esc(s).replace(/&lt;(\/?)(b|i|br)\s*\/?&gt;/g, "<$1$2>");

// ---------- text normalisation & answer checking ----------
export function norm(s) {
  return String(s ?? "")
    .normalize("NFC")
    .toLowerCase()
    .replace(/[’‘`´ʼ]/g, "'")
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .replace(/[.,!?;:«»"“”()[\]…–—\-/]/g, " ")
    .replace(/\s*'\s*/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}
export const deaccent = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "");

export function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m) return n;
  if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

// "allé(e)s" -> ["allés", "allées"]; groups are short letter runs in parentheses.
export function expandVariants(s) {
  const parts = String(s).split(/\(([^()\s]{1,4})\)/);
  let outs = [""];
  parts.forEach((p, i) => {
    outs = i % 2 === 0 ? outs.map((o) => o + p) : outs.flatMap((o) => [o, o + p]);
  });
  return uniq(outs);
}

// Resolve "(e)" agreement marks for the learner's chosen forms. agree: "m" | "f" | "both"
export function resolveAgreement(s, agree) {
  if (agree === "both") return String(s);
  return String(s).replace(/(?<=\p{L})\(([a-zé]{1,3})\)/gu, (_, g) => (agree === "f" ? g : ""));
}

export function tokenize(s) {
  return String(s)
    .replace(/[«»"“”]/g, " ")
    .split(/\s+/)
    .map((w) => w.replace(/^[.,!?;:…()\-–—]+|[.,!?;:…()\-–—]+$/g, ""))
    .filter(Boolean);
}

const ARTICLE = /^(le|la|les|un|une|des|du|l')\s*/;

// Returns {ok, exact, note, best}. note: "accents" | "typo" | "article" | undefined
export function checkFrench(input, targets, opts = {}) {
  const inp = norm(input);
  if (!inp) return { ok: false, best: targets[0] };
  const cands = uniq(targets.filter(Boolean).flatMap(expandVariants));
  for (const c of cands) if (norm(c) === inp) return { ok: true, exact: true, best: c };
  const inpD = deaccent(inp);
  for (const c of cands) if (deaccent(norm(c)) === inpD) return { ok: true, exact: false, note: "accents", best: c };
  if (opts.article) {
    for (const c of cands) {
      const bare = deaccent(norm(c).replace(ARTICLE, ""));
      if (bare === inpD || bare === deaccent(inp.replace(ARTICLE, ""))) return { ok: true, exact: false, note: "article", best: c };
    }
  }
  for (const c of cands) {
    const t = deaccent(norm(c));
    if (t.length >= 5 && lev(t, inpD) <= (t.length >= 14 ? 2 : 1)) return { ok: true, exact: false, note: "typo", best: c };
  }
  return { ok: false, best: targets[0] };
}

// Speech similarity 0..1, tolerant of accents and word splits.
export function similarity(target, said) {
  const a = deaccent(norm(target)), b = deaccent(norm(said));
  if (!a) return 0;
  const charSim = 1 - lev(a.replace(/[ ']/g, ""), b.replace(/[ ']/g, "")) / Math.max(a.replace(/[ ']/g, "").length, 1);
  const wa = a.split(" "), wb = new Set(b.split(" "));
  const wordSim = wa.filter((w) => wb.has(w)).length / wa.length;
  return clamp(Math.max(charSim, wordSim), 0, 1);
}

// ---------- dates ----------
export const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const addDays = (key, n) => {
  const d = new Date(key + "T12:00:00");
  d.setDate(d.getDate() + n);
  return dayKey(d);
};
export const dayDiff = (a, b) => Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 864e5);

// Deterministic RNG for daily content.
export function seeded(seedStr) {
  let s = 0;
  for (const ch of seedStr) s = (s * 31 + ch.charCodeAt(0)) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const hashStr = (s) => {
  let x = 0;
  for (const ch of String(s)) x = (x * 33 + ch.charCodeAt(0)) >>> 0;
  return x;
};
