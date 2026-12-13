// Gamification: XP & levels, euros, streaks, daily goal, daily quests, achievements.
import { state, save } from "./store.js";
import { emit, dayKey, addDays, dayDiff, seeded } from "./util.js";
import { UNITS, unitDone } from "./course.js";
import { T } from "./i18n.js";

// ---------- levels ----------
export const xpForLevel = (n) => 50 * n * (n - 1); // L2 = 100, L3 = 300, L5 = 1000, L10 = 4500
const TITLES = [
  [1, "Touriste", "Tourist"], [3, "Voyageur", "Traveller"], [6, "Flâneur", "Stroller"], [10, "Habitué", "Regular"],
  [15, "Connaisseur", "Connoisseur"], [20, "Francophile", "Francophile"], [26, "Presque local", "Almost a local"],
  [32, "Parisien de cœur", "Parisian at heart"], [40, "Légende du Tour", "Legend of the Tour"],
];
export function levelInfo(xp = state.xp) {
  let n = 1;
  while (xpForLevel(n + 1) <= xp) n++;
  const base = xpForLevel(n), next = xpForLevel(n + 1);
  const t = [...TITLES].reverse().find(([lv]) => n >= lv);
  return { level: n, into: xp - base, need: next - base, pct: (xp - base) / (next - base), fr: t[1], en: t[2] };
}

export const boostActive = () => state.shop.boostUntil > Date.now();

export function gainXP(base) {
  if (base <= 0) return 0;
  const amt = Math.round(base * (boostActive() ? 2 : 1));
  const before = levelInfo().level;
  state.xp += amt;
  const k = dayKey();
  state.days[k] = (state.days[k] || 0) + amt;
  questBump("xp", amt);
  const info = levelInfo();
  if (info.level > before) {
    addEuros(20, true);
    emit("levelup", info);
  }
  if (!state.goalMet[k] && state.days[k] >= state.profile.goal) {
    state.goalMet[k] = true;
    addEuros(10, true);
    emit("toast", { icon: "🎯", title: T("Daily goal reached!", "Objectif du jour atteint !"), text: "+10 €" });
  }
  emit("xp", amt);
  return amt;
}

export function addEuros(n, quiet = false) {
  state.euros += n;
  state.stats.eurosEarned += Math.max(0, n);
  emit("coins", { n, quiet });
}

export const todayXP = () => state.days[dayKey()] || 0;

// ---------- streaks ----------
export function refreshStreak() {
  const s = state.streak;
  if (!s.last) return;
  const today = dayKey();
  const gap = dayDiff(s.last, today);
  if (gap <= 1) return;
  const missed = gap - 1;
  if (s.count > 0 && s.freezes >= missed) {
    s.freezes -= missed;
    s.last = addDays(today, -1);
    emit("toast", { icon: "🧊", title: T("Streak frozen!", "Série protégée !"), text: T(`A streak freeze saved your ${s.count}-day streak.`, `Un gel a sauvé votre série de ${s.count} jours.`) });
  } else if (s.count > 0) {
    emit("toast", { icon: "💔", title: T("Streak lost", "Série perdue"), text: T("Start a new one today!", "Recommencez aujourd'hui !") });
    s.count = 0;
  }
  save();
}
export function markActivity() {
  const k = dayKey(), s = state.streak;
  const hr = new Date().getHours();
  if (hr >= 22 || hr < 4) state.stats.owl++;
  if (hr >= 4 && hr < 7) state.stats.lark++;
  if (s.last === k) return false;
  const gap = s.last ? dayDiff(s.last, k) : 99;
  s.count = gap === 1 ? s.count + 1 : 1;
  s.last = k;
  s.best = Math.max(s.best, s.count);
  emit("streak", s.count);
  return true;
}
export const activeToday = () => state.streak.last === dayKey();

// ---------- daily quests ----------
const QUESTS = [
  { id: "xp", icon: "⭐", en: "Earn {n} XP", fr: "Gagner {n} XP", n: [60, 120, 200], reward: 10 },
  { id: "lessons", icon: "📘", en: "Complete {n} lessons", fr: "Terminer {n} leçons", n: [1, 2, 3], reward: 10 },
  { id: "combo", icon: "🔥", en: "Reach a combo of {n}", fr: "Atteindre un combo de {n}", n: [6, 10, 15], reward: 12, max: true },
  { id: "speak", icon: "🎤", en: "Say {n} phrases out loud", fr: "Prononcer {n} phrases", n: [3, 5], reward: 15, speak: true },
  { id: "review", icon: "🔁", en: "Review {n} words", fr: "Réviser {n} mots", n: [8, 15], reward: 12, needsCards: true },
  { id: "perfect", icon: "💎", en: "Finish a lesson with no mistakes", fr: "Terminer une leçon sans faute", n: [1], reward: 15 },
  { id: "conj", icon: "✍️", en: "Conjugate {n} verbs correctly", fr: "Conjuguer {n} verbes correctement", n: [10, 20], reward: 12 },
  { id: "listen", icon: "👂", en: "Ace {n} listening exercises", fr: "Réussir {n} exercices d'écoute", n: [5, 10], reward: 10 },
];
export function dailyQuests() {
  const k = dayKey();
  if (state.quests.day !== k) {
    const rnd = seeded(k + (state.profile.name || ""));
    const avail = QUESTS.filter((q) => !(q.speak && !state.profile.speaking) && !(q.needsCards && Object.keys(state.cards).length < 10));
    const picked = [];
    const xp = avail.find((q) => q.id === "xp");
    picked.push(xp);
    const rest = avail.filter((q) => q !== xp);
    while (picked.length < 3 && rest.length) picked.push(rest.splice(Math.floor(rnd() * rest.length), 1)[0]);
    state.quests = {
      day: k,
      list: picked.map((q) => ({ id: q.id, target: q.n[Math.floor(rnd() * q.n.length)], prog: 0, done: false })),
    };
    save();
  }
  return state.quests.list.map((q) => ({ ...q, def: QUESTS.find((d) => d.id === q.id) }));
}
export function questText(q) {
  return T(q.def.en, q.def.fr).replace("{n}", q.target);
}
export function questBump(id, amt = 1) {
  if (state.quests.day !== dayKey()) dailyQuests();
  for (const q of state.quests.list) {
    if (q.id !== id || q.done) continue;
    const def = QUESTS.find((d) => d.id === id);
    q.prog = def.max ? Math.max(q.prog, amt) : q.prog + amt;
    if (q.prog >= q.target) {
      q.prog = q.target;
      q.done = true;
      addEuros(def.reward, true);
      emit("toast", { icon: def.icon, title: T("Quest complete!", "Quête accomplie !"), text: `${T(def.en, def.fr).replace("{n}", q.target)} · +${def.reward} €` });
    }
  }
}

// ---------- achievements ----------
const levelDone = (lv) => {
  const us = UNITS.filter((u) => u.level === lv);
  return us.length > 0 && us.every(unitDone);
};
const postcards = () => UNITS.filter(unitDone).length;
const words = (s) => Object.keys(s.cards).length;
export const ACH = [
  { id: "first", icon: "🎒", fr: "Premiers pas", en: "First steps", dfr: "Terminer une première leçon", den: "Complete your first lesson", test: (s) => s.stats.lessons >= 1 },
  { id: "perfect", icon: "💎", fr: "Sans faute", en: "Flawless", dfr: "Une leçon sans aucune erreur", den: "Finish a lesson with zero mistakes", test: (s) => s.stats.perfect >= 1 },
  { id: "perfect10", icon: "👑", fr: "Perfectionniste", en: "Perfectionist", dfr: "10 leçons sans faute", den: "10 flawless lessons", test: (s) => s.stats.perfect >= 10 },
  { id: "combo10", icon: "🔥", fr: "En feu", en: "On fire", dfr: "Combo de 10 bonnes réponses", den: "10 correct answers in a row", test: (s) => s.stats.bestCombo >= 10 },
  { id: "combo30", icon: "☄️", fr: "Inarrêtable", en: "Unstoppable", dfr: "Combo de 30", den: "30 correct answers in a row", test: (s) => s.stats.bestCombo >= 30 },
  { id: "streak3", icon: "📅", fr: "Bonne habitude", en: "Good habit", dfr: "Série de 3 jours", den: "3-day streak", test: (s) => s.streak.best >= 3 },
  { id: "streak7", icon: "🗓️", fr: "Une semaine !", en: "One week!", dfr: "Série de 7 jours", den: "7-day streak", test: (s) => s.streak.best >= 7 },
  { id: "streak30", icon: "🏅", fr: "Inébranlable", en: "Unshakeable", dfr: "Série de 30 jours", den: "30-day streak", test: (s) => s.streak.best >= 30 },
  { id: "words50", icon: "📚", fr: "Vocabulaire en herbe", en: "Budding vocabulary", dfr: "50 mots et expressions", den: "Learn 50 words & phrases", test: (s) => words(s) >= 50 },
  { id: "words200", icon: "🧠", fr: "Tête bien pleine", en: "Well-stocked mind", dfr: "200 mots et expressions", den: "Learn 200 words & phrases", test: (s) => words(s) >= 200 },
  { id: "words450", icon: "🏛️", fr: "Dictionnaire vivant", en: "Walking dictionary", dfr: "450 mots et expressions", den: "Learn 450 words & phrases", test: (s) => words(s) >= 450 },
  { id: "speak1", icon: "🎤", fr: "Première parole", en: "First words", dfr: "Prononcer une phrase", den: "Say a phrase out loud", test: (s) => s.stats.spoken >= 1 },
  { id: "speak50", icon: "🗣️", fr: "Bavard", en: "Chatterbox", dfr: "50 phrases prononcées", den: "Say 50 phrases out loud", test: (s) => s.stats.spoken >= 50 },
  { id: "boss1", icon: "🏆", fr: "Premier défi", en: "First challenge", dfr: "Réussir un défi d'étape", den: "Pass a stage challenge", test: (s) => s.stats.bosses >= 1 },
  { id: "A1", icon: "🗼", fr: "Parisien en herbe", en: "Paris complete", dfr: "Terminer le niveau A1", den: "Complete level A1", test: () => levelDone("A1") },
  { id: "A2", icon: "🌿", fr: "Grand voyageur", en: "Seasoned traveller", dfr: "Terminer le niveau A2", den: "Complete level A2", test: () => levelDone("A2") },
  { id: "B1", icon: "🎓", fr: "Le Grand Tour", en: "The Grand Tour", dfr: "Terminer le niveau B1", den: "Complete level B1", test: () => levelDone("B1") },
  { id: "reader", icon: "📰", fr: "Rat de bibliothèque", en: "Bookworm", dfr: "Lire 5 textes", den: "Finish 5 readings", test: (s) => s.stats.readings >= 5 },
  { id: "actor", icon: "🎭", fr: "Comédien", en: "Actor", dfr: "Jouer 10 scènes", den: "Play 10 role-play scenes", test: (s) => s.stats.scenes >= 10 },
  { id: "conj100", icon: "✍️", fr: "Conjugueur", en: "Conjugator", dfr: "100 formes verbales correctes", den: "100 correct verb forms", test: (s) => s.stats.conj >= 100 },
  { id: "review100", icon: "🔁", fr: "Mémoire d'éléphant", en: "Elephant memory", dfr: "100 révisions", den: "Review 100 cards", test: (s) => s.stats.reviews >= 100 },
  { id: "owl", icon: "🦉", fr: "Oiseau de nuit", en: "Night owl", dfr: "Étudier après 22 h", den: "Study after 10 pm", test: (s) => s.stats.owl >= 1 },
  { id: "lark", icon: "🐓", fr: "Lève-tôt", en: "Early bird", dfr: "Étudier avant 7 h", den: "Study before 7 am", test: (s) => s.stats.lark >= 1 },
  { id: "chrono25", icon: "⏱️", fr: "Rapide comme l'éclair", en: "Lightning fast", dfr: "25 points au Chrono", den: "Score 25 in Chrono", test: (s) => s.stats.chronoBest >= 25 },
  { id: "level10", icon: "⭐", fr: "Habitué", en: "Regular", dfr: "Atteindre le niveau 10", den: "Reach level 10", test: (s) => levelInfo(s.xp).level >= 10 },
  { id: "cards8", icon: "💌", fr: "Collectionneur", en: "Collector", dfr: "8 cartes postales", den: "Collect 8 postcards", test: () => postcards() >= 8 },
  { id: "cards24", icon: "🗺️", fr: "Tour de France", en: "Tour de France", dfr: "Les 24 cartes postales", den: "Collect all 24 postcards", test: () => postcards() >= 24 },
];
export function checkAchievements() {
  const fresh = [];
  for (const a of ACH) {
    if (!state.ach[a.id] && a.test(state)) {
      state.ach[a.id] = Date.now();
      fresh.push(a);
      addEuros(15, true);
      emit("achievement", a);
    }
  }
  if (fresh.length) save();
  return fresh;
}

// ---------- shop ----------
export const SHOP = [
  { id: "freeze", icon: "🧊", fr: "Gel de série", en: "Streak freeze", dfr: "Protège votre série si vous manquez un jour (max 3).", den: "Protects your streak if you miss a day (max 3).", price: 40, kind: "consumable" },
  { id: "boost", icon: "⚡", fr: "Double XP · 15 min", en: "Double XP · 15 min", dfr: "Toutes vos XP comptent double pendant 15 minutes.", den: "All XP counts double for 15 minutes.", price: 60, kind: "consumable" },
  { id: "classic", icon: "🗼", fr: "Thème Affiche", en: "Poster theme", dfr: "Le thème d'origine, couleur papier.", den: "The original paper-poster look.", price: 0, kind: "theme" },
  { id: "nuit", icon: "🌙", fr: "Thème Nuit parisienne", en: "Paris by night theme", dfr: "Un thème sombre, étoilé.", den: "A dark, starry theme.", price: 100, kind: "theme" },
  { id: "lavande", icon: "💜", fr: "Thème Lavande", en: "Lavender theme", dfr: "Les champs de Provence.", den: "The fields of Provence.", price: 120, kind: "theme" },
  { id: "ocean", icon: "🌊", fr: "Thème Côte bretonne", en: "Breton coast theme", dfr: "Embruns et granit rose.", den: "Sea spray and pink granite.", price: 120, kind: "theme" },
];
export function buy(item) {
  if (state.euros < item.price) return false;
  if (item.id === "freeze" && state.streak.freezes >= 3) return false;
  if (item.kind === "theme" && state.shop.owned.includes(item.id)) return false;
  state.euros -= item.price;
  if (item.id === "freeze") state.streak.freezes++;
  if (item.id === "boost") state.shop.boostUntil = Math.max(Date.now(), state.shop.boostUntil) + 15 * 60 * 1000;
  if (item.kind === "theme") {
    state.shop.owned.push(item.id);
    state.profile.theme = item.id;
  }
  save();
  return true;
}
