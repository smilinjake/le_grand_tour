// Text-to-speech (French voices), speech recognition, and synthesized sound effects.
import { state } from "./store.js";
import { resolveAgreement, hashStr } from "./util.js";

const synth = window.speechSynthesis;
let frVoices = [];
const PREF = ["google français", "amélie", "amelie", "audrey", "aurélie", "thomas", "marie", "denise", "henri", "julie", "paul"];

function rank(v) {
  const n = v.name.toLowerCase();
  const p = PREF.findIndex((x) => n.includes(x));
  return (/fr[-_]fr/i.test(v.lang) ? 0 : 100) + (p === -1 ? 50 : p);
}
function loadVoices() {
  if (!synth) return;
  frVoices = synth.getVoices().filter((v) => /^fr([-_]|$)/i.test(v.lang)).sort((a, b) => rank(a) - rank(b));
}
if (synth) {
  loadVoices();
  synth.addEventListener?.("voiceschanged", loadVoices);
}

export const ttsAvailable = () => !!synth;
export const frenchVoices = () => frVoices;

export function cleanForSpeech(text) {
  const agree = state.profile.agree === "f" ? "f" : "m";
  return resolveAgreement(String(text).replace(/\{name\}/g, state.profile.name || ""), agree)
    .replace(/_{2,}/g, " … ")
    .replace(/[«»*]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function pickVoice(opts) {
  if (!frVoices.length) return null;
  if (opts.voiceKey != null && frVoices.length > 1) return frVoices[hashStr(opts.voiceKey) % frVoices.length];
  if (state.profile.voice) {
    const v = frVoices.find((x) => x.name === state.profile.voice);
    if (v) return v;
  }
  return frVoices[0];
}

let token = 0;
// Speak French. Resolves when finished (or after a safety timeout).
export function say(text, opts = {}) {
  return new Promise((resolve) => {
    if (!synth || !text) return resolve();
    const my = ++token;
    synth.cancel();
    const clean = cleanForSpeech(text);
    const chunks = clean.length > 180 ? clean.match(/[^.!?…]+[.!?…]*\s*/g) || [clean] : [clean];
    const voice = pickVoice(opts);
    let i = 0;
    const safety = setTimeout(resolve, clean.length * 110 + 2500);
    const next = () => {
      if (my !== token) return (clearTimeout(safety), resolve());
      if (i >= chunks.length) return (clearTimeout(safety), resolve());
      const u = new SpeechSynthesisUtterance(chunks[i++]);
      u.lang = voice?.lang || "fr-FR";
      if (voice) u.voice = voice;
      u.rate = opts.rate ?? state.profile.rate ?? 0.95;
      u.pitch = opts.pitch ?? 1;
      u.onend = next;
      u.onerror = next;
      synth.speak(u);
    };
    setTimeout(next, 60); // Chrome drops utterances queued right after cancel()
  });
}
export const stopSpeaking = () => {
  token++;
  synth?.cancel();
};

// ---------- speech recognition ----------
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
export const sttAvailable = () => !!SR;
export const speakingEnabled = () => sttAvailable() && state.profile.speaking && Date.now() > (state.speakOffUntil || 0);

let activeRec = null;
export function listen({ onInterim } = {}) {
  return new Promise((resolve, reject) => {
    if (!SR) return reject("unsupported");
    stopSpeaking();
    const rec = new SR();
    activeRec = rec;
    rec.lang = "fr-FR";
    rec.interimResults = true;
    rec.maxAlternatives = 3;
    rec.continuous = false;
    let finalText = "", alts = [], failed = false;
    rec.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) {
          finalText += r[0].transcript;
          alts = Array.from(r).map((x) => x.transcript);
        } else interim += r[0].transcript;
      }
      onInterim?.(finalText || interim);
    };
    rec.onerror = (e) => {
      failed = true;
      reject(e.error || "error");
    };
    rec.onend = () => {
      activeRec = null;
      if (!failed) resolve({ transcript: finalText.trim(), alts });
    };
    try {
      rec.start();
    } catch (e) {
      reject("busy");
    }
  });
}
export const stopListening = () => activeRec?.stop();

// ---------- sound effects (Web Audio, no files) ----------
let ac;
function ctx() {
  if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
  if (ac.state === "suspended") ac.resume();
  return ac;
}
function tone(freq, start, dur, type = "sine", vol = 0.12) {
  const c = ctx();
  const t0 = c.currentTime + start;
  const o = c.createOscillator(), g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(c.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}
const enabled = () => state.profile.sound !== false;
export const sfx = {
  correct() { if (enabled()) { tone(659, 0, 0.12, "triangle"); tone(988, 0.09, 0.22, "triangle"); } },
  wrong() { if (enabled()) { tone(196, 0, 0.22, "sawtooth", 0.05); tone(147, 0.1, 0.3, "sawtooth", 0.05); } },
  complete() { if (enabled()) [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.09, 0.35, "triangle", 0.1)); },
  levelup() { if (enabled()) [392, 523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.1, 0.3, "square", 0.05)); },
  coin() { if (enabled()) { tone(988, 0, 0.07, "square", 0.04); tone(1319, 0.07, 0.25, "square", 0.04); } },
  pop() { if (enabled()) tone(540, 0, 0.06, "sine", 0.08); },
  combo(n) { if (enabled()) tone(440 + Math.min(n, 20) * 35, 0, 0.12, "triangle", 0.07); },
  tick() { if (enabled()) tone(1200, 0, 0.03, "square", 0.03); },
  fail() { if (enabled()) [392, 349, 311, 262].forEach((f, i) => tone(f, i * 0.16, 0.3, "triangle", 0.09)); },
};
