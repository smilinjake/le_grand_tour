// Progressive immersion: the interface itself drifts from English into French as you travel.
import { state } from "./store.js";
import { h } from "./util.js";

export function immersion() {
  const m = state.profile.immersion || "auto";
  if (m !== "auto") return m;
  const bosses = Object.values(state.units).filter((u) => u.done?.includes("boss")).length;
  return bosses < 2 ? "en" : bosses < 16 ? "bi" : "fr";
}

// Plain string in the current interface language.
export const T = (en, fr) => (immersion() === "en" ? en : fr);

// Element; in bilingual mode shows French with a small English gloss underneath.
export function TB(en, fr, tag = "span", cls = "") {
  const m = immersion();
  if (m === "en") return h(tag, { class: cls }, en);
  if (m === "fr") return h(tag, { class: cls, title: en }, fr);
  return h(tag, { class: ("bi " + cls).trim() }, fr, h("small", { class: "gl" }, en));
}

// Button label with an English tooltip when the label is French.
export function btn(en, fr, attrs = {}, ...extra) {
  const m = immersion();
  return h("button", { ...attrs, title: m === "en" ? attrs.title : en }, ...extra, m === "en" ? en : fr);
}

export const IMMERSION_LABELS = {
  auto: ["Automatic (grows with you)", "Automatique (évolue avec vous)"],
  en: ["English interface", "Interface en anglais"],
  bi: ["Bilingual (French + English hints)", "Bilingue (français + aide en anglais)"],
  fr: ["Full French immersion", "Immersion totale en français"],
};
