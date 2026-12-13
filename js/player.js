// The lesson player: runs a queue of exercises with feedback, combos, hearts, XP and SRS updates.
import { h, pick } from "./util.js";
import { RENDER, audioBtn } from "./exercises.js";
import { say, stopSpeaking, stopListening, sfx } from "./speech.js";
import { state, save, srsUpdate, srsSeed, markLesson } from "./store.js";
import { gainXP, addEuros, markActivity, questBump, checkAchievements, boostActive } from "./game.js";
import { T } from "./i18n.js";
import { confirmBox, confetti, floatText } from "./ui.js";
import { refresh, unitDone, vocabOf, phrasesOf, CITIES } from "./course.js";

const PRAISE = ["Bravo !", "Excellent !", "Parfait !", "Super !", "Génial !", "Bien joué !", "Chapeau !", "Impeccable !", "Formidable !", "Très bien !"];
const ANSWERABLE = new Set(["mc", "listen", "type", "dictation", "build", "speak", "drill", "question", "match", "conj"]);

export function postcardEl(u, { locked = false } = {}) {
  const c = CITIES[u.city];
  const pc = u.postcard || {};
  const card = h("div", { class: "postcard" + (locked ? " locked" : ""), style: `--c1:${c.c1};--c2:${c.c2}`, tabindex: locked ? null : "0" },
    h("div", { class: "pc-inner" },
      h("div", { class: "pc-front" },
        h("div", { class: "pc-stamp" }, locked ? "?" : u.icon),
        h("div", { class: "pc-greet" }, "Bons baisers de"),
        h("div", { class: "pc-place" }, locked ? "· · ·" : pc.title || u.place),
        h("div", { class: "pc-level" }, `${u.level} · ${u.index + 1}`)),
      locked ? null : h("div", { class: "pc-back" },
        h("div", { class: "pc-fact" }, pc.fact || ""),
        pc.factFr ? h("div", { class: "pc-factfr" }, audioBtn(pc.factFr), h("span", null, pc.factFr)) : null,
        h("div", { class: "pc-sign" }, "— " + u.place))));
  if (!locked) {
    card.onclick = () => card.classList.toggle("flipped");
    card.onkeydown = (e) => e.key === "Enter" && card.classList.toggle("flipped");
  }
  return card;
}

export function play(session, { onExit, onRetry } = {}) {
  const root = h("div", { class: "player mode-" + session.mode });
  if (session.unit) {
    const c = CITIES[session.unit.city];
    root.style.setProperty("--c1", c.c1);
    root.style.setProperty("--c2", c.c2);
  }
  const queue = session.exercises.slice();
  const maxLives = session.lives || 0;
  let lives = maxLives, doneCount = 0, combo = 0, maxCombo = 0, xp = 0, correct = 0, answered = 0, mistakes = 0;
  let cur = null, checkFn = null, mode = "idle", answeredCur = false, lastRequeued = null;
  const first = new Map();
  const t0 = Date.now();

  const barFill = h("i");
  const comboEl = h("div", { class: "combo" });
  const livesEl = maxLives ? h("div", { class: "lives" }) : null;
  const xpEl = h("div", { class: "pxp" });
  const top = h("div", { class: "ptop" },
    h("button", { class: "pclose", type: "button", "aria-label": "Close", onclick: () => quit() }, "✕"),
    h("div", { class: "pbar" }, barFill), comboEl, livesEl, xpEl);
  const stage = h("div", { class: "pstage" });
  const mainBtn = h("button", { class: "btn primary big", type: "button", onclick: () => onMain() });
  const foot = h("div", { class: "pfoot" }, h("div", { class: "pfoot-in" }, h("div", { class: "ptitle" }, session.title ? T(session.titleEn || session.title, session.title) : ""), mainBtn));
  const fb = h("div", { class: "feedback hidden" });
  root.append(top, stage, foot, fb);
  document.body.append(root);
  document.body.classList.add("playing");

  const ctx = {
    answer,
    setCheck(fn) {
      checkFn = fn;
      mode = "check";
      foot.classList.remove("hidden");
      mainBtn.textContent = T("Check", "Vérifier");
      mainBtn.disabled = true;
    },
    ready(b) {
      if (mode === "check") mainBtn.disabled = !b;
    },
    setContinue(label) {
      checkFn = null;
      mode = "continue";
      foot.classList.remove("hidden");
      mainBtn.textContent = label || T("Continue", "Continuer");
      mainBtn.disabled = false;
    },
    hideFooter() {
      mode = "none";
      foot.classList.add("hidden");
    },
    score(ok, el) {
      answered++;
      if (ok) {
        correct++;
        bumpCombo(true);
        const g = gainXP(8);
        xp += g;
        floatXP(g, el);
      } else {
        mistakes++;
        bumpCombo(false);
      }
      updateTop();
    },
    next: () => advance(),
    onKey: null,
  };

  function updateTop() {
    const remaining = queue.length + (mode === "done" ? 0 : 1);
    barFill.style.width = `${Math.round((doneCount / Math.max(1, doneCount + remaining)) * 100)}%`;
    xpEl.textContent = `${xp} XP${boostActive() ? " ⚡" : ""}`;
    if (livesEl) livesEl.replaceChildren(...Array.from({ length: maxLives }, (_, i) => h("span", { class: i < lives ? "heart" : "heart lost" }, i < lives ? "❤️" : "🖤")));
  }
  function floatXP(g, el) {
    const r = (el || xpEl).getBoundingClientRect();
    floatText(`+${g} XP`, r.left + r.width / 2, r.top);
  }
  function bumpCombo(ok) {
    if (ok) {
      combo++;
      maxCombo = Math.max(maxCombo, combo);
      if (combo >= 3) {
        comboEl.textContent = `🔥 ${combo}`;
        comboEl.classList.remove("pulse");
        void comboEl.offsetWidth;
        comboEl.classList.add("pulse", "on");
        if (combo % 5 === 0) sfx.combo(combo);
      }
    } else {
      combo = 0;
      comboEl.classList.remove("on");
    }
    state.stats.bestCombo = Math.max(state.stats.bestCombo, maxCombo);
    questBump("combo", combo);
  }

  function show() {
    stopSpeaking();
    if (!queue.length) return finish(true);
    cur = queue.shift();
    answeredCur = false;
    ctx.onKey = null;
    fb.className = "feedback hidden";
    foot.classList.remove("hidden");
    let el;
    try {
      el = RENDER[cur.type](cur, ctx);
    } catch (e) {
      console.error("Exercise failed to render", cur, e);
      doneCount++;
      return show();
    }
    el.classList.add("enter");
    stage.replaceChildren(el);
    stage.scrollTop = 0;
    const af = el.querySelector("[data-autofocus]");
    if (af && !matchMedia("(pointer: coarse)").matches) setTimeout(() => af.focus(), 60);
    updateTop();
  }
  function onMain() {
    if (mode === "check" && checkFn && !mainBtn.disabled) {
      const r = checkFn();
      if (r) answer(r);
    } else if (mode === "continue") advance();
  }
  function advance() {
    doneCount++;
    show();
  }

  function answer(res) {
    if (answeredCur) return;
    answeredCur = true;
    for (const id of res.ids || []) if (!first.has(id)) first.set(id, { ok: res.ok && !res.hint, exact: res.exact !== false });
    if (res.skipped) return showFeedback("skip", res);
    answered++;
    state.stats.answered++;
    if (res.ok) {
      correct++;
      state.stats.correct++;
      bumpCombo(true);
      const g = gainXP(res.hint ? 5 : 10 + Math.min(Math.max(combo - 1, 0), 10));
      xp += g;
      floatXP(g, mainBtn);
      if (res.listening) { state.stats.listened++; questBump("listen"); }
      if (res.spoken) { state.stats.spoken++; questBump("speak"); }
      if (res.conj) { state.stats.conj++; questBump("conj"); }
      sfx.correct();
      if (res.say && res.sayOnCorrect !== false) say(res.say);
    } else {
      mistakes++;
      bumpCombo(false);
      sfx.wrong();
      stage.firstElementChild?.classList.add("shake");
      if (maxLives) lives = Math.max(0, lives - 1);
      if (res.say) say(res.say);
      if (session.mode !== "boss" && ANSWERABLE.has(cur.type)) {
        lastRequeued = refresh(cur);
        queue.splice(Math.min(queue.length, 3), 0, lastRequeued);
      }
    }
    updateTop();
    showFeedback(res.ok ? "ok" : "bad", res);
  }

  function showFeedback(kind, res) {
    mode = "feedback";
    foot.classList.add("hidden");
    const title = kind === "ok" ? (res.note ? pick(["Correct !", "Presque parfait !", "Bien !"]) : pick(PRAISE))
      : kind === "skip" ? T("Skipped", "Passé")
      : T("Not quite…", "Pas tout à fait…");
    const outOfLives = kind === "bad" && maxLives && lives === 0;
    const cont = h("button", { class: "btn big " + (kind === "bad" ? "danger" : "success"), type: "button" }, outOfLives ? T("See results", "Voir le résultat") : T("Continue", "Continuer"));
    cont.onclick = () => (outOfLives ? finish(false) : advance());
    const override = kind === "bad" && res.typed && session.mode !== "boss"
      ? h("button", { class: "link", type: "button", onclick: () => overrideCorrect(res) }, T("I was right", "J'avais raison"))
      : null;
    fb.replaceChildren(h("div", { class: "fb-in" },
      h("div", { class: "fb-body" },
        h("div", { class: "fb-title" }, kind === "ok" ? "✔ " : kind === "skip" ? "⏭ " : "✘ ", title),
        res.note ? h("div", { class: "fb-note" }, res.note) : null,
        kind === "bad" && res.answer ? h("div", { class: "fb-label" }, T("Correct answer:", "Bonne réponse :")) : null,
        res.answer ? h("div", { class: "fb-answer" }, res.say ? audioBtn(res.say) : null, h("span", null, res.answer)) : null,
        res.sub ? h("div", { class: "fb-sub" }, res.sub) : null,
        kind === "bad" && res.given ? h("div", { class: "fb-given" }, T("You wrote: ", "Vous avez écrit : "), h("s", null, res.given)) : null),
      h("div", { class: "fb-actions" }, override, cont)));
    fb.className = "feedback " + kind;
  }

  function overrideCorrect(res) {
    const idx = queue.indexOf(lastRequeued);
    if (idx >= 0) queue.splice(idx, 1);
    mistakes = Math.max(0, mistakes - 1);
    correct++;
    for (const id of res.ids || []) first.set(id, { ok: true, exact: false });
    xp += gainXP(10);
    advance();
  }

  function finish(success) {
    stopSpeaking();
    stopListening();
    mode = "done";
    updateTop();
    const secs = Math.round((Date.now() - t0) / 1000);
    const accuracy = answered ? correct / answered : 1;
    const perfect = success && mistakes === 0 && answered > 0;
    first.forEach((r, id) => srsUpdate(id, r.ok, r.exact ? 1 : 0.5));
    let euros = 0, postcard = false;
    if (success) {
      const isBoss = session.mode === "boss";
      xp += gainXP(20 + (perfect ? 15 : 0) + (isBoss ? 30 : 0));
      euros = 5 + (perfect ? 5 : 0) + (isBoss ? 20 : 0);
      state.stats.lessons++;
      if (perfect) { state.stats.perfect++; questBump("perfect"); }
      questBump("lessons");
      if (session.mode === "review") { state.stats.reviews += first.size; questBump("review", first.size); }
      if (session.unit && session.key) {
        const wasDone = unitDone(session.unit);
        markLesson(session.unit.id, session.key, Math.round(accuracy * 100));
        if (session.key === "sc") state.stats.scenes++;
        if (session.key === "rd") state.stats.readings++;
        if (isBoss) {
          state.stats.bosses++;
          [...vocabOf(session.unit), ...phrasesOf(session.unit)].forEach((it) => srsSeed(it.id));
          postcard = !wasDone;
        }
      }
      addEuros(euros);
    }
    state.stats.minutes += secs / 60;
    const newDay = markActivity();
    save();
    checkAchievements();
    save();

    root.classList.add("summary-mode");
    fb.className = "feedback hidden";
    foot.classList.add("hidden");
    const stat = (icon, val, label) => h("div", { class: "sum-stat" }, h("div", { class: "ss-ico" }, icon), h("b", null, val), h("small", null, label));
    const mm = Math.floor(secs / 60), ss = String(secs % 60).padStart(2, "0");
    stage.replaceChildren(h("div", { class: "summary enter" },
      h("div", { class: "sum-hero" }, success ? (perfect ? "🏆" : session.mode === "boss" ? "🎖️" : "🎉") : "💪"),
      h("h2", null, success
        ? session.mode === "boss" ? T("Stage cleared!", "Étape réussie !") : perfect ? T("Flawless!", "Sans faute !") : T("Lesson complete!", "Leçon terminée !")
        : T("So close!", "Presque !")),
      success ? null : h("p", { class: "muted" }, T("You ran out of hearts. Practise the unit's lessons and try again — you've got this.", "Plus de cœurs ! Révisez les leçons de l'étape et réessayez — vous pouvez le faire.")),
      h("div", { class: "sum-stats" },
        stat("⭐", xp, "XP"),
        stat("🎯", Math.round(accuracy * 100) + "%", T("accuracy", "précision")),
        stat("🔥", maxCombo, T("best combo", "meilleur combo")),
        stat("⏱️", `${mm}:${ss}`, T("time", "temps"))),
      euros ? h("div", { class: "sum-pill coins" }, `💶 +${euros} €`) : null,
      newDay ? h("div", { class: "sum-pill streak" }, "🔥 ", T(`Day ${state.streak.count} of your streak!`, `Jour ${state.streak.count} de votre série !`)) : null,
      postcard ? h("div", { class: "sum-postcard" }, h("p", null, "💌 ", T("New postcard! Tap to flip it.", "Nouvelle carte postale ! Touchez-la pour la retourner.")), postcardEl(session.unit)) : null,
      h("div", { class: "row center gap" },
        !success && onRetry ? h("button", { class: "btn", type: "button", onclick: () => { exit(); onRetry(); } }, T("Try again", "Réessayer")) : null,
        h("button", { class: "btn primary big", type: "button", "data-sum": "1", onclick: () => exit() }, T("Continue", "Continuer")))));
    if (success) {
      sfx.complete();
      confetti(postcard ? 220 : 140);
    } else sfx.fail();
  }

  async function quit() {
    if (mode === "done") return exit();
    stopSpeaking();
    const yes = await confirmBox({
      title: T("Leave this lesson?", "Quitter la leçon ?"),
      text: T("Your progress in this lesson will be lost (XP already earned is kept).", "Votre progression dans cette leçon sera perdue (les XP gagnés restent)."),
      yes: T("Leave", "Quitter"), no: T("Keep going", "Continuer"), danger: true,
    });
    if (yes) exit();
  }

  function exit() {
    stopSpeaking();
    stopListening();
    document.removeEventListener("keydown", onKey);
    root.remove();
    document.body.classList.remove("playing");
    save();
    onExit?.();
  }

  function onKey(e) {
    if (document.querySelector(".modal-back")) return;
    if (e.key === "Escape") { e.preventDefault(); return quit(); }
    if (mode === "done") {
      if (e.key === "Enter") { e.preventDefault(); stage.querySelector("[data-sum]")?.click(); }
      return;
    }
    if (ctx.onKey && mode === "check" && ctx.onKey(e)) { e.preventDefault(); return; }
    if (e.key === "Enter") {
      if (document.activeElement?.tagName === "BUTTON" && !document.activeElement.closest(".player")) return;
      e.preventDefault();
      if (mode === "feedback") fb.querySelector(".btn.big")?.click();
      else if (mode === "check" || mode === "continue") onMain();
      return;
    }
    const inInput = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || "");
    if (!inInput && /^[1-9]$/.test(e.key) && mode !== "feedback") {
      const b = stage.querySelector(`.choice[data-k="${e.key}"]:not(:disabled)`);
      if (b) { e.preventDefault(); b.click(); }
    }
  }
  document.addEventListener("keydown", onKey);
  show();
}
