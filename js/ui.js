// UI primitives: modals, toasts, confetti, progress rings, floating XP.
import { h } from "./util.js";

export function modal(content, { onClose, cls = "", dismissable = true } = {}) {
  const root = document.getElementById("modal-root");
  const close = () => {
    back.classList.add("out");
    setTimeout(() => back.remove(), 180);
    document.removeEventListener("keydown", onKey, true);
    onClose?.();
  };
  const onKey = (e) => {
    if (e.key === "Escape" && dismissable) {
      e.stopPropagation();
      close();
    }
  };
  const box = h("div", { class: "modal " + cls, role: "dialog", "aria-modal": "true" });
  const back = h("div", { class: "modal-back", onclick: (e) => e.target === back && dismissable && close() }, box);
  if (dismissable) box.append(h("button", { class: "modal-x", "aria-label": "Close", onclick: close }, "✕"));
  box.append(typeof content === "function" ? content(close) : content);
  root.append(back);
  document.addEventListener("keydown", onKey, true);
  return close;
}

export function confirmBox({ title, text, yes, no, danger }) {
  return new Promise((resolve) => {
    let answered = false;
    const close = modal(
      (close) =>
        h("div", { class: "confirm" },
          h("h3", null, title),
          text ? h("p", null, text) : null,
          h("div", { class: "row end" },
            h("button", { class: "btn ghost", onclick: () => { answered = true; close(); resolve(false); } }, no),
            h("button", { class: "btn " + (danger ? "danger" : "primary"), onclick: () => { answered = true; close(); resolve(true); } }, yes))),
      { onClose: () => !answered && resolve(false), cls: "small" }
    );
    return close;
  });
}

export function toast({ icon = "✨", title, text, cls = "" }) {
  const root = document.getElementById("toasts");
  const t = h("div", { class: "toast " + cls }, h("div", { class: "toast-icon" }, icon), h("div", null, h("b", null, title), text ? h("div", null, text) : null));
  root.append(t);
  setTimeout(() => t.classList.add("out"), 3600);
  setTimeout(() => t.remove(), 4000);
}

export function ring(pct, size = 44, stroke = 5, cls = "") {
  const r = (size - stroke) / 2, c = 2 * Math.PI * r;
  const svg = `<svg class="ring ${cls}" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-bg" stroke-width="${stroke}" fill="none"/>
    <circle cx="${size / 2}" cy="${size / 2}" r="${r}" class="ring-fg" stroke-width="${stroke}" fill="none"
      stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - Math.max(0, Math.min(1, pct)))}" stroke-linecap="round"
      transform="rotate(-90 ${size / 2} ${size / 2})"/></svg>`;
  return h("span", { class: "ring-wrap", html: svg });
}

export function floatText(text, x, y, cls = "") {
  const f = h("div", { class: "float-text " + cls, style: `left:${x}px;top:${y}px` }, text);
  document.body.append(f);
  setTimeout(() => f.remove(), 1100);
}

// ---------- confetti ----------
const COLORS = ["#002395", "#ffffff", "#ed2939", "#f2c14e", "#3fb0c9", "#8a63b8"];
export function confetti(n = 140) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const cv = document.getElementById("confetti");
  const ctx = cv.getContext("2d");
  cv.width = innerWidth * devicePixelRatio;
  cv.height = innerHeight * devicePixelRatio;
  ctx.scale(devicePixelRatio, devicePixelRatio);
  const parts = Array.from({ length: n }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 200,
    y: innerHeight / 3,
    vx: (Math.random() - 0.5) * 14,
    vy: -Math.random() * 14 - 4,
    w: 6 + Math.random() * 6,
    h: 8 + Math.random() * 8,
    r: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.3,
    c: COLORS[(Math.random() * COLORS.length) | 0],
  }));
  let frame = 0;
  (function tick() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of parts) {
      p.vy += 0.35;
      p.vx *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.r += p.vr;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.fillStyle = p.c;
      ctx.strokeStyle = "rgba(0,0,0,.15)";
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
    if (++frame < 160) requestAnimationFrame(tick);
    else ctx.clearRect(0, 0, innerWidth, innerHeight);
  })();
}
