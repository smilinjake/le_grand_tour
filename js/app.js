// Le Grand Tour — app shell, router and screens.
import { h, on, dayKey, addDays, shuffle, pick, sample, seeded, norm, deaccent } from "./util.js";
import { state, save, resetAll, exportData, importData, strength, lessonDone } from "./store.js";
import { T, TB, immersion, IMMERSION_LABELS } from "./i18n.js";
import { say, sfx, ttsAvailable, sttAvailable, frenchVoices } from "./speech.js";
import * as C from "./course.js";
import { levelInfo, refreshStreak, dailyQuests, questText, todayXP, activeToday, ACH, SHOP, buy, boostActive, checkAchievements, gainXP, addEuros, markActivity, questBump } from "./game.js";
import { modal, toast, ring, confetti, confirmBox } from "./ui.js";
import { play, postcardEl } from "./player.js";
import { fmt, enShow, audioBtn, genderTag } from "./exercises.js";

const app = document.getElementById("app");
let pendingLevelUp = null;
let scrollToCurrent = true;

// ---------------------------------------------------------------- boot
async function boot() {
  await C.loadCourse();
  applyTheme();
  if (!C.UNITS.length) {
    app.replaceChildren(h("div", { class: "boot" }, h("p", null, "Course content failed to load. Check the console.")));
    return;
  }
  refreshStreak();
  dailyQuests();
  wireEvents();
  window.addEventListener("hashchange", route);
  if (!state.onboarded) return onboarding();
  route();
}

function applyTheme() {
  document.documentElement.dataset.theme = state.profile.theme || "classic";
}

function wireEvents() {
  on("toast", (t) => toast(t));
  on("achievement", (a) => {
    toast({ icon: a.icon, title: T("Achievement unlocked!", "Trophée débloqué !"), text: `${T(a.en, a.fr)} · +15 €`, cls: "gold" });
    sfx.coin();
  });
  on("levelup", (info) => {
    if (document.body.classList.contains("playing")) pendingLevelUp = info;
    else levelUpModal(info);
  });
}

function levelUpModal(info) {
  sfx.levelup();
  confetti(200);
  modal(h("div", { class: "levelup" },
    h("div", { class: "lu-badge" }, info.level),
    h("h2", null, T("Level up!", "Niveau supérieur !")),
    h("p", null, T(`You're now level ${info.level} — “${info.fr}” (${info.en}).`, `Vous êtes maintenant au niveau ${info.level} — « ${info.fr} ».`)),
    h("div", { class: "sum-pill coins" }, "💶 +20 €")), { cls: "small" });
}

// ---------------------------------------------------------------- router
const ROUTES = { map: mapScreen, review: reviewScreen, verbs: verbsScreen, carnet: carnetScreen, album: albumScreen, shop: shopScreen, profile: profileScreen };
function route() {
  if (!state.onboarded) return;
  const name = (location.hash.replace(/^#\/?/, "") || "map").split("/")[0];
  const screen = ROUTES[name] ? name : "map";
  applyTheme();
  app.replaceChildren(header(screen), h("main", { class: "main screen-" + screen }, ROUTES[screen]()));
  if (screen === "map" && scrollToCurrent) {
    scrollToCurrent = false;
    requestAnimationFrame(() => document.querySelector(".stop.current")?.scrollIntoView({ block: "center", behavior: "smooth" }));
  } else if (screen !== "map") window.scrollTo(0, 0);
  if (pendingLevelUp) {
    const info = pendingLevelUp;
    pendingLevelUp = null;
    setTimeout(() => levelUpModal(info), 300);
  }
}
const afterSession = () => {
  scrollToCurrent = true;
  route();
};

function header(active) {
  const li = levelInfo();
  const goalPct = Math.min(1, todayXP() / state.profile.goal);
  const due = C.dueItems().length;
  const tabs = [
    ["map", "🗺️", "Journey", "Voyage"], ["review", "🔁", "Review", "Révision"], ["verbs", "✍️", "Verbs", "Verbes"],
    ["carnet", "📒", "Notebook", "Carnet"], ["album", "💌", "Postcards", "Album"], ["shop", "🛍️", "Shop", "Boutique"],
    ["profile", state.profile.avatar || "🧳", "Profile", "Profil"],
  ];
  return h("header", { class: "topbar" },
    h("div", { class: "tb-in" },
      h("a", { class: "brand", href: "#/map" }, h("span", { class: "flag" }), h("span", { class: "brand-name" }, "Le Grand Tour")),
      h("nav", { class: "tabs" }, tabs.map(([id, icon, en, fr]) =>
        h("a", { class: "tab" + (active === id ? " active" : ""), href: "#/" + id, title: en },
          h("span", { class: "ti" }, icon), h("span", { class: "tl" }, T(en, fr)),
          id === "review" && due ? h("span", { class: "badge" }, due > 99 ? "99+" : due) : null))),
      h("div", { class: "stats" },
        h("div", { class: "stat streak" + (activeToday() ? " lit" : ""), title: T("Day streak — study every day to grow it", "Série de jours — étudiez chaque jour pour l'allonger") },
          h("span", { class: "flame" }, "🔥"), state.streak.count, state.streak.freezes ? h("small", { class: "frz" }, "🧊" + state.streak.freezes) : null),
        h("a", { class: "stat", href: "#/shop", title: T("Euros — spend them in the shop", "Euros — à dépenser à la boutique") }, "💶 ", state.euros),
        h("a", { class: "stat lvl", href: "#/profile", title: `${T("Level", "Niveau")} ${li.level} · ${li.into}/${li.need} XP` },
          h("span", { class: "lvl-n" }, li.level), h("span", { class: "lvl-bar" }, h("i", { style: `width:${Math.round(li.pct * 100)}%` }))),
        h("div", { class: "stat goal", title: T(`Daily goal: ${todayXP()}/${state.profile.goal} XP`, `Objectif du jour : ${todayXP()}/${state.profile.goal} XP`) },
          ring(goalPct, 30, 4, goalPct >= 1 ? "full" : ""), h("span", { class: "goal-ico" }, goalPct >= 1 ? "✓" : "🎯")),
        boostActive() ? h("div", { class: "stat boost", title: T("Double XP active", "Double XP actif") }, "⚡×2") : null)));
}

const pageHead = (icon, en, fr, sub) =>
  h("div", { class: "page-head" }, h("div", { class: "ph-ico" }, icon), h("div", null, TB(en, fr, "h1"), sub ? h("p", { class: "muted" }, sub) : null));

// ---------------------------------------------------------------- lessons
function startLesson(u, key) {
  const s = C.buildLesson(u, key);
  if (!s.exercises.length) return toast({ icon: "🤷", title: T("Nothing to practise here yet", "Rien à pratiquer ici pour l'instant") });
  play(s, { onExit: afterSession, onRetry: () => startLesson(u, key) });
}
function startReview(kind) {
  if (C.learnedItems().length < 4) return toast({ icon: "📒", title: T("Learn a few words first", "Apprenez d'abord quelques mots"), text: T("Complete your first lesson to unlock practice.", "Terminez votre première leçon pour débloquer l'entraînement.") });
  const s = C.buildReview(kind);
  play(s, { onExit: afterSession });
}
function nextLesson(u) {
  const L = C.lessonsOf(u);
  return L.find((l, i) => C.lessonUnlocked(u, i) && !lessonDone(u.id, l.key)) || L[0];
}

// ---------------------------------------------------------------- map
function mapScreen() {
  const cur = C.currentUnit();
  const path = h("section", { class: "journey" });
  let lastLevel = null;
  C.UNITS.forEach((u, i) => {
    if (u.level !== lastLevel) {
      lastLevel = u.level;
      const m = C.LEVEL_META[u.level];
      if (m.via) path.append(h("div", { class: "via" }, h("span", { class: "via-ico" }, m.via[0]), T(m.via[2], m.via[1])));
      path.append(h("div", { class: "level-banner lv-" + u.level },
        h("span", { class: "lv-tag" }, u.level),
        h("div", null, h("b", null, T(m.en, m.fr)), h("small", null, levelBlurb(u.level))),
        h("span", { class: "lv-ico" }, m.icon)));
    }
    path.append(stopEl(u, u === cur, i));
  });
  path.append(h("div", { class: "finish-flag" }, "🏁 ", T("The end of the Grand Tour… and the start of your life in French.", "La fin du Grand Tour… et le début de votre vie en français.")));
  const side = h("aside", { class: "side" }, heroCard(cur), goalCard(), questsCard(), practiceCard(), francePanel(cur), phraseOfDay());
  return h("div", { class: "map-layout" }, path, side);
}
const levelBlurb = (lv) => ({
  A1: T("Complete beginner → survival French", "Grand débutant → le français de survie"),
  A2: T("Past tenses, daily life, travelling on your own", "Le passé, la vie quotidienne, voyager seul"),
  B1: T("Opinions, stories, the subjunctive — independent speaker", "Opinions, récits, subjonctif — locuteur indépendant"),
})[lv];

function stopEl(u, isCur, i) {
  const unlocked = C.unitUnlocked(u), done = C.unitDone(u), prog = C.unitProgress(u);
  const c = C.CITIES[u.city];
  const x = Math.round(Math.sin(i * 0.85) * 34);
  return h("div", { class: "stop" + (done ? " done" : "") + (unlocked ? "" : " locked") + (isCur ? " current" : ""), style: `--x:${x}%;--c1:${c.c1};--c2:${c.c2}` },
    h("button", { class: "stop-btn", type: "button", "aria-label": u.title, onclick: () => (unlocked ? openUnit(u) : toast({ icon: "🔒", title: T("Not yet!", "Pas encore !"), text: T("Clear the previous stop's challenge to travel here.", "Réussissez le défi de l'étape précédente pour venir ici.") })) },
      ring(prog, 96, 7, done ? "gold" : ""),
      h("span", { class: "stop-ico" }, unlocked ? u.icon : "🔒"),
      done ? h("span", { class: "stop-check" }, "✓") : null),
    isCur ? h("div", { class: "here" }, "📍 ", T("You are here", "Vous êtes ici")) : null,
    h("div", { class: "stop-label" }, h("b", null, u.title), h("small", null, u.place)));
}

function heroCard(u) {
  const c = C.CITIES[u.city];
  const nl = nextLesson(u);
  const allDone = C.UNITS.every(C.unitDone);
  return h("div", { class: "card hero", style: `--c1:${c.c1};--c2:${c.c2}` },
    h("div", { class: "hero-top" },
      h("span", { class: "hero-ico" }, u.icon),
      h("div", null, h("small", null, `${u.level} · ${T("Stop", "Étape")} ${u.index + 1} · ${u.place}`), h("h2", null, u.title), h("div", { class: "hero-en" }, u.titleEn))),
    h("p", { class: "hero-scene" }, allDone ? T("You've completed the whole Grand Tour. Keep your French sharp with reviews, verbs and Chrono!", "Vous avez terminé le Grand Tour ! Gardez votre français en forme avec les révisions, les verbes et le Chrono.") : u.scene),
    h("div", { class: "row gap wrap" },
      h("button", { class: "btn light big", type: "button", onclick: () => startLesson(u, nl.key) }, "▶ ", nl.icon, " ", T(nl.en, nl.fr)),
      h("button", { class: "btn ghost-light", type: "button", onclick: () => openUnit(u) }, T("Stop details", "Détails de l'étape"))));
}

function openUnit(u) {
  const c = C.CITIES[u.city];
  const L = C.lessonsOf(u);
  modal((close) => h("div", { class: "unit-sheet", style: `--c1:${c.c1};--c2:${c.c2}` },
    h("div", { class: "us-head" },
      h("div", { class: "us-ico" }, u.icon),
      h("div", null,
        h("small", null, `${u.level} · ${T("Stop", "Étape")} ${u.index + 1}/${C.UNITS.length} · ${u.place}`),
        h("h2", null, u.title),
        h("div", null, `${u.titleEn} — ${u.topic}`))),
    h("div", { class: "us-body" },
      h("p", { class: "us-scene" }, u.scene),
      u.goals?.length ? h("div", { class: "us-goals" }, h("b", null, T("By the end of this stop you can:", "À la fin de cette étape, vous saurez :")), h("ul", null, u.goals.map((g) => h("li", null, g)))) : null,
      h("div", { class: "lesson-list" }, L.map((l, i) => {
        const done = lessonDone(u.id, l.key), unl = C.lessonUnlocked(u, i);
        const best = state.units[u.id]?.best?.[l.key];
        const boss = l.key === "boss";
        const sub = boss && !C.unitDone(u)
          ? T("3 hearts · pass to unlock the next stop — or try it now to test out", "3 cœurs · réussissez pour débloquer la suite — ou tentez-le maintenant")
          : immersion() === "en" ? l.fr : l.en;
        return h("button", { class: "lesson-row" + (done ? " done" : "") + (unl ? "" : " locked") + (boss ? " boss" : ""), type: "button", disabled: !unl, onclick: () => { close(); startLesson(u, l.key); } },
          h("span", { class: "lr-ico" }, unl ? l.icon : "🔒"),
          h("span", { class: "lr-text" }, h("b", null, T(l.en, l.fr)), h("small", null, sub)),
          h("span", { class: "lr-state" }, done ? (best != null ? `✓ ${best}%` : "✓") : unl ? "▶" : ""));
      })),
      C.unitDone(u) ? h("div", { class: "us-postcard" }, h("p", { class: "muted" }, T("Your postcard from this stop (tap to flip):", "Votre carte postale de cette étape (touchez pour la retourner) :")), postcardEl(u)) : null)
  ), { cls: "wide" });
}

function goalCard() {
  const today = todayXP(), goal = state.profile.goal, pct = Math.min(1, today / goal);
  const week = Array.from({ length: 7 }, (_, i) => addDays(dayKey(), i - 6));
  const max = Math.max(goal, ...week.map((d) => state.days[d] || 0));
  const dayNames = ["D", "L", "M", "M", "J", "V", "S"];
  return h("div", { class: "card goal-card" },
    h("div", { class: "gc-ring" }, ring(pct, 84, 9, pct >= 1 ? "full" : ""), h("div", { class: "gc-num" }, h("b", null, today), h("small", null, "/" + goal + " XP"))),
    h("div", { class: "gc-info" },
      TB("Daily goal", "Objectif du jour", "h3"),
      h("p", { class: "muted small" }, pct >= 1 ? T("Goal reached — magnifique! 🎉", "Objectif atteint — magnifique ! 🎉") : T(`${goal - today} XP to go`, `Encore ${goal - today} XP`)),
      h("div", { class: "week" }, week.map((d) => {
        const v = state.days[d] || 0;
        return h("div", { class: "wk-day" + (d === dayKey() ? " today" : "") + (v >= goal ? " met" : ""), title: `${d}: ${v} XP` },
          h("div", { class: "wk-bar" }, h("i", { style: `height:${Math.round((v / max) * 100)}%` })),
          h("small", null, dayNames[new Date(d + "T12:00").getDay()]));
      }))));
}

function questsCard() {
  const qs = dailyQuests();
  return h("div", { class: "card" },
    h("div", { class: "card-title" }, TB("Daily quests", "Quêtes du jour", "h3"), h("small", { class: "muted" }, T("reset at midnight", "renouvelées à minuit"))),
    h("div", { class: "quests" }, qs.map((q) => h("div", { class: "quest" + (q.done ? " done" : "") },
      h("span", { class: "q-ico" }, q.done ? "✅" : q.def.icon),
      h("div", { class: "q-main" }, h("div", null, questText(q)), h("div", { class: "q-bar" }, h("i", { style: `width:${Math.round((q.prog / q.target) * 100)}%` }))),
      h("span", { class: "q-rew" }, q.done ? "✓" : `${q.prog}/${q.target}`, h("small", null, ` · ${q.def.reward}€`))))));
}

function practiceCard() {
  const n = C.learnedItems().length, due = C.dueItems().length;
  return h("div", { class: "card" },
    h("div", { class: "card-title" }, TB("Practice", "Entraînement", "h3")),
    h("div", { class: "practice-grid" },
      h("button", { class: "pr-tile" + (due ? " hot" : ""), type: "button", disabled: n < 4, onclick: () => startReview("due") }, h("span", null, "🔁"), h("b", null, T("Review", "Révision")), h("small", null, due ? T(`${due} due`, `${due} à revoir`) : T("all fresh", "tout est frais"))),
      h("button", { class: "pr-tile", type: "button", disabled: n < 4, onclick: startChrono }, h("span", null, "⏱️"), h("b", null, "Chrono"), h("small", null, T(`best ${state.stats.chronoBest}`, `record ${state.stats.chronoBest}`))),
      h("button", { class: "pr-tile", type: "button", disabled: n < 4, onclick: () => startReview("listen") }, h("span", null, "👂"), h("b", null, T("Listening", "Écoute")), h("small", null, T("ears only", "les oreilles"))),
      h("a", { class: "pr-tile", href: "#/verbs" }, h("span", null, "✍️"), h("b", null, T("Verbs", "Verbes")), h("small", null, T("conjugation gym", "salle de conjugaison")))));
}

function phraseOfDay() {
  const unlocked = C.UNITS.filter(C.unitUnlocked);
  const phrases = unlocked.flatMap(C.phrasesOf);
  if (!phrases.length) return null;
  const p = phrases[Math.floor(seeded(dayKey())() * phrases.length)];
  return h("div", { class: "card pod" },
    h("small", { class: "kicker" }, "☕ ", T("Phrase of the day", "L'expression du jour")),
    h("div", { class: "pod-fr" }, audioBtn(p.fr), h("span", null, fmt(p.fr))),
    h("div", { class: "muted" }, p.en));
}

// France outline (lon, lat) — simplified.
const OUTLINE = [[2.37, 51.05], [2.55, 51.09], [3.1, 50.78], [3.65, 50.45], [4.2, 50.28], [4.82, 50.15], [4.85, 49.8], [5.45, 49.5], [5.95, 49.45], [6.5, 49.45], [7.0, 49.2], [7.6, 49.1], [8.2, 48.97], [7.8, 48.5], [7.6, 47.95], [7.55, 47.5], [7.0, 47.45], [6.85, 47.0], [6.4, 46.75], [6.1, 46.45], [6.2, 46.15], [6.8, 46.4], [6.85, 45.95], [7.1, 45.75], [6.65, 45.15], [7.05, 44.85], [6.85, 44.5], [7.0, 44.15], [7.55, 43.8], [7.3, 43.6], [6.9, 43.45], [6.6, 43.15], [6.0, 43.05], [5.4, 43.2], [4.85, 43.4], [4.2, 43.45], [3.6, 43.3], [3.1, 43.0], [3.05, 42.5], [2.5, 42.35], [1.75, 42.45], [0.7, 42.8], [0.0, 42.7], [-0.7, 42.9], [-1.4, 43.05], [-1.8, 43.38], [-1.5, 43.6], [-1.25, 44.45], [-1.2, 45.1], [-1.25, 45.7], [-1.15, 46.15], [-1.75, 46.5], [-2.15, 46.9], [-2.2, 47.25], [-2.8, 47.5], [-3.5, 47.7], [-4.35, 47.8], [-4.7, 48.1], [-4.75, 48.45], [-4.4, 48.65], [-3.6, 48.75], [-3.0, 48.8], [-2.6, 48.55], [-2.0, 48.64], [-1.5, 48.65], [-1.6, 49.0], [-1.9, 49.7], [-1.35, 49.7], [-1.15, 49.35], [-0.2, 49.3], [0.2, 49.45], [0.1, 49.6], [1.0, 49.95], [1.55, 50.35], [1.6, 50.85], [1.9, 50.97]];
const CORSICA = [[8.55, 42.37], [8.7, 42.0], [8.8, 41.6], [9.2, 41.37], [9.4, 41.9], [9.45, 42.45], [9.35, 43.0], [9.1, 42.7], [8.7, 42.55]];
const LABEL = { paris: [8, -6, "start"], lyon: [8, 4, "start"], annecy: [8, 12, "start"], marseille: [6, 14, "start"], avignon: [-6, -8, "end"], montpellier: [-8, 12, "end"], bordeaux: [-8, 4, "end"], saintemilion: [7, -6, "start"], toulouse: [0, 16, "middle"], saintmalo: [-6, -8, "end"], montstmichel: [8, 12, "start"], strasbourg: [-8, -8, "end"], lille: [8, 4, "start"] };
const proj = ([lon, lat]) => [((lon + 5.2) * 0.69 * 40).toFixed(1), ((51.3 - lat) * 40).toFixed(1)];

function francePanel(cur) {
  const pts = (arr) => arr.map((p) => proj(p).join(",")).join(" ");
  const seq = [];
  C.UNITS.forEach((u) => (seq.length && seq[seq.length - 1].city === u.city ? seq[seq.length - 1].units.push(u) : seq.push({ city: u.city, units: [u] })));
  let lines = "";
  for (let i = 1; i < seq.length; i++) {
    const a = C.CITIES[seq[i - 1].city], b = C.CITIES[seq[i].city];
    const [x1, y1] = proj([a.lon, a.lat]), [x2, y2] = proj([b.lon, b.lat]);
    lines += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${seq[i].units.some(C.unitUnlocked) ? "trav" : "todo"}"/>`;
  }
  let dots = "";
  for (const [key, city] of Object.entries(C.CITIES)) {
    const us = C.UNITS.filter((u) => u.city === key);
    if (!us.length) continue;
    const [x, y] = proj([city.lon, city.lat]);
    const st = key === cur.city ? "cur" : us.every(C.unitDone) ? "done" : us.some(C.unitUnlocked) ? "open" : "locked";
    const [dx, dy, anchor] = LABEL[key] || [8, 4, "start"];
    dots += `<g class="city ${st}"><circle cx="${x}" cy="${y}" r="${st === "cur" ? 7 : 5}"/>${st === "cur" ? `<circle cx="${x}" cy="${y}" r="7" class="pulse"/>` : ""}<text x="${+x + dx}" y="${+y + dy}" text-anchor="${anchor}">${city.name}</text></g>`;
  }
  const svg = `<svg viewBox="0 0 420 405" class="france" role="img" aria-label="Map of your route through France">
    <polygon points="${pts(OUTLINE)}" class="land"/><polygon points="${pts(CORSICA)}" class="land"/>
    ${lines}${dots}</svg>`;
  return h("div", { class: "card map-card" }, h("div", { class: "card-title" }, TB("Your route", "Votre itinéraire", "h3"), h("small", { class: "muted" }, `${C.UNITS.filter(C.unitDone).length}/${C.UNITS.length} ${T("stops", "étapes")}`)), h("div", { html: svg }));
}

// ---------------------------------------------------------------- review hub
function reviewScreen() {
  const learned = C.learnedItems(), due = C.dueItems();
  if (learned.length < 4) {
    return h("div", { class: "page" }, pageHead("🔁", "Review", "Révision"), empty("📒", T("Your review deck fills up as you learn. Complete your first lesson!", "Votre paquet de révision se remplit au fil des leçons. Terminez votre première leçon !")));
  }
  const dist = [0, 0, 0, 0, 0, 0];
  learned.forEach((it) => dist[strength(it.id)]++);
  const labels = [null, ["New", "Nouveau"], ["Fragile", "Fragile"], ["Growing", "En cours"], ["Solid", "Solide"], ["Mastered", "Maîtrisé"]];
  const maxD = Math.max(1, ...dist);
  const tile = (icon, title, sub, fn, cls = "") => h("button", { class: "big-tile " + cls, type: "button", onclick: fn }, h("span", { class: "bt-ico" }, icon), h("b", null, title), h("small", null, sub));
  return h("div", { class: "page" },
    pageHead("🔁", "Review", "Révision", T("Spaced repetition brings each word back just before you'd forget it. A few minutes a day keeps everything alive.", "La répétition espacée ramène chaque mot juste avant l'oubli. Quelques minutes par jour suffisent.")),
    h("div", { class: "grid3" },
      bigStat(learned.length, T("words & phrases learned", "mots et expressions appris")),
      bigStat(due.length, T("due right now", "à revoir maintenant")),
      bigStat(Math.round((100 * learned.filter((i) => strength(i.id) >= 4).length) / learned.length) + "%", T("in long-term memory", "en mémoire à long terme"))),
    h("div", { class: "card" },
      TB("Memory strength", "Force de mémorisation", "h3"),
      h("div", { class: "strength-bars" }, [1, 2, 3, 4, 5].map((s) =>
        h("div", { class: "sb s" + s }, h("div", { class: "sb-col" }, h("i", { style: `height:${Math.round((dist[s] / maxD) * 100)}%` })), h("b", null, dist[s]), h("small", null, T(...labels[s])))))),
    h("div", { class: "tiles" },
      tile("🔁", T("Daily review", "Révision du jour"), due.length ? T(`${due.length} cards due`, `${due.length} cartes à revoir`) : T("Nothing due — practise anyway", "Rien d'urgent — entraînez-vous quand même"), () => startReview("due"), due.length ? "primary" : ""),
      tile("🎯", T("Weak spots", "Points faibles"), T("Drill the words you miss most", "Les mots qui vous résistent"), () => startReview("weak")),
      tile("👂", T("Listening workout", "Écoute intensive"), T("Dictation & ear training", "Dictées et oreille"), () => startReview("listen")),
      tile("⏱️", "Chrono", T(`60-second sprint · best ${state.stats.chronoBest}`, `Sprint de 60 s · record ${state.stats.chronoBest}`), startChrono)));
}
const bigStat = (n, label) => h("div", { class: "card big-stat" }, h("b", null, n), h("small", null, label));
const empty = (icon, text) => h("div", { class: "card empty" }, h("div", { class: "big-emoji" }, icon), h("p", null, text), h("a", { class: "btn primary", href: "#/map" }, T("Go to the journey", "Aller au voyage")));

// ---------------------------------------------------------------- chrono mini-game
function startChrono() {
  let items = C.learnedItems().filter((i) => i.kind === "v");
  if (items.length < 6) items = C.UNITS.filter(C.unitUnlocked).flatMap(C.vocabOf);
  if (items.length < 4) return;
  let time = 60, score = 0, combo = 0, best = 0, timer = null, over = false, q = null;
  const firstEn = (s) => String(s).split(";")[0].trim();
  const root = h("div", { class: "player chrono" });
  const timeBar = h("i");
  const scoreEl = h("div", { class: "pxp" }, "0");
  const comboEl = h("div", { class: "combo" });
  const stage = h("div", { class: "pstage" });
  const close = () => { clearInterval(timer); document.removeEventListener("keydown", onKey); root.remove(); document.body.classList.remove("playing"); afterSession(); };
  root.append(h("div", { class: "ptop" }, h("button", { class: "pclose", type: "button", onclick: () => (over ? close() : end()) }, "✕"), h("div", { class: "pbar time" }, timeBar), comboEl, scoreEl), stage);
  document.body.append(root);
  document.body.classList.add("playing");
  const onKey = (e) => {
    if (/^[1-4]$/.test(e.key)) stage.querySelector(`.choice[data-k="${e.key}"]`)?.click();
    if (e.key === "Escape") over ? close() : end();
    if (e.key === "Enter" && over) stage.querySelector(".btn.primary")?.click();
  };
  document.addEventListener("keydown", onKey);

  function next() {
    const it = pick(items);
    const dir = Math.random() < 0.5 ? "fr" : "en";
    const others = shuffle(items.filter((x) => x.id !== it.id && firstEn(x.en) !== firstEn(it.en))).slice(0, 3);
    const opts = shuffle([it, ...others]);
    q = it;
    const box = h("div", { class: "choices" + (dir === "en" ? " fr-choices" : "") });
    opts.forEach((o, i) => {
      const b = h("button", { class: "choice", type: "button", dataset: { k: String(i + 1) } }, h("span", { class: "kbd" }, i + 1), h("span", { class: "ct" }, dir === "fr" ? firstEn(o.en) : fmt(o.fr)));
      b.onclick = () => {
        if (over) return;
        if (o.id === it.id) {
          combo++;
          best = Math.max(best, combo);
          score += combo >= 5 ? 2 : 1;
          sfx.correct();
          b.classList.add("right");
          if (combo % 5 === 0) { time = Math.min(60, time + 3); sfx.combo(combo); }
        } else {
          combo = 0;
          time = Math.max(0, time - 4);
          sfx.wrong();
          b.classList.add("wrong");
        }
        scoreEl.textContent = score;
        comboEl.textContent = combo >= 3 ? `🔥 ${combo}` : "";
        comboEl.classList.toggle("on", combo >= 3);
        setTimeout(() => !over && next(), 220);
      };
      box.append(b);
    });
    stage.replaceChildren(h("div", { class: "ex enter" },
      h("div", { class: "ex-head" }, h("h2", null, "⏱️ Chrono")),
      h("div", { class: "prompt " + (dir === "fr" ? "fr" : "en") }, dir === "fr" ? fmt(it.fr) : enShow(it.en)), box));
  }
  function end() {
    if (over) return;
    over = true;
    clearInterval(timer);
    const record = score > state.stats.chronoBest;
    state.stats.chronoBest = Math.max(state.stats.chronoBest, score);
    state.stats.bestCombo = Math.max(state.stats.bestCombo, best);
    const g = gainXP(score * 3);
    const eur = Math.floor(score / 5);
    if (eur) addEuros(eur);
    questBump("combo", best);
    if (score > 0) markActivity();
    save();
    checkAchievements();
    save();
    sfx.complete();
    if (record && score > 0) confetti();
    stage.replaceChildren(h("div", { class: "summary enter" },
      h("div", { class: "sum-hero" }, record && score > 0 ? "🥇" : "⏱️"),
      h("h2", null, record && score > 0 ? T("New record!", "Nouveau record !") : T("Time's up!", "Temps écoulé !")),
      h("div", { class: "sum-stats" },
        h("div", { class: "sum-stat" }, h("div", { class: "ss-ico" }, "🎯"), h("b", null, score), h("small", null, T("points", "points"))),
        h("div", { class: "sum-stat" }, h("div", { class: "ss-ico" }, "🔥"), h("b", null, best), h("small", null, T("best combo", "meilleur combo"))),
        h("div", { class: "sum-stat" }, h("div", { class: "ss-ico" }, "⭐"), h("b", null, g), h("small", null, "XP"))),
      eur ? h("div", { class: "sum-pill coins" }, `💶 +${eur} €`) : null,
      h("div", { class: "row center gap" },
        h("button", { class: "btn", type: "button", onclick: () => { close(); startChrono(); } }, T("Play again", "Rejouer")),
        h("button", { class: "btn primary big", type: "button", onclick: close }, T("Continue", "Continuer")))));
  }
  // countdown
  let n = 3;
  const count = () => {
    stage.replaceChildren(h("div", { class: "countdown" }, n || "Partez !"));
    sfx.tick();
    if (n-- > 0) setTimeout(count, 650);
    else setTimeout(() => {
      next();
      timer = setInterval(() => {
        time -= 0.1;
        timeBar.style.width = `${(time / 60) * 100}%`;
        timeBar.parentElement.classList.toggle("low", time < 10);
        if (time <= 0) end();
      }, 100);
    }, 500);
  };
  count();
}

// ---------------------------------------------------------------- verbs
const verbPrefs = { tenses: new Set(["present"]), verbs: null, mode: "type" };
function verbsScreen() {
  if (!C.VERBS.length) return h("div", { class: "page" }, pageHead("✍️", "Verbs", "Verbes"), empty("✍️", "Verb tables failed to load."));
  const avail = C.VERBS.filter((v) => C.verbLevelUnlocked(v.level));
  const tenses = C.TENSES;
  if (!verbPrefs.verbs) verbPrefs.verbs = new Set(avail.filter((v) => v.level === "A1").slice(0, 10).map((v) => v.inf));
  for (const t of [...verbPrefs.tenses]) if (!C.tenseUnlocked(tenses.find((x) => x.key === t))) verbPrefs.tenses.delete(t);
  if (!verbPrefs.tenses.size) verbPrefs.tenses.add("present");
  const chip = (label, active, onToggle, locked, title) => {
    const b = h("button", { class: "chip" + (active ? " on" : "") + (locked ? " locked" : ""), type: "button", disabled: locked, title }, locked ? "🔒 " : "", label);
    b.onclick = () => { b.classList.toggle("on", onToggle()); updateStart(); };
    return b;
  };
  const startBtn = h("button", { class: "btn primary big", type: "button" });
  const updateStart = () => {
    const ok = verbPrefs.verbs.size && verbPrefs.tenses.size;
    startBtn.disabled = !ok;
    startBtn.textContent = ok ? T(`Start · ${verbPrefs.verbs.size} verbs × ${verbPrefs.tenses.size} tense(s)`, `Commencer · ${verbPrefs.verbs.size} verbes × ${verbPrefs.tenses.size} temps`) : T("Pick at least one verb and tense", "Choisissez au moins un verbe et un temps");
  };
  startBtn.onclick = () => {
    const vs = C.VERBS.filter((v) => verbPrefs.verbs.has(v.inf));
    play(C.buildConj(vs, [...verbPrefs.tenses], 15, verbPrefs.mode), { onExit: afterSession });
  };
  updateStart();
  const verbChips = h("div", { class: "chips" });
  const drawVerbChips = () => verbChips.replaceChildren(...["A1", "A2", "B1"].map((lv) => {
    const vs = C.VERBS.filter((v) => v.level === lv);
    const unl = C.verbLevelUnlocked(lv);
    return h("div", { class: "chip-group" }, h("span", { class: "cg-label" }, lv), vs.map((v) =>
      chip(v.inf, verbPrefs.verbs.has(v.inf), () => (verbPrefs.verbs.has(v.inf) ? (verbPrefs.verbs.delete(v.inf), false) : (verbPrefs.verbs.add(v.inf), true)), !unl, v.en)));
  }));
  drawVerbChips();
  const setAll = (fn) => { verbPrefs.verbs = new Set(avail.filter(fn).map((v) => v.inf)); drawVerbChips(); updateStart(); };
  const modeSel = h("div", { class: "seg" }, [["type", "⌨️ ", "Type it", "Saisie"], ["mc", "☝️ ", "Multiple choice", "QCM"]].map(([k, ic, en, fr]) => {
    const b = h("button", { class: "seg-b" + (verbPrefs.mode === k ? " on" : ""), type: "button" }, ic, T(en, fr));
    b.onclick = () => { verbPrefs.mode = k; [...modeSel.children].forEach((x) => x.classList.toggle("on", x === b)); };
    return b;
  }));

  // reference table
  const refBox = h("div", { class: "ref-table" });
  const sel = h("select", { class: "select" }, avail.map((v) => h("option", { value: v.inf }, `${v.inf} — ${v.en}`)));
  const drawRef = () => {
    const v = C.VERBS.find((x) => x.inf === sel.value);
    if (!v) return;
    refBox.replaceChildren(...tenses.filter(C.tenseUnlocked).map((t) => h("div", { class: "rt-tense" },
      h("h4", null, t.fr, h("small", null, " · " + t.en)),
      h("div", { class: "rt-forms" }, v[t.key].map((f, p) => {
        if (!f) return null;
        const pron = v.inf === "falloir" ? "il" : ["je", "tu", "il/elle/on", "nous", "vous", "ils/elles"][p];
        const subj = C.subjectFor(pron.split("/")[0], f, t.key).replace(/^(que |qu')?il /, (m) => m.replace("il ", pron + " ")).replace(/^(que |qu')?ils /, (m) => m.replace("ils ", pron + " "));
        return h("button", { class: "rt-form", type: "button", onclick: () => say(C.subjectFor(pron.split("/")[0], f, t.key) + f) }, h("span", { class: "muted" }, subj), h("b", null, f));
      })))));
  };
  sel.onchange = drawRef;
  drawRef();
  const lockedTenseTitle = (t) => {
    const u = C.unitById(t.unit);
    return u ? T(`Unlocks at stop ${u.index + 1}: ${u.title}`, `Se débloque à l'étape ${u.index + 1} : ${u.title}`) : "";
  };
  return h("div", { class: "page" },
    pageHead("✍️", "Conjugation gym", "Salle de conjugaison", T("Tenses unlock as the journey teaches them. Pick verbs and tenses, then drill.", "Les temps se débloquent au fil du voyage. Choisissez verbes et temps, puis entraînez-vous.")),
    h("div", { class: "card" },
      TB("Tenses", "Temps", "h3"),
      h("div", { class: "chips" }, tenses.map((t) => {
        const unl = C.tenseUnlocked(t);
        return chip(T(t.en, t.fr), verbPrefs.tenses.has(t.key), () => (verbPrefs.tenses.has(t.key) ? (verbPrefs.tenses.delete(t.key), false) : (verbPrefs.tenses.add(t.key), true)), !unl, unl ? t.en : lockedTenseTitle(t));
      })),
      h("div", { class: "row between wrap gap" }, TB("Verbs", "Verbes", "h3"),
        h("div", { class: "row gap" },
          h("button", { class: "link", type: "button", onclick: () => setAll((v) => ["être", "avoir", "aller", "faire", "pouvoir", "vouloir", "prendre", "venir", "devoir", "savoir"].includes(v.inf)) }, T("Top 10", "Top 10")),
          h("button", { class: "link", type: "button", onclick: () => setAll(() => true) }, T("All", "Tous")),
          h("button", { class: "link", type: "button", onclick: () => setAll(() => false) }, T("None", "Aucun")))),
      verbChips,
      h("div", { class: "row between wrap gap mt" }, modeSel, startBtn)),
    h("div", { class: "card" }, h("div", { class: "row between wrap gap" }, TB("Verb tables", "Tableaux de conjugaison", "h3"), sel), h("p", { class: "muted small" }, T("Tap any form to hear it.", "Touchez une forme pour l'écouter.")), refBox));
}

// ---------------------------------------------------------------- notebook
function carnetScreen() {
  const learned = C.learnedItems();
  if (!learned.length) return h("div", { class: "page" }, pageHead("📒", "Notebook", "Carnet"), empty("📒", T("Every word you learn lands here, with its pronunciation and memory strength.", "Chaque mot appris arrive ici, avec sa prononciation et sa force de mémorisation.")));
  let filter = "all", query = "";
  const list = h("div", { class: "word-list" });
  const draw = () => {
    const q = deaccent(norm(query));
    const rows = learned.filter((it) => (filter === "all" || (filter === "p" ? it.kind === "p" : filter === "weak" ? strength(it.id) <= 2 : C.unitById(it.unit).level === filter)))
      .filter((it) => !q || deaccent(norm(it.fr)).includes(q) || norm(it.en).includes(q));
    list.replaceChildren(...rows.slice(0, 400).map((it) => {
      const s = strength(it.id), u = C.unitById(it.unit);
      return h("div", { class: "word-row" },
        audioBtn(it.fr),
        h("div", { class: "wr-main" }, h("b", { class: it.g ? "g-" + it.g : "" }, fmt(it.fr)), " ", genderTag(it), h("div", { class: "muted small" }, enShow(it.en))),
        h("div", { class: "wr-meta" }, h("span", { class: "pips", title: T(`Memory strength ${s}/5`, `Force ${s}/5`) }, [1, 2, 3, 4, 5].map((i) => h("i", { class: i <= s ? "on s" + s : "" }))), h("small", { class: "muted" }, `${u.icon} ${u.level}`)));
    }), rows.length ? null : h("p", { class: "muted center" }, T("No matches.", "Aucun résultat.")));
  };
  const search = h("input", { class: "answer search", type: "search", placeholder: T("Search French or English…", "Chercher en français ou en anglais…") });
  search.oninput = () => { query = search.value; draw(); };
  const filters = h("div", { class: "seg" }, [["all", T("All", "Tout")], ["A1", "A1"], ["A2", "A2"], ["B1", "B1"], ["p", T("Phrases", "Expressions")], ["weak", T("Weak", "Fragiles")]].map(([k, label]) => {
    const b = h("button", { class: "seg-b" + (k === filter ? " on" : ""), type: "button" }, label);
    b.onclick = () => { filter = k; [...filters.children].forEach((x) => x.classList.toggle("on", x === b)); draw(); };
    return b;
  }));
  draw();
  const total = ITEMS_TOTAL();
  return h("div", { class: "page" },
    pageHead("📒", "Notebook", "Carnet de vocabulaire", T(`${learned.length} of ${total} course words & phrases learned.`, `${learned.length} mots et expressions appris sur ${total}.`)),
    h("div", { class: "card" }, h("div", { class: "row gap wrap" }, search, filters), list));
}
const ITEMS_TOTAL = () => C.ITEMS.size;

// ---------------------------------------------------------------- album
function albumScreen() {
  const n = C.UNITS.filter(C.unitDone).length;
  return h("div", { class: "page" },
    pageHead("💌", "Postcard album", "Album de cartes postales", T(`${n}/${C.UNITS.length} collected — clear a stop's challenge to earn its postcard. Tap a card to flip it.`, `${n}/${C.UNITS.length} collectionnées — réussissez le défi d'une étape pour gagner sa carte. Touchez une carte pour la retourner.`)),
    h("div", { class: "album" }, C.UNITS.map((u) => postcardEl(u, { locked: !C.unitDone(u) }))));
}

// ---------------------------------------------------------------- shop
function shopScreen() {
  const greet = "Bonjour ! Bienvenue dans ma boutique. Qu'est-ce qui vous ferait plaisir ?";
  return h("div", { class: "page" },
    pageHead("🛍️", "Shop", "La Boutique", T(`You have 💶 ${state.euros} €. Earn euros from lessons, quests, achievements and level-ups.`, `Vous avez 💶 ${state.euros} €. Gagnez des euros avec les leçons, quêtes, trophées et niveaux.`)),
    h("div", { class: "card shopkeeper" }, h("span", { class: "big-emoji" }, "🧑‍🎨"), h("div", null, h("div", { class: "fr" }, audioBtn(greet), " ", greet), h("small", { class: "muted" }, "Hello! Welcome to my shop. What would you like?"))),
    h("div", { class: "shop-grid" }, SHOP.map((it) => {
      const owned = it.kind === "theme" && state.shop.owned.includes(it.id);
      const active = it.kind === "theme" && state.profile.theme === it.id;
      const extra = it.id === "freeze" ? ` (${state.streak.freezes}/3)` : it.id === "boost" && boostActive() ? T(" — active!", " — actif !") : "";
      const b = h("button", { class: "btn " + (active ? "" : "primary"), type: "button", disabled: active || (!owned && (state.euros < it.price || (it.id === "freeze" && state.streak.freezes >= 3))) },
        active ? T("Active", "Actif") : owned ? T("Apply", "Appliquer") : it.price ? `💶 ${it.price} €` : T("Free", "Gratuit"));
      b.onclick = () => {
        if (owned) { state.profile.theme = it.id; save(); route(); return; }
        if (buy(it)) { sfx.coin(); toast({ icon: it.icon, title: T("Purchased!", "Acheté !"), text: T(it.en, it.fr) }); route(); }
      };
      return h("div", { class: "card shop-item" + (active ? " active" : "") },
        h("div", { class: "si-ico" }, it.icon), h("b", null, T(it.en, it.fr) + extra), h("p", { class: "muted small" }, T(it.den, it.dfr)), b);
    })));
}

// ---------------------------------------------------------------- profile & settings
const AVATARS = ["🧳", "🎒", "🥐", "🧀", "🍷", "🚲", "🎨", "📸", "🗼", "⛵", "🦊", "🐓", "🐱", "🌻", "☕", "🎻"];
function profileScreen() {
  const li = levelInfo();
  const s = state.stats;
  const acc = s.answered ? Math.round((100 * s.correct) / s.answered) : 0;
  const avatarBtn = h("button", { class: "avatar-big", type: "button", title: T("Change avatar", "Changer d'avatar") }, state.profile.avatar);
  avatarBtn.onclick = () => modal((close) => h("div", null, TB("Choose your avatar", "Choisissez votre avatar", "h3"),
    h("div", { class: "avatar-grid" }, AVATARS.map((a) => h("button", { class: "avatar-opt", type: "button", onclick: () => { state.profile.avatar = a; save(); close(); route(); } }, a)))), { cls: "small" });
  const days = Array.from({ length: 84 }, (_, i) => addDays(dayKey(), i - 83));
  const heat = (v) => (!v ? 0 : v < 30 ? 1 : v < 80 ? 2 : v < 150 ? 3 : 4);
  return h("div", { class: "page" },
    h("div", { class: "card profile-card" },
      avatarBtn,
      h("div", null,
        h("h1", null, state.profile.name || "Voyageur"),
        h("div", { class: "muted" }, `${T("Level", "Niveau")} ${li.level} · ${li.fr}`, immersion() === "en" ? ` (${li.en})` : ""),
        h("div", { class: "xp-bar" }, h("i", { style: `width:${Math.round(li.pct * 100)}%` })),
        h("small", { class: "muted" }, `${li.into} / ${li.need} XP ${T("to the next level", "jusqu'au niveau suivant")} · ${state.xp} XP ${T("total", "au total")}`))),
    h("div", { class: "grid4" },
      bigStat(`🔥 ${state.streak.count}`, T(`day streak (best ${state.streak.best})`, `jours de série (record ${state.streak.best})`)),
      bigStat(`📚 ${C.learnedItems().length}`, T("words & phrases", "mots et expressions")),
      bigStat(`🎯 ${acc}%`, T("accuracy", "précision")),
      bigStat(`⏱️ ${Math.round(s.minutes)}`, T("minutes studied", "minutes d'étude")),
      bigStat(`📘 ${s.lessons}`, T("sessions completed", "séances terminées")),
      bigStat(`🎤 ${s.spoken}`, T("phrases spoken", "phrases prononcées")),
      bigStat(`💌 ${C.UNITS.filter(C.unitDone).length}`, T("postcards", "cartes postales")),
      bigStat(`🏆 ${Object.keys(state.ach).length}/${ACH.length}`, T("achievements", "trophées"))),
    h("div", { class: "card" }, TB("Activity — last 12 weeks", "Activité — 12 dernières semaines", "h3"),
      h("div", { class: "heatmap" }, days.map((d) => h("i", { class: "h" + heat(state.days[d]), title: `${d} · ${state.days[d] || 0} XP` })))),
    h("div", { class: "card" }, TB("Achievements", "Trophées", "h3"),
      h("div", { class: "ach-grid" }, ACH.map((a) => {
        const got = !!state.ach[a.id];
        return h("div", { class: "ach" + (got ? " got" : ""), title: T(a.den, a.dfr) }, h("div", { class: "ach-ico" }, got ? a.icon : "🔒"), h("b", null, T(a.en, a.fr)), h("small", null, T(a.den, a.dfr)));
      }))),
    settingsCard());
}

function settingsCard() {
  const p = state.profile;
  const field = (labelEn, labelFr, control) => h("label", { class: "field" }, h("span", null, T(labelEn, labelFr)), control);
  const select = (value, opts, onChange) => {
    const s = h("select", { class: "select" }, opts.map(([v, label]) => h("option", { value: v, selected: String(v) === String(value) }, label)));
    s.onchange = () => { onChange(s.value); save(); };
    return s;
  };
  const toggle = (value, onChange) => {
    const t = h("input", { type: "checkbox", class: "switch", checked: !!value });
    t.onchange = () => { onChange(t.checked); save(); };
    return t;
  };
  const nameIn = h("input", { class: "answer", value: p.name, maxlength: "24" });
  nameIn.onchange = () => { p.name = nameIn.value.trim(); save(); };
  const voices = frenchVoices();
  const fileIn = h("input", { type: "file", accept: ".json,application/json", class: "hidden" });
  fileIn.onchange = async () => {
    const f = fileIn.files[0];
    if (!f) return;
    try { importData(await f.text()); } catch (e) { toast({ icon: "⚠️", title: T("Import failed", "Échec de l'import"), text: String(e.message || e) }); }
  };
  return h("div", { class: "card settings" },
    TB("Settings", "Réglages", "h3"),
    field("Your name", "Votre prénom", nameIn),
    field("Agreement for your own sentences", "Accord pour vos phrases", select(p.agree, [["both", T("Show both — allé(e)", "Les deux — allé(e)")], ["m", T("Masculine — allé", "Masculin — allé")], ["f", T("Feminine — allée", "Féminin — allée")]], (v) => (p.agree = v))),
    field("Daily goal", "Objectif quotidien", select(p.goal, [[20, T("Relaxed · 20 XP", "Détente · 20 XP")], [50, T("Regular · 50 XP", "Régulier · 50 XP")], [100, T("Serious · 100 XP", "Sérieux · 100 XP")], [150, T("Intense · 150 XP", "Intense · 150 XP")]], (v) => (p.goal = Number(v)))),
    field("Interface language (immersion)", "Langue de l'interface (immersion)", select(p.immersion, Object.entries(IMMERSION_LABELS).map(([k, [en, fr]]) => [k, T(en, fr)]), (v) => { p.immersion = v; route(); })),
    field("French voice", "Voix française", voices.length
      ? select(p.voice, [["", T("Automatic (best available)", "Automatique (la meilleure)")], ...voices.map((v) => [v.name, `${v.name} (${v.lang})`])], (v) => { p.voice = v; say("Bonjour ! Voici ma voix."); })
      : h("span", { class: "muted small" }, ttsAvailable() ? T("No French voice found yet — your browser may load one shortly.", "Aucune voix française pour l'instant.") : T("Speech synthesis isn't supported in this browser.", "La synthèse vocale n'est pas disponible."))),
    field("Speech speed", "Vitesse de la voix", select(p.rate, [[0.75, T("Slow", "Lente")], [0.95, T("Natural", "Naturelle")], [1.1, T("Fast", "Rapide")]], (v) => { p.rate = Number(v); say("Je parle à cette vitesse."); })),
    field("Sound effects", "Effets sonores", toggle(p.sound, (v) => (p.sound = v))),
    field("Speaking exercises (microphone)", "Exercices oraux (micro)", sttAvailable() ? toggle(p.speaking, (v) => (p.speaking = v)) : h("span", { class: "muted small" }, T("Not supported in this browser — try Chrome or Edge.", "Non disponible dans ce navigateur — essayez Chrome ou Edge."))),
    h("div", { class: "row gap wrap mt" },
      h("button", { class: "btn", type: "button", onclick: () => {
        const blob = new Blob([exportData()], { type: "application/json" });
        const a = h("a", { href: URL.createObjectURL(blob), download: `grand-tour-${dayKey()}.json` });
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      } }, "💾 ", T("Export progress", "Exporter la progression")),
      h("button", { class: "btn", type: "button", onclick: () => fileIn.click() }, "📂 ", T("Import progress", "Importer")),
      fileIn,
      h("button", { class: "btn danger", type: "button", onclick: async () => {
        if (await confirmBox({ title: T("Reset everything?", "Tout réinitialiser ?"), text: T("This erases all progress on this device.", "Cela efface toute la progression sur cet appareil."), yes: T("Reset", "Réinitialiser"), no: T("Cancel", "Annuler"), danger: true })) resetAll();
      } }, "🗑️ ", T("Reset", "Réinitialiser"))));
}

// ---------------------------------------------------------------- onboarding
function onboarding() {
  const data = { name: "", agree: "both", goal: 50, start: "A1" };
  let step = 0;
  const steps = [
    () => h("div", { class: "ob-step" },
      h("div", { class: "ob-hero" }, h("div", { class: "flag big" }), h("h1", null, "Le Grand Tour"), h("p", { class: "lead" }, "Learn French on a journey around France — from your very first ", h("i", null, "bonjour"), " to real conversations.")),
      h("div", { class: "ob-features" },
        feat("🗺️", "24 stops, A1 → B1", "Paris, Lyon, the Alps, Provence, Bordeaux, Brittany, Strasbourg… each stop is a unit with its own story."),
        feat("🎭", "Live the language", "Role-play scenes with recurring characters, graded readings, and native-voice audio on every word."),
        feat("🧠", "Built to stick", "Spaced repetition schedules every word you learn, so reviews come back right before you'd forget."),
        feat("🎤", "Speak from day one", "Pronunciation practice with speech recognition, dictation and listening drills."),
        feat("🔥", "Keep the habit", "XP, levels, streaks, daily quests, achievements, postcards and a shop."),
        feat("🇫🇷", "Progressive immersion", "The interface itself slowly switches to French as you progress.")),
      h("button", { class: "btn primary big", type: "button", onclick: nextStep }, "Bon voyage ! →")),
    () => {
      const inp = h("input", { class: "answer big", placeholder: "Alex", maxlength: "24", value: data.name, "data-autofocus": "1" });
      inp.oninput = () => (data.name = inp.value.trim());
      inp.onkeydown = (e) => e.key === "Enter" && nextStep();
      return h("div", { class: "ob-step narrow" },
        h("div", { class: "ob-npc" }, h("span", { class: "avatar", style: "background:#e76f51" }, "👩‍🎨"),
          h("div", { class: "bubble" }, h("div", { class: "who" }, "Camille"), h("div", { class: "fr" }, audioBtn("Salut ! Je suis Camille. Comment tu t'appelles ?"), " Salut ! Je suis Camille. Comment tu t'appelles ?"), h("div", { class: "en shown" }, "Hi! I'm Camille. What's your name?"))),
        h("p", { class: "muted" }, "Camille is your host in Paris. She'll greet you at the station."),
        inp,
        h("button", { class: "btn primary big", type: "button", onclick: nextStep }, "Continue →"));
    },
    () => h("div", { class: "ob-step narrow" },
      h("h2", null, "When you talk about yourself in French…"),
      h("p", { class: "muted" }, "Some French words change with the speaker's gender — ", h("i", null, "je suis allé"), " vs. ", h("i", null, "je suis allée"), ". Which forms should your own lines use?"),
      choiceList([["m", "Masculine forms", "je suis content, je suis allé"], ["f", "Feminine forms", "je suis contente, je suis allée"], ["both", "Show both", "je suis content(e), je suis allé(e)"]], data.agree, (v) => (data.agree = v)),
      h("button", { class: "btn primary big", type: "button", onclick: nextStep }, "Continue →")),
    () => h("div", { class: "ob-step narrow" },
      h("h2", null, "Pick a daily goal"),
      h("p", { class: "muted" }, "Consistency beats intensity. A short session every day builds the habit (and your streak 🔥)."),
      choiceList([[20, "☕ Relaxed", "20 XP · ~5 min a day"], [50, "🚲 Regular", "50 XP · ~10 min a day"], [100, "🚄 Serious", "100 XP · ~20 min a day"], [150, "🚀 Intense", "150 XP · 30+ min a day"]], data.goal, (v) => (data.goal = v)),
      h("button", { class: "btn primary big", type: "button", onclick: nextStep }, "Continue →")),
    () => h("div", { class: "ob-step narrow" },
      h("h2", null, "Where should your journey start?"),
      choiceList([["A1", "🌱 Complete beginner", "Start in Paris with bonjour (recommended)"], ["A2", "🚄 I know the basics", "Present tense, articles, everyday words — start in Lyon (A2)"], ["B1", "⚓ I'm fairly comfortable", "Past tenses & daily conversations — start in Bordeaux (B1)"]], data.start, (v) => (data.start = v)),
      h("p", { class: "muted small" }, "You can always go back to earlier stops, and each stop's challenge lets you test out early."),
      h("button", { class: "btn primary big", type: "button", onclick: nextStep }, "Continue →")),
    () => {
      const status = h("p", { class: "muted small" });
      const test = h("button", { class: "btn big", type: "button", onclick: async () => {
        status.textContent = "Playing…";
        await say("Bonjour et bienvenue en France ! Le voyage commence maintenant.");
        status.textContent = frenchVoices().length ? `Voice: ${frenchVoices()[0].name}. Didn't hear anything? Check your volume.` : "No dedicated French voice found — your browser will do its best. Chrome or Edge give the best results.";
      } }, "🔊 Test the audio");
      return h("div", { class: "ob-step narrow" },
        h("h2", null, "Turn your sound on 🔊"),
        h("p", { class: "muted" }, "Every French word and sentence can be heard. Speaking exercises use your microphone (works best in Chrome or Edge) — you can skip them anytime."),
        test, status,
        !sttAvailable() ? h("p", { class: "warn" }, "This browser doesn't support speech recognition, so speaking exercises will be skipped automatically.") : null,
        h("button", { class: "btn primary big", type: "button", onclick: finishOnboarding }, "🚆 Start the journey"));
    },
  ];
  function nextStep() {
    step++;
    draw();
  }
  function draw() {
    const dots = h("div", { class: "ob-dots" }, steps.map((_, i) => h("i", { class: i === step ? "on" : i < step ? "past" : "" })));
    const el = steps[step]();
    app.replaceChildren(h("div", { class: "onboarding" }, step > 0 ? h("button", { class: "link ob-back", type: "button", onclick: () => { step--; draw(); } }, "← Back") : null, el, dots));
    el.querySelector("[data-autofocus]")?.focus();
  }
  function finishOnboarding() {
    const p = state.profile;
    p.name = data.name || "Alex";
    p.agree = data.agree;
    p.goal = Number(data.goal);
    const startIdx = C.UNITS.findIndex((u) => u.level === data.start);
    state.unlocked = Math.max(0, startIdx);
    state.onboarded = true;
    save();
    app.replaceChildren(h("div", { class: "departure" }, h("div", { class: "train" }, "🚄"), h("p", null, "Prochain arrêt : ", h("b", null, C.UNITS[Math.max(0, startIdx)]?.place || "Paris"))));
    say("Prochain arrêt : " + (C.UNITS[Math.max(0, startIdx)]?.place || "Paris"));
    setTimeout(() => {
      location.hash = "#/map";
      scrollToCurrent = true;
      route();
    }, 2200);
  }
  draw();
}
const feat = (icon, title, text) => h("div", { class: "feat" }, h("span", { class: "feat-ico" }, icon), h("div", null, h("b", null, title), h("p", null, text)));
function choiceList(opts, current, onPick) {
  const box = h("div", { class: "ob-choices" });
  opts.forEach(([v, title, sub]) => {
    const b = h("button", { class: "ob-choice" + (String(v) === String(current) ? " on" : ""), type: "button" }, h("b", null, title), h("small", null, sub));
    b.onclick = () => { onPick(v); [...box.children].forEach((x) => x.classList.toggle("on", x === b)); sfx.pop(); };
    box.append(b);
  });
  return box;
}

boot();
