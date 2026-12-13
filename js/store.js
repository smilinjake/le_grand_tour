// Persistent learner state (localStorage) + spaced-repetition scheduling.

const KEY = "grandtour.v1";
const DAY = 864e5;

function defaults() {
  return {
    v: 1,
    created: Date.now(),
    onboarded: false,
    profile: {
      name: "",
      agree: "both", // "m" | "f" | "both"
      goal: 50, // daily XP goal
      rate: 0.95, // speech rate
      immersion: "auto", // auto | en | bi | fr
      sound: true,
      speaking: true,
      avatar: "🧳",
      theme: "classic",
      voice: "",
    },
    xp: 0,
    euros: 0,
    streak: { count: 0, best: 0, last: null, freezes: 0 },
    days: {}, // dayKey -> xp
    goalMet: {}, // dayKey -> true
    units: {}, // unitId -> { done: [lessonKey], best: {lessonKey: pct} }
    unlocked: 0, // placement: highest unit index unlocked without completing earlier ones
    cards: {}, // itemId -> SRS card
    ach: {}, // achievementId -> timestamp
    stats: {
      lessons: 0, perfect: 0, spoken: 0, answered: 0, correct: 0, bestCombo: 0,
      readings: 0, scenes: 0, bosses: 0, reviews: 0, conj: 0, chronoBest: 0,
      listened: 0, eurosEarned: 0, owl: 0, lark: 0, minutes: 0,
    },
    quests: { day: null, list: [] },
    shop: { owned: ["classic"], boostUntil: 0 },
    speakOffUntil: 0,
  };
}

function merge(d, s) {
  for (const k of Object.keys(s)) {
    const sv = s[k], dv = d[k];
    if (sv && typeof sv === "object" && !Array.isArray(sv) && dv && typeof dv === "object" && !Array.isArray(dv)) {
      d[k] = merge(dv, sv);
    } else d[k] = sv;
  }
  return d;
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return merge(defaults(), JSON.parse(raw));
  } catch (e) {
    console.warn("Could not load saved progress", e);
  }
  return defaults();
}

export const state = load();

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Could not save progress", e);
  }
}
export function resetAll() {
  try { localStorage.removeItem(KEY); } catch {}
  location.hash = "";
  location.reload();
}
export const exportData = () => JSON.stringify(state);
export function importData(str) {
  const o = JSON.parse(str);
  if (!o || typeof o !== "object" || !o.profile || !o.cards) throw new Error("Not a Grand Tour save file");
  localStorage.setItem(KEY, JSON.stringify(o));
  location.reload();
}

// ---------- unit progress ----------
export function unitState(id) {
  return state.units[id] || (state.units[id] = { done: [], best: {} });
}
export const lessonDone = (uid, key) => (state.units[uid]?.done || []).includes(key);
export function markLesson(uid, key, pct) {
  const u = unitState(uid);
  if (!u.done.includes(key)) u.done.push(key);
  u.best[key] = Math.max(u.best[key] || 0, pct);
}

// ---------- SRS (SM-2 flavoured) ----------
// card: e=ease, i=interval(days), r=reps in a row, l=lapses, d=due ts, s=first seen, c=correct, w=wrong
export function srsUpdate(id, ok, quality = 1) {
  const now = Date.now();
  const c = state.cards[id] || (state.cards[id] = { e: 2.5, i: 0, r: 0, l: 0, d: now, s: now, c: 0, w: 0 });
  if (ok) {
    c.c++;
    c.r++;
    c.i = c.r === 1 ? 1 : c.r === 2 ? 3 : Math.max(c.i + 1, Math.round(c.i * c.e * (quality < 1 ? 0.6 : 1)));
    c.e = Math.max(1.3, Math.min(3, c.e + (quality < 1 ? -0.05 : 0.05)));
    c.d = now + c.i * DAY;
  } else {
    c.w++;
    c.l++;
    c.r = 0;
    c.i = 0;
    c.e = Math.max(1.3, c.e - 0.2);
    c.d = now + 10 * 60 * 1000;
  }
  return c;
}
// Gently seed cards for units the learner tested out of.
export function srsSeed(id) {
  if (state.cards[id]) return;
  const now = Date.now();
  state.cards[id] = { e: 2.5, i: 3, r: 2, l: 0, d: now + 3 * DAY, s: now, c: 1, w: 0 };
}
export function strength(id) {
  const c = state.cards[id];
  if (!c) return 0;
  if (c.i < 1) return 1;
  if (c.i <= 2) return 2;
  if (c.i <= 6) return 3;
  if (c.i <= 20) return 4;
  return 5;
}
export const isDue = (id, now = Date.now()) => !!state.cards[id] && state.cards[id].d <= now;
