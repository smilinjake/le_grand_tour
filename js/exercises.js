// Exercise renderers. Each takes (exercise, ctx) and returns a DOM element.
// ctx: answer(result) · setCheck(fn) · ready(bool) · setContinue(label) · hideFooter() · score(ok) · next()
import { h, shuffle, tokenize, norm, deaccent, checkFrench, similarity, safeRich, resolveAgreement, pick, hashStr } from "./util.js";
import { say, listen, stopListening, stopSpeaking, ttsAvailable, sfx } from "./speech.js";
import { state, save } from "./store.js";
import { T, TB, immersion } from "./i18n.js";
import { subjectFor, conjAnswers, TENSES } from "./course.js";

export const fmt = (s) => resolveAgreement(String(s ?? "").replace(/\{name\}/g, state.profile.name || "Alex"), state.profile.agree);
const enAlts = (en) => String(en ?? "").split(";").map((s) => s.trim()).filter(Boolean);
export const enShow = (en) => enAlts(en).join(" · ");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const gcls = (it) => (it.g ? " g-" + it.g : "");

export function audioBtn(text, opts = {}) {
  return h("button", {
    class: "audio-btn " + (opts.cls || ""), type: "button", title: T("Listen", "Écouter"), "aria-label": T("Listen", "Écouter"),
    onclick: (e) => { e.stopPropagation(); say(text, opts); },
  }, opts.label || "🔊");
}
const slowBtn = (text) =>
  h("button", { class: "audio-btn slow", type: "button", title: T("Slowly", "Lentement"), onclick: (e) => { e.stopPropagation(); say(text, { rate: 0.6 }); } }, "🐢");
export const genderTag = (it) => (it.g ? h("span", { class: "gtag " + it.g }, it.g === "m" ? "masc." : T("fem.", "fém.")) : null);
const head = (en, fr, sub) => h("div", { class: "ex-head" }, TB(en, fr, "h2"), sub ? h("p", { class: "ex-sub" }, sub) : null);

// ---------- input helpers ----------
const ACCENTS = ["é", "è", "ê", "ë", "à", "â", "ç", "î", "ï", "ô", "ù", "û", "œ"];
function insertAt(inp, s) {
  const a = inp.selectionStart ?? inp.value.length, b = inp.selectionEnd ?? a;
  inp.value = inp.value.slice(0, a) + s + inp.value.slice(b);
  inp.selectionStart = inp.selectionEnd = a + s.length;
  inp.focus();
  inp.dispatchEvent(new Event("input"));
}
const accentBar = (inp) =>
  h("div", { class: "accents" }, ACCENTS.map((a) => h("button", { type: "button", class: "acc", tabindex: "-1", onmousedown: (e) => e.preventDefault(), onclick: () => insertAt(inp, a) }, a)));

function answerInput(ctx, placeholder) {
  const inp = h("input", { class: "answer", type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", lang: "fr", placeholder, "data-autofocus": "1" });
  inp.addEventListener("input", () => ctx.ready(inp.value.trim().length > 0));
  return inp;
}
function hintBtn(inp, target, flag) {
  return h("button", {
    class: "hint", type: "button",
    onclick: () => {
      const t = fmt(target).replace(/\(([a-zé]{1,3})\)/g, "");
      let i = 0;
      const v = inp.value;
      while (i < v.length && i < t.length && deaccent(v[i].toLowerCase()) === deaccent(t[i].toLowerCase())) i++;
      inp.value = t.slice(0, Math.min(t.length, i + 1));
      inp.focus();
      inp.dispatchEvent(new Event("input"));
      flag.used = true;
    },
  }, "💡 ", T("Hint", "Indice"));
}
function noteText(note, best) {
  if (note === "accents") return T(`Watch the accents: ${best}`, `Attention aux accents : ${best}`);
  if (note === "typo") return T(`Small typo — it's “${best}”`, `Petite faute de frappe : « ${best} »`);
  if (note === "article") return T(`Remember the article: ${best}`, `N'oubliez pas l'article : ${best}`);
  return null;
}
function choiceButtons(options, label, onPick) {
  const box = h("div", { class: "choices" });
  let locked = false;
  options.forEach((o, i) => {
    const b = h("button", { class: "choice", type: "button", dataset: { k: String(i + 1) } }, h("span", { class: "kbd" }, i + 1), h("span", { class: "ct" }, label(o)));
    b.onclick = () => {
      if (locked) return;
      locked = true;
      onPick(o, b, box);
    };
    box.append(b);
  });
  return box;
}
const markChoices = (box, isRight, chosen, ok) => {
  [...box.children].forEach((b, i) => {
    if (isRight(i)) b.classList.add("right");
    b.disabled = true;
  });
  if (!ok) chosen.classList.add("wrong");
};

// ---------- renderers ----------
export const RENDER = {
  intro(ex, ctx) {
    const it = ex.item, isP = it.kind === "p";
    setTimeout(() => say(it.fr), 250);
    ctx.setContinue();
    return h("div", { class: "ex ex-intro" },
      head(isP ? "New phrase" : "New word", isP ? "Nouvelle expression" : "Nouveau mot"),
      h("div", { class: "intro-card" },
        h("div", { class: "intro-top" }, audioBtn(it.fr, { cls: "big" }), slowBtn(it.fr)),
        h("div", { class: "intro-fr" + gcls(it) }, fmt(it.fr)),
        genderTag(it),
        h("div", { class: "intro-en" }, enShow(it.en)),
        it.ex ? h("div", { class: "intro-ex" }, audioBtn(it.ex), h("div", null, h("div", { class: "fr" }, fmt(it.ex)), h("div", { class: "en" }, it.exEn || ""))) : null),
      it.g ? h("p", { class: "tip" }, it.g === "m"
        ? T("Tip: learn each noun with its article. This one is masculine (le / un).", "Astuce : apprenez chaque nom avec son article. Celui-ci est masculin (le / un).")
        : T("Tip: learn each noun with its article. This one is feminine (la / une).", "Astuce : apprenez chaque nom avec son article. Celui-ci est féminin (la / une).")) : null);
  },

  mc(ex, ctx) {
    const it = ex.item, frEn = ex.dir === "fr-en";
    ctx.hideFooter();
    if (frEn) setTimeout(() => say(it.fr), 200);
    const prompt = frEn
      ? h("div", { class: "prompt fr" + gcls(it) }, audioBtn(it.fr), h("span", null, fmt(it.fr)))
      : h("div", { class: "prompt en" }, enShow(it.en));
    const box = choiceButtons(ex.options, (o) => (frEn ? enShow(o.en) : fmt(o.fr)), (o, b, box) => {
      const ok = o.id === it.id;
      markChoices(box, (i) => ex.options[i].id === it.id, b, ok);
      ctx.answer({ ok, answer: frEn ? enShow(it.en) : fmt(it.fr), sub: frEn ? fmt(it.fr) : enShow(it.en), say: it.fr, sayOnCorrect: !frEn, ids: [it.id] });
    });
    if (!frEn) box.classList.add("fr-choices");
    return h("div", { class: "ex" }, head(frEn ? "What does this mean?" : "How do you say this in French?", frEn ? "Que veut dire… ?" : "Comment dit-on… ?"), prompt, box);
  },

  listen(ex, ctx) {
    const it = ex.item;
    ctx.hideFooter();
    setTimeout(() => say(it.fr), 250);
    const box = choiceButtons(ex.options, (o) => fmt(o.fr), (o, b, box) => {
      const ok = o.id === it.id;
      markChoices(box, (i) => ex.options[i].id === it.id, b, ok);
      ctx.answer({ ok, answer: fmt(it.fr), sub: enShow(it.en), say: it.fr, sayOnCorrect: false, ids: [it.id], listening: true });
    });
    box.classList.add("fr-choices");
    return h("div", { class: "ex" }, head("Listen and choose what you hear", "Écoutez et choisissez"),
      h("div", { class: "listen-pad" }, audioBtn(it.fr, { cls: "huge", label: "🔊" }), slowBtn(it.fr)), box);
  },

  type(ex, ctx) {
    const it = ex.item, hint = { used: false };
    const inp = answerInput(ctx, it.g ? T("le / la / un / une …", "le / la / un / une …") : T("Type in French…", "Écrivez en français…"));
    ctx.setCheck(() => {
      const r = checkFrench(inp.value, [it.fr], { article: !!it.g });
      return { ok: r.ok, exact: r.exact && !hint.used, hint: hint.used, note: r.ok && !r.exact ? noteText(r.note, fmt(it.fr)) : null, answer: fmt(it.fr), sub: enShow(it.en), say: it.fr, ids: [it.id], typed: true, given: inp.value };
    });
    return h("div", { class: "ex" }, head("Write this in French", "Écrivez en français"),
      h("div", { class: "prompt en" }, enShow(it.en)),
      it.g ? h("p", { class: "ex-sub" }, T("Include the article (le, la, l', un, une…)", "Avec l'article (le, la, l', un, une…)")) : null,
      inp, h("div", { class: "tools" }, accentBar(inp), hintBtn(inp, it.fr, hint)));
  },

  dictation(ex, ctx) {
    const it = ex.item, hint = { used: false };
    setTimeout(() => say(it.fr), 250);
    const inp = answerInput(ctx, T("Type what you hear…", "Écrivez ce que vous entendez…"));
    ctx.setCheck(() => {
      const r = checkFrench(inp.value, [it.fr]);
      return { ok: r.ok, exact: r.exact && !hint.used, hint: hint.used, note: r.ok && !r.exact ? noteText(r.note, fmt(it.fr)) : null, answer: fmt(it.fr), sub: enShow(it.en), say: it.fr, sayOnCorrect: false, ids: [it.id], typed: true, given: inp.value, listening: true };
    });
    return h("div", { class: "ex" }, head("Type what you hear", "Dictée : écrivez ce que vous entendez"),
      h("div", { class: "listen-pad" }, audioBtn(it.fr, { cls: "huge" }), slowBtn(it.fr)),
      inp, h("div", { class: "tools" }, accentBar(inp), hintBtn(inp, it.fr, hint)));
  },

  build(ex, ctx) {
    const sentence = fmt(ex.fr);
    const target = tokenize(sentence);
    const listenMode = !ex.en || Math.random() < 0.3;
    const tiles = shuffle([...target.map((w) => ({ w })), ...(ex.extra || []).map((w) => ({ w }))]);
    const chosen = [];
    const ans = h("div", { class: "build-answer" });
    const bank = h("div", { class: "build-bank" });
    const render = () => {
      ans.replaceChildren(...chosen.map((t) => h("button", { class: "tile", type: "button", onclick: () => { chosen.splice(chosen.indexOf(t), 1); sfx.pop(); render(); } }, t.w)));
      tiles.forEach((t) => t.el.classList.toggle("used", chosen.includes(t)));
      ctx.ready(chosen.length > 0);
    };
    tiles.forEach((t) => {
      t.el = h("button", { class: "tile", type: "button", onclick: () => { if (chosen.includes(t)) return; chosen.push(t); sfx.pop(); render(); } }, t.w);
      bank.append(t.el);
    });
    if (listenMode) setTimeout(() => say(ex.fr), 250);
    ctx.setCheck(() => {
      const ok = norm(chosen.map((t) => t.w).join(" ")) === norm(target.join(" "));
      return { ok, answer: sentence, sub: ex.en, say: ex.fr, sayOnCorrect: !listenMode, ids: ex.ids || [] };
    });
    ctx.onKey = (e) => {
      if (e.key === "Backspace" && chosen.length && document.activeElement?.tagName !== "INPUT") { chosen.pop(); render(); return true; }
    };
    return h("div", { class: "ex" },
      listenMode ? head("Build what you hear", "Reconstituez ce que vous entendez") : head("Build this sentence in French", "Traduisez cette phrase"),
      listenMode
        ? h("div", { class: "listen-pad" }, audioBtn(ex.fr, { cls: "huge" }), slowBtn(ex.fr))
        : h("div", { class: "prompt en" }, ex.en),
      ans, bank);
  },

  speak(ex, ctx) {
    ctx.hideFooter();
    const text = fmt(ex.fr);
    const heard = h("div", { class: "heard" }, T("Tap the microphone and read the sentence aloud.", "Touchez le micro et lisez la phrase à voix haute."));
    const mic = h("button", { class: "mic", type: "button", "aria-label": "Microphone" }, "🎤");
    let tries = 0, finished = false;
    const finish = (res) => { if (!finished) { finished = true; ctx.answer(res); } };
    const skip = h("button", { class: "link", type: "button", onclick: () => { stopListening(); finish({ ok: true, skipped: true, answer: text, sub: ex.en, ids: [] }); } }, T("Skip this one", "Passer"));
    const off = h("button", { class: "link", type: "button", onclick: () => {
      stopListening();
      state.speakOffUntil = Date.now() + 30 * 60 * 1000;
      save();
      finish({ ok: true, skipped: true, answer: text, sub: ex.en, ids: [] });
    } }, T("Can't speak now (30 min)", "Je ne peux pas parler (30 min)"));
    mic.onclick = async () => {
      if (mic.classList.contains("live")) return stopListening();
      mic.classList.add("live");
      heard.textContent = T("Listening…", "Je vous écoute…");
      try {
        const r = await listen({ onInterim: (t) => (heard.textContent = t + " …") });
        mic.classList.remove("live");
        const alts = [r.transcript, ...(r.alts || [])].filter(Boolean);
        if (!alts.length) { heard.textContent = T("I didn't catch that. Try again!", "Je n'ai rien entendu. Réessayez !"); return; }
        const scored = alts.map((a) => ({ a, s: similarity(text, a) })).sort((x, y) => y.s - x.s);
        const { a: best, s: score } = scored[0];
        tries++;
        heard.replaceChildren(wordHits(text, best), h("div", { class: "meter" }, h("i", { style: `width:${Math.round(score * 100)}%` })), h("small", null, T("I heard: ", "J'ai entendu : "), "« " + best + " »"));
        if (score >= 0.72) {
          finish({ ok: true, answer: text, sub: ex.en, note: score < 0.9 ? T("Good! Listen again and polish the red words.", "Bien ! Réécoutez et peaufinez les mots en rouge.") : null, ids: ex.ids || [], spoken: true, sayOnCorrect: false });
        } else {
          sfx.wrong();
          heard.append(h("p", { class: "retry" }, tries >= 2 ? T("Speech recognition can be picky — try once more or skip.", "La reconnaissance vocale est exigeante — encore un essai ou passez.") : T("Almost — listen and try again.", "Presque — écoutez et réessayez.")));
          if (tries >= 2) skip.classList.add("strong");
        }
      } catch (err) {
        mic.classList.remove("live");
        heard.textContent = err === "not-allowed" || err === "service-not-allowed"
          ? T("Microphone access is blocked. Allow it in the browser, or turn off speaking in Profile → Settings.", "Le micro est bloqué. Autorisez-le dans le navigateur, ou désactivez l'oral dans Profil → Réglages.")
          : err === "no-speech" ? T("I didn't hear anything. Try again!", "Je n'ai rien entendu. Réessayez !")
          : T("Speech recognition failed (" + err + "). Try again or skip.", "La reconnaissance a échoué (" + err + "). Réessayez ou passez.");
      }
    };
    return h("div", { class: "ex" }, head("Say it out loud", "Dites-le à voix haute"),
      h("div", { class: "prompt fr" }, audioBtn(ex.fr), h("span", null, text)),
      ex.en ? h("p", { class: "ex-sub" }, ex.en) : null,
      h("div", { class: "speak-pad" }, mic, heard),
      h("div", { class: "row center gap" }, skip, off));
  },

  drill(ex, ctx) {
    const d = ex.d;
    const [pre, post = ""] = d.q.split("___");
    const full = fmt(d.q.replace("___", d.a));
    const accepted = [d.a, ...(d.alts || [])];
    const enLine = d.en ? h("div", { class: "drill-en" }, d.en) : null;
    if (ex.mode === "mc" && d.options?.length >= 2) {
      ctx.hideFooter();
      const slot = h("span", { class: "slot" }, " ? ");
      const opts = shuffle(d.options);
      const box = choiceButtons(opts, (o) => fmt(o), (o, b, box) => {
        const ok = accepted.some((a) => norm(a) === norm(o));
        slot.textContent = fmt(o);
        slot.classList.add(ok ? "ok" : "bad");
        markChoices(box, (i) => accepted.some((a) => norm(a) === norm(opts[i])), b, ok);
        ctx.answer({ ok, answer: full, sub: d.en, say: full });
      });
      box.classList.add("fr-choices");
      return h("div", { class: "ex" }, head("Fill in the blank", "Complétez la phrase"), h("div", { class: "drill-q" }, fmt(pre), slot, fmt(post)), enLine, box);
    }
    const hint = { used: false };
    const inp = h("input", { class: "slot-input", type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", lang: "fr", style: `width:${Math.max(5, d.a.length + 3)}ch`, "data-autofocus": "1" });
    inp.addEventListener("input", () => ctx.ready(inp.value.trim().length > 0));
    ctx.setCheck(() => {
      const r = checkFrench(inp.value, accepted);
      return { ok: r.ok, exact: r.exact && !hint.used, hint: hint.used, note: r.ok && !r.exact ? noteText(r.note, d.a) : null, answer: full, sub: d.en, say: full, typed: true, given: inp.value };
    });
    return h("div", { class: "ex" }, head("Type the missing word(s)", "Écrivez le mot qui manque"),
      h("div", { class: "drill-q" }, fmt(pre), inp, fmt(post)), enLine,
      h("div", { class: "tools" }, accentBar(inp), hintBtn(inp, d.a, hint)));
  },

  teach(ex, ctx) {
    const g = ex.g;
    ctx.setContinue(T("Got it — let's practise", "Compris — on s'entraîne"));
    return h("div", { class: "ex ex-teach" },
      h("div", { class: "teach-card" },
        h("div", { class: "kicker" }, "🧩 ", T("Grammar", "Grammaire")),
        h("h2", null, g.title),
        h("p", { class: "teach-sub" }, g.titleEn),
        h("div", { class: "teach-body", html: safeRich(g.explain) }),
        g.table?.length ? h("table", { class: "teach-table" }, g.table.map((row) => h("tr", null, row.map((c, i) => h("td", { class: i === 0 ? "c0" : "" }, fmt(c)))))) : null,
        h("div", { class: "teach-ex" }, (g.examples || []).map((e) =>
          h("div", { class: "teach-row", onclick: () => say(e.fr) }, audioBtn(e.fr), h("div", null, h("div", { class: "fr" }, fmt(e.fr)), h("div", { class: "en" }, e.en)))))));
  },

  question(ex, ctx) {
    const q = ex.q;
    ctx.hideFooter();
    const box = choiceButtons(q.options, (o) => fmt(o), (o, b, box) => {
      const ok = q.options.indexOf(o) === q.a;
      markChoices(box, (i) => i === q.a, b, ok);
      ctx.answer({ ok, answer: fmt(q.options[q.a]), sub: q.qEn, say: null });
    });
    box.classList.add("fr-choices");
    const showEn = immersion() !== "fr";
    const enEl = q.qEn ? h("p", { class: "ex-sub" + (showEn ? "" : " reveal") }, showEn ? q.qEn : T("Show English", "Voir en anglais")) : null;
    if (enEl && !showEn) enEl.addEventListener("click", () => (enEl.textContent = q.qEn), { once: true });
    return h("div", { class: "ex" }, head("Did you understand?", "Avez-vous compris ?"),
      h("div", { class: "prompt fr q" }, audioBtn(q.q), h("span", null, fmt(q.q))), enEl, box);
  },

  read(ex, ctx) {
    const r = ex.r;
    ctx.setContinue(r.questions?.length ? T("On to the questions", "Passons aux questions") : null);
    const gl = {};
    for (const [k, v] of Object.entries(r.glossary || {})) gl[k.toLowerCase()] = v;
    const keys = Object.keys(gl).sort((a, b) => b.length - a.length).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    const re = keys.length ? new RegExp(`(?<!\\p{L})(${keys.join("|")})(?!\\p{L})`, "giu") : null;
    const pop = h("div", { class: "gloss-pop hidden" });
    const sentences = fmt(r.text).match(/[^.!?…]+(?:[.!?…]+[»"]?|$)\s*/g) || [r.text];
    const spans = sentences.map((s) => {
      const span = h("span", { class: "sent" });
      const parts = re ? s.split(re) : [s];
      parts.forEach((p, i) => {
        if (i % 2 === 1) {
          const w = h("span", { class: "gw", tabindex: "0" }, p);
          w.onclick = (e) => {
            e.stopPropagation();
            say(p);
            pop.replaceChildren(h("b", null, p), " — ", gl[p.toLowerCase()] || "");
            pop.classList.remove("hidden");
            const rr = w.getBoundingClientRect(), pr = body.getBoundingClientRect();
            pop.style.left = `${Math.max(0, rr.left - pr.left)}px`;
            pop.style.top = `${rr.bottom - pr.top + 6}px`;
          };
          span.append(w);
        } else if (p) span.append(p);
      });
      span.onclick = () => { pop.classList.add("hidden"); highlight(span); say(s); };
      return span;
    });
    const body = h("div", { class: "reader-text", lang: "fr" }, spans.flatMap((s) => [s, " "]), pop);
    const highlight = (s) => { spans.forEach((x) => x.classList.toggle("on", x === s)); };
    let playing = false;
    const playBtn = h("button", { class: "btn small", type: "button" }, "▶ ", T("Listen to it all", "Tout écouter"));
    playBtn.onclick = async () => {
      if (playing) { playing = false; stopSpeaking(); highlight(null); playBtn.lastChild.textContent = T("Listen to it all", "Tout écouter"); return; }
      playing = true;
      playBtn.lastChild.textContent = T("Stop", "Arrêter");
      for (let i = 0; i < spans.length && playing && body.isConnected; i++) {
        highlight(spans[i]);
        await say(sentences[i]);
        if (!ttsAvailable()) await wait(1500);
      }
      playing = false;
      highlight(null);
      playBtn.lastChild.textContent = T("Listen to it all", "Tout écouter");
    };
    const trans = h("details", { class: "translation" }, h("summary", null, T("Show the English translation", "Voir la traduction anglaise")), h("p", null, fmt(r.en)));
    return h("div", { class: "ex ex-read" },
      h("div", { class: "kicker" }, "📰 ", T("Reading", "Lecture")),
      h("h2", { class: "read-title" }, fmt(r.title)),
      h("div", { class: "row gap wrap" }, playBtn, h("span", { class: "muted small" }, T("Tap a sentence to hear it · tap an underlined word for its meaning", "Touchez une phrase pour l'écouter · un mot souligné pour sa traduction"))),
      h("div", { class: "paper" }, body),
      trans);
  },

  scene(ex, ctx) {
    const d = ex.d;
    ctx.hideFooter();
    const chat = h("div", { class: "chat" });
    const choicesBox = h("div", { class: "scene-choices" });
    const wrap = h("div", { class: "ex ex-scene" });
    const enBtn = h("button", { class: "chip-btn", type: "button", title: T("Show translations", "Afficher les traductions"), onclick: () => wrap.classList.toggle("show-en") }, "EN");
    wrap.append(
      h("div", { class: "scene-head" }, h("div", null, h("div", { class: "kicker" }, "🎭 ", T("Scene", "Scène")), h("h2", null, fmt(d.title))), enBtn),
      h("p", { class: "scene-setting" }, d.setting || ""),
      chat, choicesBox);
    const scrollDown = () => chat.lastElementChild?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    let i = 0, mistakes = 0, lastNpc = null;
    const alive = () => wrap.isConnected;

    const bubble = (who, fr, en, isYou) => {
      const row = h("div", { class: "bubble-row " + (isYou ? "me" : "them") },
        h("div", { class: "avatar", style: isYou ? "" : `background:${colorFor(who)}` }, isYou ? state.profile.avatar || "🧳" : avatarFor(who)),
        h("div", { class: "bubble", onclick: (e) => { e.currentTarget.classList.add("reveal"); say(fr, voiceFor(isYou ? "you" : who)); } },
          h("div", { class: "who" }, isYou ? state.profile.name || T("You", "Vous") : who),
          h("div", { class: "fr" }, fmt(fr)),
          en ? h("div", { class: "en" }, fmt(en)) : null));
      chat.append(row);
      scrollDown();
      return row;
    };
    const npcSay = async (line) => {
      const row = bubble(line.who, line.fr, line.en, false);
      row.classList.add("typing");
      await wait(380);
      row.classList.remove("typing");
      scrollDown();
      if (ttsAvailable()) await say(line.fr, voiceFor(line.who));
      else await wait(900 + line.fr.length * 45);
      await wait(280);
    };
    const offer = (line) => {
      const opts = shuffle([line.fr, ...(line.wrong || [])]);
      choicesBox.replaceChildren(h("div", { class: "your-turn" }, "💬 ", T("Your turn — what do you say?", "À vous — que répondez-vous ?")),
        ...opts.map((o, k) => {
          const b = h("button", { class: "choice", type: "button", dataset: { k: String(k + 1) } }, h("span", { class: "kbd" }, k + 1), h("span", { class: "ct" }, fmt(o)));
          b.onclick = async () => {
            if (b.disabled) return;
            if (o === line.fr) {
              choicesBox.replaceChildren();
              sfx.correct();
              ctx.score(true, b);
              bubble("you", line.fr, line.en, true);
              await say(line.fr, voiceFor("you"));
              i++;
              run();
            } else {
              b.disabled = true;
              b.classList.add("wrong", "shake");
              mistakes++;
              sfx.wrong();
              ctx.score(false, b);
              const who = lastNpc || "?";
              const reaction = pick(["Pardon ?", "Euh… comment ?", "Hein ?", "Pardon, je ne comprends pas.", "Euh… d'accord… ?"]);
              await npcSay({ who, fr: reaction, en: "(confused)" });
            }
          };
          return b;
        }));
      scrollDown();
    };
    const finish = () => {
      choicesBox.replaceChildren(
        h("div", { class: "scene-end" },
          h("div", { class: "big-emoji" }, mistakes === 0 ? "🌟" : "👏"),
          h("b", null, mistakes === 0 ? T("Perfect scene!", "Scène parfaite !") : T("Scene complete!", "Scène terminée !")),
          h("p", { class: "muted" }, T("Tap any bubble to hear it again and see its translation.", "Touchez une bulle pour la réécouter et voir sa traduction."))));
      ctx.setContinue();
    };
    async function run() {
      while (i < d.lines.length && alive()) {
        const line = d.lines[i];
        if (line.who === "you") return offer(line);
        lastNpc = line.who;
        await npcSay(line);
        i++;
      }
      if (alive()) finish();
    }
    setTimeout(run, 500);
    return wrap;
  },

  match(ex, ctx) {
    ctx.hideFooter();
    const items = ex.items;
    let sel = null, done = 0, mistakes = 0;
    const L = h("div", { class: "match-col" }), R = h("div", { class: "match-col" });
    const mk = (it, side) => {
      const b = h("button", { class: "match-tile " + side + (side === "fr" ? gcls(it) : ""), type: "button" }, side === "fr" ? fmt(it.fr) : enAlts(it.en)[0]);
      b.onclick = () => choose(b, it, side);
      return b;
    };
    shuffle(items).forEach((it) => L.append(mk(it, "fr")));
    shuffle(items).forEach((it) => R.append(mk(it, "en")));
    function choose(b, it, side) {
      if (b.classList.contains("done")) return;
      if (side === "fr") say(it.fr);
      if (!sel || sel.side === side) {
        sel?.b.classList.remove("sel");
        sel = { b, it, side };
        b.classList.add("sel");
        return;
      }
      if (sel.it.id === it.id) {
        [sel.b, b].forEach((x) => { x.classList.remove("sel"); x.classList.add("done"); });
        sfx.correct();
        done++;
        sel = null;
        if (done === items.length) setTimeout(() => ctx.answer({ ok: true, exact: mistakes === 0, answer: T("All pairs matched!", "Toutes les paires trouvées !"), sub: mistakes ? T(`${mistakes} mismatch(es)`, `${mistakes} erreur(s)`) : null }), 300);
      } else {
        const pair = [sel.b, b];
        pair.forEach((x) => x.classList.add("bad"));
        setTimeout(() => pair.forEach((x) => x.classList.remove("bad", "sel")), 450);
        sfx.wrong();
        mistakes++;
        sel = null;
      }
    }
    return h("div", { class: "ex" }, head("Match the pairs", "Associez les paires"), h("div", { class: "match" }, L, R));
  },

  conj(ex, ctx) {
    const v = ex.v, t = TENSES.find((x) => x.key === ex.tense);
    const form = v[ex.tense][ex.p];
    const answers = conjAnswers(form, ex.pron);
    const subj = subjectFor(ex.pron, form, ex.tense);
    const full = subj + answers[0];
    const table = v[ex.tense].map((f, p) => (f ? subjectFor(["je", "tu", "il", "nous", "vous", "ils"][p], f, ex.tense) + f : null)).filter(Boolean).join(" · ");
    const card = h("div", { class: "conj-card" },
      h("div", { class: "conj-inf" }, audioBtn(v.inf), h("b", null, v.inf), h("span", { class: "muted" }, " — " + v.en)),
      h("span", { class: "tense-chip t-" + ex.tense }, t.fr, immersion() !== "fr" ? h("small", null, " · " + t.en) : null));
    if (ex.mode === "mc") {
      ctx.hideFooter();
      const pool = [...new Set([...v[ex.tense], ...TENSES.map((x) => v[x.key]?.[ex.p])].filter((f) => f && !conjAnswers(f, ex.pron).some((a) => answers.includes(a)) && f !== form))];
      const opts = shuffle([answers[0], ...shuffle(pool).slice(0, 3)]);
      const box = choiceButtons(opts, (o) => subj + o, (o, b, box) => {
        const ok = answers.includes(o);
        markChoices(box, (i) => answers.includes(opts[i]), b, ok);
        ctx.answer({ ok, answer: full, sub: table, say: full, conj: true });
      });
      box.classList.add("fr-choices");
      return h("div", { class: "ex" }, head("Pick the right form", "Choisissez la bonne forme"), card, box);
    }
    const inp = h("input", { class: "answer inline", type: "text", autocomplete: "off", autocapitalize: "off", spellcheck: "false", lang: "fr", "data-autofocus": "1" });
    inp.addEventListener("input", () => ctx.ready(inp.value.trim().length > 0));
    ctx.setCheck(() => {
      let given = norm(inp.value);
      const s = norm(subj);
      if (given.startsWith(s + " ")) given = given.slice(s.length + 1);
      else if (s.endsWith("'") && given.startsWith(s)) given = given.slice(s.length);
      const r = checkFrench(given, answers);
      return { ok: r.ok, exact: r.exact, note: r.ok && !r.exact ? noteText(r.note, full) : null, answer: full, sub: table, say: full, typed: true, given: inp.value, conj: true };
    });
    return h("div", { class: "ex" }, head("Conjugate", "Conjuguez"), card,
      h("div", { class: "conj-line" }, h("span", { class: "subj" }, subj.trim()), inp),
      h("div", { class: "tools" }, accentBar(inp)));
  },
};

function wordHits(target, said) {
  const heardSet = new Set(deaccent(norm(said)).split(" "));
  return h("div", { class: "hits" }, tokenize(target).map((w) => h("span", { class: heardSet.has(deaccent(norm(w))) ? "hit" : "miss" }, w + " ")));
}

// ---------- characters ----------
const CAST = {
  camille: ["👩‍🎨", "#e76f51"], hugo: ["🧑‍🎓", "#2a9d8f"], "madame morel": ["👵", "#8d6e63"], morel: ["👵", "#8d6e63"],
  karim: ["🧔", "#264653"], "léa": ["👩‍🍳", "#c0392b"], lea: ["👩‍🍳", "#c0392b"], antoine: ["👨‍💼", "#5a1931"],
  nadia: ["👩‍💻", "#3d5a80"], yann: ["🧓", "#1d3557"],
};
const ROLES = [
  [/serveu|garçon|waiter/i, "🤵"], [/médecin|docteur|doct/i, "🧑‍⚕️"], [/pharmac/i, "💊"], [/contrôl|agent|guichet/i, "🎫"],
  [/vendeu|marchand|commer/i, "🛍️"], [/boulang/i, "🥖"], [/chauffeur|taxi/i, "🚕"], [/policier|police/i, "👮"],
  [/guide/i, "🧭"], [/propriétaire|agent immobilier/i, "🔑"], [/réception/i, "🛎️"], [/enfant|petit/i, "🧒"],
];
export function avatarFor(name) {
  const n = String(name).toLowerCase();
  const key = Object.keys(CAST).find((k) => n.includes(k));
  if (key) return CAST[key][0];
  const role = ROLES.find(([re]) => re.test(n));
  return role ? role[1] : pick(["🙂", "😊", "🧑", "👩", "👨"]);
}
export function colorFor(name) {
  const n = String(name).toLowerCase();
  const key = Object.keys(CAST).find((k) => n.includes(k));
  if (key) return CAST[key][1];
  return `hsl(${hashStr(n) % 360} 45% 45%)`;
}
export function voiceFor(name) {
  if (name === "you") return { voiceKey: "you-" + (state.profile.agree || "x"), pitch: 1.05 };
  const n = String(name).toLowerCase();
  const old = /morel|yann|madame|monsieur/.test(n);
  return { voiceKey: n, pitch: 0.85 + (hashStr(n) % 35) / 100, rate: old ? 0.85 : undefined };
}
