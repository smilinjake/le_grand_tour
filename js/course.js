// Course model: loads content, tracks unlocks, and generates lesson exercise sequences.
import { state, lessonDone, strength } from "./store.js";
import { shuffle, sample, pick, tokenize, uniq } from "./util.js";
import { speakingEnabled } from "./speech.js";

export const UNITS = [];
export const ITEMS = new Map();
export const LEVELS = [];
export let VERBS = [];

export const LEVEL_META = {
  A1: { icon: "🗼", fr: "Paris — l'arrivée et l'essentiel", en: "Paris — arrival & essentials", via: null },
  A2: { icon: "⛰️", fr: "Lyon, les Alpes et le Sud", en: "Lyon, the Alps & the South", via: ["🚄", "Le TGV vous attend…", "The TGV is waiting…"] },
  B1: { icon: "⚓", fr: "L'Ouest, l'Est et le retour", en: "West, East & home again", via: ["🚗", "Prenez la route vers l'Atlantique…", "Hit the road to the Atlantic…"] },
};

export const CITIES = {
  paris: { name: "Paris", lat: 48.857, lon: 2.352, c1: "#24357d", c2: "#8a63b8" },
  lyon: { name: "Lyon", lat: 45.764, lon: 4.836, c1: "#8f2d2d", c2: "#e0873a" },
  annecy: { name: "Annecy", lat: 45.899, lon: 6.129, c1: "#1d6f66", c2: "#68bfd4" },
  marseille: { name: "Marseille", lat: 43.296, lon: 5.37, c1: "#0e5a8a", c2: "#38b3c7" },
  avignon: { name: "Avignon", lat: 43.949, lon: 4.806, c1: "#5e4593", c2: "#b48ad8" },
  montpellier: { name: "Montpellier", lat: 43.611, lon: 3.877, c1: "#b35733", c2: "#f0b257" },
  bordeaux: { name: "Bordeaux", lat: 44.838, lon: -0.579, c1: "#5a1931", c2: "#a8435f" },
  saintemilion: { name: "Saint-Émilion", lat: 44.894, lon: -0.155, c1: "#6b2140", c2: "#c9a66b" },
  toulouse: { name: "Toulouse", lat: 43.605, lon: 1.444, c1: "#a8434f", c2: "#f08a8a" },
  saintmalo: { name: "Saint-Malo", lat: 48.649, lon: -2.026, c1: "#23414d", c2: "#5d8aa8" },
  montstmichel: { name: "Mont-Saint-Michel", lat: 48.636, lon: -1.511, c1: "#38563b", c2: "#9bb59a" },
  strasbourg: { name: "Strasbourg", lat: 48.573, lon: 7.752, c1: "#6f4425", c2: "#d39b5f" },
  lille: { name: "Lille", lat: 50.629, lon: 3.057, c1: "#83301f", c2: "#d9734e" },
};
const UNIT_CITY = {
  a2u1: "lyon", a2u2: "lyon", a2u3: "lyon", a2u4: "annecy", a2u5: "marseille", a2u6: "marseille",
  a2u7: "avignon", a2u8: "montpellier", b1u1: "bordeaux", b1u2: "saintemilion", b1u3: "toulouse",
  b1u4: "saintmalo", b1u5: "montstmichel", b1u6: "strasbourg", b1u7: "lille", b1u8: "paris",
};

export async function loadCourse() {
  const files = ["a1", "a2", "b1"];
  const res = await Promise.allSettled(files.map((f) => import(`./data/${f}.js`)));
  res.forEach((r, i) => {
    if (r.status === "fulfilled" && r.value.default?.units) LEVELS.push(r.value.default);
    else console.error(`Could not load level ${files[i]}`, r.reason);
  });
  for (const L of LEVELS) {
    for (const u of L.units) {
      u.level = L.level;
      u.city = UNIT_CITY[u.id] || "paris";
      u.index = UNITS.length;
      u.items = [];
      for (const v of u.vocab || []) addItem(u, "v", v);
      for (const p of u.phrases || []) addItem(u, "p", p);
      UNITS.push(u);
    }
  }
  try {
    VERBS = (await import("./data/verbs.js")).default || [];
  } catch (e) {
    console.error("Could not load verbs", e);
  }
}
function addItem(u, kind, src) {
  const id = `${u.id}:${kind}:${src.fr}`;
  if (ITEMS.has(id)) return;
  const it = { ...src, id, kind, unit: u.id };
  ITEMS.set(id, it);
  u.items.push(it);
}

export const unitById = (id) => UNITS.find((u) => u.id === id);
export const unitOf = (item) => unitById(item.unit);
export const vocabOf = (u) => u.items.filter((i) => i.kind === "v");
export const phrasesOf = (u) => u.items.filter((i) => i.kind === "p");

// ---------- progress & unlocking ----------
export const unitDone = (u) => lessonDone(u.id, "boss");
export function unitUnlocked(u) {
  if (u.index === 0 || u.index <= state.unlocked) return true;
  return unitDone(UNITS[u.index - 1]);
}
export function currentUnit() {
  let cur = UNITS[0];
  for (const u of UNITS) if (unitUnlocked(u) && !unitDone(u)) cur = u;
  if (UNITS.length && UNITS.every(unitDone)) return UNITS[UNITS.length - 1];
  return cur;
}
export function lessonsOf(u) {
  const L = [
    { key: "v1", icon: "📖", fr: "Vocabulaire I", en: "Words I" },
    { key: "v2", icon: "📗", fr: "Vocabulaire II", en: "Words II" },
    { key: "ph", icon: "💬", fr: "Expressions clés", en: "Key phrases" },
  ];
  (u.grammar || []).forEach((g, i) => L.push({ key: "g" + i, icon: "🧩", fr: g.title, en: g.titleEn }));
  if (u.dialogue) L.push({ key: "sc", icon: "🎭", fr: "Scène : " + u.dialogue.title, en: "Role-play scene" });
  if (u.reading) L.push({ key: "rd", icon: "📰", fr: "Lecture : " + u.reading.title, en: "Reading" });
  L.push({ key: "boss", icon: "🏆", fr: "Défi de l'étape", en: "Stage challenge" });
  return L;
}
export function lessonUnlocked(u, idx) {
  if (!unitUnlocked(u)) return false;
  const L = lessonsOf(u);
  if (idx === 0 || L[idx].key === "boss") return true; // the challenge doubles as a "test out"
  return lessonDone(u.id, L[idx].key) || lessonDone(u.id, L[idx - 1].key);
}
export const unitProgress = (u) => {
  const L = lessonsOf(u);
  return L.filter((l) => lessonDone(u.id, l.key)).length / L.length;
};
// Tenses unlock as the course teaches them.
export const TENSES = [
  { key: "present", fr: "Présent", en: "Present", unit: null },
  { key: "passeCompose", fr: "Passé composé", en: "Perfect (passé composé)", unit: "a2u2" },
  { key: "imparfait", fr: "Imparfait", en: "Imperfect", unit: "a2u4" },
  { key: "futur", fr: "Futur simple", en: "Future", unit: "b1u1" },
  { key: "conditionnel", fr: "Conditionnel", en: "Conditional", unit: "b1u2" },
  { key: "subjonctif", fr: "Subjonctif", en: "Subjunctive", unit: "b1u3" },
];
export function tenseUnlocked(t) {
  if (!t.unit) return true;
  const u = unitById(t.unit);
  return !u || unitUnlocked(u);
}
export function verbLevelUnlocked(level) {
  const first = UNITS.find((u) => u.level === level);
  return level === "A1" || !first || unitUnlocked(first);
}

// ---------- exercise builders ----------
function pool(kind, u) {
  const near = UNITS.slice(Math.max(0, u.index - 2), u.index + 1).flatMap((x) => x.items.filter((i) => i.kind === kind));
  return uniq([...u.items.filter((i) => i.kind === kind), ...near]);
}
function distractors(item, n) {
  const u = unitOf(item);
  const firstEn = (s) => String(s).split(";")[0].trim().toLowerCase();
  let cand = pool(item.kind, u).filter((i) => i.id !== item.id && firstEn(i.en) !== firstEn(item.en) && i.fr !== item.fr);
  if (cand.length < n) {
    const more = [...ITEMS.values()].filter((i) => i.kind === item.kind && i.id !== item.id && !cand.includes(i));
    cand = cand.concat(sample(more, n - cand.length));
  }
  // nouns: prefer nouns as distractors so the article doesn't give it away
  const same = shuffle(cand.filter((i) => !!i.g === !!item.g));
  const rest = shuffle(cand.filter((i) => !!i.g !== !!item.g));
  return [...same, ...rest].slice(0, n);
}
function extraWords(fr, u, n = 3) {
  const have = new Set(tokenize(fr).map((w) => w.toLowerCase()));
  const words = uniq(u.items.flatMap((i) => tokenize(i.fr)).map((w) => w.toLowerCase())).filter((w) => !have.has(w));
  return sample(words, n);
}

const mcFrEn = (it) => ({ type: "mc", dir: "fr-en", item: it, options: shuffle([it, ...distractors(it, 3)]) });
const mcEnFr = (it) => ({ type: "mc", dir: "en-fr", item: it, options: shuffle([it, ...distractors(it, 3)]) });
const listenEx = (it) => ({ type: "listen", item: it, options: shuffle([it, ...distractors(it, 3)]) });
const typeEx = (it) => ({ type: "type", item: it });
const dictEx = (it) => ({ type: "dictation", item: it });
const intro = (it) => ({ type: "intro", item: it });
const buildEx = (fr, en, u, ids = []) => ({ type: "build", fr, en, ids, extra: extraWords(fr, u) });
const speakEx = (fr, en, ids = []) => ({ type: "speak", fr, en, ids });
const matchEx = (items) => ({ type: "match", items: sample(items, Math.min(5, items.length)) });
const drillEx = (d, mode) => ({ type: "drill", d, mode });
const words = (s) => tokenize(s).length;

// Re-create an exercise with fresh options (used when a wrong answer is re-queued).
export function refresh(ex) {
  if (ex.options && ex.item) return { ...ex, options: shuffle([ex.item, ...distractors(ex.item, 3)]) };
  if (ex.type === "build") return { ...ex };
  return { ...ex };
}

function vocabLesson(u, items) {
  const ex = [];
  const fresh = new Set(items.filter((i) => !state.cards[i.id]).map((i) => i.id));
  const recog = [mcFrEn, listenEx, mcEnFr];
  for (let i = 0; i < items.length; i += 3) {
    const ch = items.slice(i, i + 3);
    ch.filter((x) => fresh.has(x.id)).forEach((x) => ex.push(intro(x)));
    shuffle(ch).forEach((x, k) => ex.push(recog[(i / 3 + k) % 3](x)));
  }
  if (items.length >= 4) ex.push(matchEx(items));
  shuffle(items).slice(0, Math.min(5, items.length)).forEach((x, k) => ex.push(k % 2 ? dictEx(x) : typeEx(x)));
  shuffle(items.filter((x) => x.ex && words(x.ex) <= 9)).slice(0, 2).forEach((x) => ex.push(buildEx(x.ex, x.exEn, u, [x.id])));
  if (speakingEnabled()) ex.push(speakEx(pick(items).fr, null));
  return ex;
}

function phraseLesson(u) {
  const items = phrasesOf(u);
  const ex = [];
  const fresh = new Set(items.filter((i) => !state.cards[i.id]).map((i) => i.id));
  for (let i = 0; i < items.length; i += 3) {
    const ch = items.slice(i, i + 3);
    ch.filter((x) => fresh.has(x.id)).forEach((x) => ex.push(intro(x)));
    ch.forEach((x) => ex.push(words(x.fr) <= 11 ? buildEx(x.fr, x.en, u, [x.id]) : mcEnFr(x)));
  }
  shuffle(items).slice(0, 3).forEach((x) => ex.push(listenEx(x)));
  shuffle(items.filter((x) => words(x.fr) <= 7)).slice(0, 2).forEach((x) => ex.push(dictEx(x)));
  if (speakingEnabled()) shuffle(items.filter((x) => words(x.fr) <= 12)).slice(0, 2).forEach((x) => ex.push(speakEx(x.fr, x.en, [x.id])));
  return ex;
}

function grammarLesson(u, gi) {
  const g = u.grammar[gi];
  const drills = shuffle(g.drills || []);
  const half = Math.ceil(drills.length / 2);
  const ex = [{ type: "teach", g }];
  drills.forEach((d, i) => ex.push(drillEx(d, i < half ? "mc" : "type")));
  shuffle((g.examples || []).filter((e) => words(e.fr) <= 10)).slice(0, 2).forEach((e) => ex.push(buildEx(e.fr, e.en, u)));
  return ex;
}

function sceneLesson(u) {
  const d = u.dialogue;
  const ex = [{ type: "scene", d, unit: u }];
  (d.questions || []).forEach((q) => ex.push({ type: "question", q }));
  if (speakingEnabled()) {
    sample(d.lines.filter((l) => l.who === "you" && words(l.fr) <= 12), 2).forEach((l) => ex.push(speakEx(l.fr, l.en)));
  }
  return ex;
}

function readingLesson(u) {
  return [{ type: "read", r: u.reading, unit: u }, ...(u.reading.questions || []).map((q) => ({ type: "question", q }))];
}

function bossLesson(u) {
  const v = vocabOf(u), p = phrasesOf(u);
  const drills = (u.grammar || []).flatMap((g) => g.drills || []);
  const kinds = [mcEnFr, listenEx, typeEx, dictEx, mcFrEn, typeEx];
  const ex = [
    ...sample(v, 6).map((x, k) => kinds[k % kinds.length](x)),
    ...sample(p, 3).map((x) => (words(x.fr) <= 11 ? buildEx(x.fr, x.en, u, [x.id]) : listenEx(x))),
    ...sample(drills, 5).map((d, k) => drillEx(d, k % 2 ? "type" : "mc")),
    ...sample([...(u.dialogue?.questions || []), ...(u.reading?.questions || [])], 1).map((q) => ({ type: "question", q })),
  ];
  return shuffle(ex);
}

export function buildLesson(u, key) {
  const v = vocabOf(u);
  const half = Math.ceil(v.length / 2);
  let exercises;
  if (key === "v1") exercises = vocabLesson(u, v.slice(0, half));
  else if (key === "v2") exercises = vocabLesson(u, v.slice(half));
  else if (key === "ph") exercises = phraseLesson(u);
  else if (key.startsWith("g")) exercises = grammarLesson(u, Number(key.slice(1)));
  else if (key === "sc") exercises = sceneLesson(u);
  else if (key === "rd") exercises = readingLesson(u);
  else exercises = bossLesson(u);
  const meta = lessonsOf(u).find((l) => l.key === key);
  return { unit: u, key, title: meta?.fr, titleEn: meta?.en, exercises, mode: key === "boss" ? "boss" : "lesson", lives: key === "boss" ? 3 : 0 };
}

// ---------- review sessions ----------
export function learnedItems() {
  return Object.keys(state.cards).filter((id) => ITEMS.has(id)).map((id) => ITEMS.get(id));
}
export function dueItems(now = Date.now()) {
  return learnedItems().filter((it) => state.cards[it.id].d <= now).sort((a, b) => state.cards[a.id].d - state.cards[b.id].d);
}
export function weakItems() {
  return learnedItems().sort((a, b) => strength(a.id) - strength(b.id) || state.cards[b.id].l - state.cards[a.id].l);
}

export function buildReview(kind = "due", n = 12) {
  let items = kind === "due" ? dueItems().slice(0, n) : [];
  if (items.length < 6) items = uniq([...items, ...weakItems()]).slice(0, Math.max(items.length, Math.min(n, 8)));
  if (kind === "listen") items = sample(learnedItems(), n);
  const ex = [];
  const vocab = items.filter((i) => i.kind === "v");
  if (kind !== "listen" && vocab.length >= 5) ex.push(matchEx(vocab));
  for (const it of shuffle(items)) {
    const s = strength(it.id);
    const u = unitOf(it);
    if (kind === "listen") ex.push(s >= 3 || it.kind === "p" ? dictEx(it) : listenEx(it));
    else if (s <= 2) ex.push(pick([mcFrEn, mcEnFr, listenEx])(it));
    else if (it.kind === "p" && words(it.fr) <= 11) ex.push(pick([() => buildEx(it.fr, it.en, u, [it.id]), dictEx, typeEx])(it));
    else ex.push(pick([typeEx, dictEx, typeEx])(it));
  }
  if (kind !== "listen" && speakingEnabled() && items.length) {
    const it = pick(items);
    ex.push(speakEx(it.fr, it.en, [it.id]));
  }
  return { title: kind === "listen" ? "Écoute intensive" : kind === "weak" ? "Points faibles" : "Révision", titleEn: kind === "listen" ? "Listening workout" : kind === "weak" ? "Weak spots" : "Review", exercises: ex, mode: "review" };
}

// ---------- conjugation sessions ----------
export const PRONOUNS = [["je"], ["tu"], ["il", "elle", "on"], ["nous"], ["vous"], ["ils", "elles"]];
export function buildConj(verbs, tenses, n = 15, mode = "type") {
  const ex = [];
  const combos = [];
  for (const v of verbs) for (const t of tenses) {
    const forms = v[t];
    if (!Array.isArray(forms)) continue;
    forms.forEach((f, p) => f && combos.push({ v, t, p }));
  }
  for (const c of sample(combos, Math.min(n, combos.length))) {
    const pron = c.v.inf === "falloir" ? "il" : pick(PRONOUNS[c.p]);
    ex.push({ type: "conj", v: c.v, tense: c.t, p: c.p, pron, mode });
  }
  return { title: "Conjugaison", titleEn: "Conjugation", exercises: ex, mode: "conj" };
}
// Subject prefix with elision: je → j', que il → qu'il
export function subjectFor(pron, form, tense) {
  const vowel = /^[aeiouyhéèêàâîïôûœ]/i.test(form);
  let s = pron === "je" && vowel ? "j'" : pron + " ";
  if (tense === "subjonctif") s = (/^[aeiouy]/.test(s) ? "qu'" : "que ") + s;
  return s;
}
// Accepted answers for a person, with agreement enforced for il/elle/ils/elles.
export function conjAnswers(form, pron) {
  if (!form.includes("(")) return [form];
  if (pron === "il" || pron === "ils") return [form.replace(/\((e|s)\)/g, (m, g) => (pron === "ils" && g === "s" ? "s" : ""))];
  if (pron === "elle" || pron === "elles") return [form.replace(/\((e|s)\)/g, "$1")];
  return [form];
}
