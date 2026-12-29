const GLASS_DEFAULTS = { frost: 4, refraction: 0.8, depth: 20, dispersion: 0.5, lightAngle: -45, lightIntensity: 0.8 };
const GLASS_SELECTOR = [
  ".ant-btn:not(.ant-btn-link):not(.ant-btn-text):not(:disabled)",
  ".ary-btn:not(.text):not(:disabled)",
  // Photos are skipped: the rim is a background layer, and a photo covers its own background.
  ".ant-avatar:not(.ant-avatar-image)",
  ".ary-avatar:not(img)",
  ".ary-shell .item.active",
  '.ary-tabs__tab[aria-selected="true"]',
  ".ant-segmented-item-selected",
  ".ant-segmented-thumb",
  ".ary-glass"
].join(", ");
const N_GLASS = 1.5;
const SAMPLES = 128;
const profile = (x) => Math.pow(1 - Math.pow(1 - x, 4), 1 / 4);
function slope(x) {
  const a = Math.max(0, x - 1e-3), b = Math.min(1, x + 1e-3);
  return (profile(b) - profile(a)) / (b - a);
}
function rimDisplacement(bezel, { depth, refraction }) {
  const thick = depth * refraction;
  const out = new Float32Array(SAMPLES);
  for (let i = 0; i < SAMPLES; i++) {
    const x = Math.max(i / (SAMPLES - 1), 2e-3);
    const t1 = Math.atan(slope(x) * thick / bezel);
    const t2 = Math.asin(Math.sin(t1) / N_GLASS);
    out[i] = profile(x) * thick * Math.tan(t1 - t2);
  }
  return out;
}
function edge(px, py, w, h, r) {
  const cx = px - w / 2, cy = py - h / 2;
  const qx = Math.abs(cx) - (w / 2 - r), qy = Math.abs(cy) - (h / 2 - r);
  if (qx > 0 && qy > 0) {
    const l = Math.hypot(qx, qy) || 1e-6;
    return { d: r - l, nx: Math.sign(cx) * qx / l, ny: Math.sign(cy) * qy / l };
  }
  const dx = w / 2 - Math.abs(cx), dy = h / 2 - Math.abs(cy);
  return dx < dy ? { d: dx, nx: Math.sign(cx), ny: 0 } : { d: dy, nx: 0, ny: Math.sign(cy) };
}
function glassMaps(w, h, r, o = GLASS_DEFAULTS, dpr = 2) {
  const W = Math.max(1, Math.round(w * dpr)), H = Math.max(1, Math.round(h * dpr));
  const bezel = Math.max(1, Math.min(o.depth, Math.min(w, h) / 2 * 0.7));
  const disp = rimDisplacement(bezel, o);
  const max = disp.reduce((m, v) => Math.max(m, v), 0) || 1;
  const a = (o.lightAngle - 90) * Math.PI / 180, lx = Math.cos(a), ly = Math.sin(a);
  const make = () => {
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    return c;
  };
  const dc = make(), sc = make();
  const dctx = dc.getContext("2d"), sctx = sc.getContext("2d");
  if (!dctx || !sctx) return { displacement: "", specular: "", scale: 0 };
  const di = dctx.createImageData(W, H), si = sctx.createImageData(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const { d, nx, ny } = edge((x + 0.5) / dpr, (y + 0.5) / dpr, w, h, r);
    const i = (y * W + x) * 4, u = d / bezel;
    let m = 0, spec = 0;
    if (u >= 0 && u < 1) {
      m = disp[Math.min(SAMPLES - 1, Math.round(u * (SAMPLES - 1)))] / max;
      const facing = -(nx * lx + ny * ly);
      const steep = Math.pow(1 - u, 3);
      spec = o.lightIntensity * steep * (facing > 0 ? Math.pow(facing, 1.5) : 0.45 * Math.pow(-facing, 2));
    }
    di.data[i] = 128 - nx * m * 127;
    di.data[i + 1] = 128 - ny * m * 127;
    di.data[i + 2] = 128;
    di.data[i + 3] = 255;
    si.data[i] = si.data[i + 1] = si.data[i + 2] = 255;
    si.data[i + 3] = Math.round(Math.min(1, spec) * 255);
  }
  dctx.putImageData(di, 0, 0);
  sctx.putImageData(si, 0, 0);
  return { displacement: dc.toDataURL(), specular: sc.toDataURL(), scale: max };
}
function canBend() {
  if (typeof CSS === "undefined" || !CSS.supports("backdrop-filter", "url(#x)")) return false;
  const brands = navigator.userAgentData?.brands;
  if (brands) return brands.some((b) => /Chromium/.test(b.brand));
  return /Chrome\/\d/.test(navigator.userAgent) && !/Firefox|FxiOS|CriOS|EdgiOS/.test(navigator.userAgent);
}
const NS = "http://www.w3.org/2000/svg";
const MAX_SIZES = 200;
const RESIZE_SETTLE_MS = 120;
class Glass {
  constructor(o) {
    this.o = o;
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("width", "0");
    svg.setAttribute("height", "0");
    svg.style.position = "absolute";
    this.defs = document.createElementNS(NS, "defs");
    svg.append(this.defs);
    svg.dataset.aryGlass = "";
    document.body.append(svg);
    this.mutate.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "aria-selected", "disabled"] });
    this.scan();
  }
  o;
  maps = /* @__PURE__ */ new Map();
  filters = /* @__PURE__ */ new Map();
  els = /* @__PURE__ */ new Set();
  defs = null;
  // Resizes are gathered and drawn once they stop (RESIZE_SETTLE_MS), so dragging a window wider doesn't build two
  // canvases and two PNGs for every size it passes through.
  resized = /* @__PURE__ */ new Set();
  settle = 0;
  resize = new ResizeObserver((entries) => {
    for (const e of entries) this.resized.add(e.target);
    clearTimeout(this.settle);
    this.settle = window.setTimeout(() => {
      for (const el of this.resized) if (this.els.has(el)) this.update(el);
      this.resized.clear();
    }, RESIZE_SETTLE_MS);
  });
  mutate = new MutationObserver(() => this.schedule());
  pending = 0;
  nextId = 0;
  bend = canBend();
  schedule() {
    if (this.pending) return;
    this.pending = requestAnimationFrame(() => {
      this.pending = 0;
      this.scan();
    });
  }
  scan() {
    const now = new Set(document.querySelectorAll(GLASS_SELECTOR));
    for (const el of this.els) if (!now.has(el)) this.release(el);
    for (const el of now) if (!this.els.has(el)) {
      this.els.add(el);
      this.resize.observe(el);
      this.update(el);
    }
  }
  update(el) {
    const w = el.offsetWidth, h = el.offsetHeight;
    if (w < 8 || h < 8 || w > 1600 || h > 1200) return;
    const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2);
    const key = `${w}x${h}x${Math.round(r)}`;
    let maps = this.maps.get(key);
    if (!maps) {
      if (this.maps.size >= MAX_SIZES) {
        this.maps.clear();
        this.filters.clear();
        this.defs.replaceChildren();
      }
      maps = glassMaps(w, h, r, this.o, Math.min(2, window.devicePixelRatio || 1));
      this.maps.set(key, maps);
    }
    if (!maps.specular) return;
    el.style.setProperty("--ary-glass-spec", `url(${maps.specular})`);
    if (this.bend) el.style.backdropFilter = `url(#${this.filter(key, w, h, maps)})`;
    el.dataset.aryGlass = this.bend ? "bend" : "on";
  }
  /**
   * One filter per size: blur (the frost), then the bend. edgeMode="duplicate": without it the blur pulls in the
   * transparent pixels outside the control and greys its rim.
   * No colour split for `dispersion`: splitting the channels and recombining them darkened every control in Chromium
   * (a white button came out #e2e2e2), and the fringe it adds at 0.5 is too faint to be worth that.
   */
  filter(key, w, h, maps) {
    let id = this.filters.get(key);
    if (id) return id;
    id = `ary-glass-${++this.nextId}`;
    this.defs.insertAdjacentHTML("beforeend", `
      <filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation="${this.o.frost / 4}" edgeMode="duplicate" result="frost"/>
        <feImage href="${maps.displacement}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="map"/>
        <feDisplacementMap in="frost" in2="map" scale="${maps.scale}" xChannelSelector="R" yChannelSelector="G" result="bent"/>
        <feColorMatrix in="bent" type="saturate" values="1.4"/>
      </filter>`);
    this.filters.set(key, id);
    return id;
  }
  release(el) {
    this.els.delete(el);
    this.resize.unobserve(el);
    delete el.dataset.aryGlass;
    el.style.removeProperty("--ary-glass-spec");
    el.style.removeProperty("backdrop-filter");
  }
  stop() {
    this.mutate.disconnect();
    if (this.pending) cancelAnimationFrame(this.pending);
    clearTimeout(this.settle);
    for (const el of [...this.els]) this.release(el);
    this.resize.disconnect();
    this.defs?.ownerSVGElement?.remove();
    this.defs = null;
  }
}
let running = null;
function syncGlass(on, options = {}) {
  if (typeof document === "undefined" || typeof ResizeObserver === "undefined") return;
  const reduced = window.matchMedia?.("(prefers-reduced-transparency: reduce)").matches;
  if (on && !reduced) running ??= new Glass({ ...GLASS_DEFAULTS, ...options });
  else {
    running?.stop();
    running = null;
  }
}
export {
  GLASS_DEFAULTS as G,
  GLASS_SELECTOR as a,
  syncGlass as s
};
