/**
 * Glass, Apple-style: frost, a lit curved rim, and (in Chromium) real bending of what is behind the control.
 * Framework-free; both ThemeProviders call syncGlass() with the current look.
 *
 * The numbers are the Figma Glass effect's (Meetings mobile screens): frost 4, refraction 0.8, depth 20,
 * light 80% at -45 degrees (its dispersion, 0.5, is not drawn: see Glass.filter). How it works, after kube.io's and Aave's write-ups on web glass:
 *   1. The control is a glass slab whose rim curves down like a squircle, h(x) = (1 - (1 - x)^4)^(1/4), where
 *      x runs from 0 at the edge to 1 where the flat top starts (`depth` px in, less on small controls).
 *   2. A ray looking straight down bends where it enters that surface (Snell's law, air 1.0 to glass 1.5).
 *      How far it lands from where it started is the displacement; it is largest at the steep outer edge.
 *   3. Displacements go into an image (red = x, green = y, 128 = none) that feDisplacementMap reads to move the
 *      backdrop. Chromium is the only engine that runs SVG filters in backdrop-filter, so only it bends.
 *   4. The same surface, lit from `lightAngle`, gives the specular rim: a background image, so every browser shows it.
 * Controls of the same size and radius share one map and one filter, so a page of buttons costs a few maps.
 */

export interface GlassOptions {
  /** Figma frost (blur radius). The backdrop blur is a quarter of it: Apple's glass stays mostly clear. */
  frost: number
  /** 0-1: how strongly the rim bends what is behind. */
  refraction: number
  /** px from the edge that the curved rim reaches. */
  depth: number
  /** Figma's dispersion. Kept for the record; not drawn (see Glass.filter). */
  dispersion: number
  /** Degrees, Figma's convention: -45 is light from the top left. */
  lightAngle: number
  /** 0-1: strength of the specular rim. */
  lightIntensity: number
}

export const GLASS_DEFAULTS: GlassOptions = { frost: 4, refraction: 0.8, depth: 20, dispersion: 0.5, lightAngle: -45, lightIntensity: 0.8 }

/** What gets glass: controls, as in the Figma design, plus anything marked .ary-glass (a highlighted card, say). */
export const GLASS_SELECTOR = [
  '.ant-btn:not(.ant-btn-link):not(.ant-btn-text):not(:disabled)', '.ary-btn:not(.text):not(:disabled)',
  // Photos are skipped: the rim is a background layer, and a photo covers its own background.
  '.ant-avatar:not(.ant-avatar-image)', '.ary-avatar:not(img)',
  '.ary-shell .item.active', '.ary-tabs__tab[aria-selected="true"]', '.ant-segmented-item-selected', '.ant-segmented-thumb', '.ary-glass',
].join(', ')

const N_GLASS = 1.5
const SAMPLES = 128
const profile = (x: number) => Math.pow(1 - Math.pow(1 - x, 4), 1 / 4)
function slope(x: number) {
  const a = Math.max(0, x - 1e-3), b = Math.min(1, x + 1e-3)
  return (profile(b) - profile(a)) / (b - a)
}

/**
 * The rim's displacement in px, from the outer edge (index 0) to where the flat top starts (last index).
 * Pure, so it is tested on its own.
 */
export function rimDisplacement(bezel: number, { depth, refraction }: Pick<GlassOptions, 'depth' | 'refraction'>) {
  const thick = depth * refraction // a thicker slab bends more
  const out = new Float32Array(SAMPLES)
  for (let i = 0; i < SAMPLES; i++) {
    const x = Math.max(i / (SAMPLES - 1), 0.002)
    const t1 = Math.atan((slope(x) * thick) / bezel) // the surface's tilt
    const t2 = Math.asin(Math.sin(t1) / N_GLASS) // the ray inside the glass
    out[i] = profile(x) * thick * Math.tan(t1 - t2) // how far it travels sideways on the way down
  }
  return out
}

/** Distance to a rounded rectangle's edge, and the outward normal there. */
function edge(px: number, py: number, w: number, h: number, r: number) {
  const cx = px - w / 2, cy = py - h / 2
  const qx = Math.abs(cx) - (w / 2 - r), qy = Math.abs(cy) - (h / 2 - r)
  if (qx > 0 && qy > 0) {
    const l = Math.hypot(qx, qy) || 1e-6
    return { d: r - l, nx: (Math.sign(cx) * qx) / l, ny: (Math.sign(cy) * qy) / l }
  }
  const dx = w / 2 - Math.abs(cx), dy = h / 2 - Math.abs(cy)
  return dx < dy ? { d: dx, nx: Math.sign(cx), ny: 0 } : { d: dy, nx: 0, ny: Math.sign(cy) }
}

interface Maps { displacement: string; specular: string; scale: number }

/** The displacement and specular images for one size, as data URLs. Needs a canvas (browser only). */
export function glassMaps(w: number, h: number, r: number, o: GlassOptions = GLASS_DEFAULTS, dpr = 2): Maps {
  const W = Math.max(1, Math.round(w * dpr)), H = Math.max(1, Math.round(h * dpr))
  const bezel = Math.max(1, Math.min(o.depth, (Math.min(w, h) / 2) * 0.7)) // small controls keep a clear middle
  const disp = rimDisplacement(bezel, o)
  const max = disp.reduce((m, v) => Math.max(m, v), 0) || 1
  const a = ((o.lightAngle - 90) * Math.PI) / 180, lx = Math.cos(a), ly = Math.sin(a) // -45 -> from the top left
  const make = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return c }
  const dc = make(), sc = make()
  const dctx = dc.getContext('2d'), sctx = sc.getContext('2d')
  if (!dctx || !sctx) return { displacement: '', specular: '', scale: 0 }
  const di = dctx.createImageData(W, H), si = sctx.createImageData(W, H)
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const { d, nx, ny } = edge((x + 0.5) / dpr, (y + 0.5) / dpr, w, h, r)
    const i = (y * W + x) * 4, u = d / bezel
    let m = 0, spec = 0
    if (u >= 0 && u < 1) {
      m = disp[Math.min(SAMPLES - 1, Math.round(u * (SAMPLES - 1)))]! / max
      const facing = -(nx * lx + ny * ly)
      const steep = Math.pow(1 - u, 3) // only the steep outer part of the rim catches the light
      spec = o.lightIntensity * steep * (facing > 0 ? Math.pow(facing, 1.5) : 0.45 * Math.pow(-facing, 2))
    }
    // A convex lens shows what is further in: sample against the outward normal.
    di.data[i] = 128 - nx * m * 127; di.data[i + 1] = 128 - ny * m * 127; di.data[i + 2] = 128; di.data[i + 3] = 255
    si.data[i] = si.data[i + 1] = si.data[i + 2] = 255; si.data[i + 3] = Math.round(Math.min(1, spec) * 255)
  }
  dctx.putImageData(di, 0, 0); sctx.putImageData(si, 0, 0)
  return { displacement: dc.toDataURL(), specular: sc.toDataURL(), scale: max }
}

/** Chromium bends; Safari and Firefox accept url() in backdrop-filter without running it, so they are ruled out. */
function canBend() {
  if (typeof CSS === 'undefined' || !CSS.supports('backdrop-filter', 'url(#x)')) return false
  const brands = (navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } }).userAgentData?.brands
  if (brands) return brands.some((b) => /Chromium/.test(b.brand))
  return /Chrome\/\d/.test(navigator.userAgent) && !/Firefox|FxiOS|CriOS|EdgiOS/.test(navigator.userAgent)
}

const NS = 'http://www.w3.org/2000/svg'
const MAX_SIZES = 200
const RESIZE_SETTLE_MS = 120

class Glass {
  private maps = new Map<string, Maps>()
  private filters = new Map<string, string>()
  private els = new Set<HTMLElement>()
  private defs: SVGDefsElement | null = null
  // Resizes are gathered and drawn once they stop (RESIZE_SETTLE_MS), so dragging a window wider doesn't build two
  // canvases and two PNGs for every size it passes through.
  private resized = new Set<HTMLElement>()
  private settle = 0
  private resize = new ResizeObserver((entries) => {
    for (const e of entries) this.resized.add(e.target as HTMLElement)
    clearTimeout(this.settle)
    this.settle = window.setTimeout(() => { for (const el of this.resized) if (this.els.has(el)) this.update(el); this.resized.clear() }, RESIZE_SETTLE_MS)
  })
  private mutate = new MutationObserver(() => this.schedule())
  private pending = 0
  private nextId = 0
  private bend = canBend()

  constructor(private o: GlassOptions) {
    const svg = document.createElementNS(NS, 'svg')
    svg.setAttribute('aria-hidden', 'true')
    svg.setAttribute('width', '0'); svg.setAttribute('height', '0')
    svg.style.position = 'absolute'
    this.defs = document.createElementNS(NS, 'defs') as SVGDefsElement
    svg.append(this.defs)
    svg.dataset.aryGlass = ''
    document.body.append(svg)
    this.mutate.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'aria-selected', 'disabled'] })
    this.scan()
  }

  private schedule() {
    if (this.pending) return
    this.pending = requestAnimationFrame(() => { this.pending = 0; this.scan() })
  }

  private scan() {
    const now = new Set(document.querySelectorAll<HTMLElement>(GLASS_SELECTOR))
    for (const el of this.els) if (!now.has(el)) this.release(el)
    for (const el of now) if (!this.els.has(el)) { this.els.add(el); this.resize.observe(el); this.update(el) }
  }

  private update(el: HTMLElement) {
    const w = el.offsetWidth, h = el.offsetHeight
    if (w < 8 || h < 8 || w > 1600 || h > 1200) return
    const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2)
    const key = `${w}x${h}x${Math.round(r)}`
    let maps = this.maps.get(key)
    if (!maps) {
      if (this.maps.size >= MAX_SIZES) { this.maps.clear(); this.filters.clear(); this.defs!.replaceChildren() }
      maps = glassMaps(w, h, r, this.o, Math.min(2, window.devicePixelRatio || 1))
      this.maps.set(key, maps)
    }
    if (!maps.specular) return
    el.style.setProperty('--ary-glass-spec', `url(${maps.specular})`)
    // An attribute, not a class: Vue and React own `class` and rewrite it on hover, tooltips and route changes,
    // which would drop a class we added.
    if (this.bend) el.style.backdropFilter = `url(#${this.filter(key, w, h, maps)})`
    el.dataset.aryGlass = this.bend ? 'bend' : 'on'
  }

  /**
   * One filter per size: blur (the frost), then the bend. edgeMode="duplicate": without it the blur pulls in the
   * transparent pixels outside the control and greys its rim.
   * No colour split for `dispersion`: splitting the channels and recombining them darkened every control in Chromium
   * (a white button came out #e2e2e2), and the fringe it adds at 0.5 is too faint to be worth that.
   */
  private filter(key: string, w: number, h: number, maps: Maps) {
    let id = this.filters.get(key)
    if (id) return id
    // A running count: after a MAX_SIZES reset, an id never points at another size's map.
    id = `ary-glass-${++this.nextId}`
    this.defs!.insertAdjacentHTML('beforeend', `
      <filter id="${id}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation="${this.o.frost / 4}" edgeMode="duplicate" result="frost"/>
        <feImage href="${maps.displacement}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="map"/>
        <feDisplacementMap in="frost" in2="map" scale="${maps.scale}" xChannelSelector="R" yChannelSelector="G" result="bent"/>
        <feColorMatrix in="bent" type="saturate" values="1.4"/>
      </filter>`)
    this.filters.set(key, id)
    return id
  }

  private release(el: HTMLElement) {
    this.els.delete(el)
    this.resize.unobserve(el)
    delete el.dataset.aryGlass
    el.style.removeProperty('--ary-glass-spec')
    el.style.removeProperty('backdrop-filter')
  }

  stop() {
    this.mutate.disconnect()
    if (this.pending) cancelAnimationFrame(this.pending)
    clearTimeout(this.settle)
    for (const el of [...this.els]) this.release(el)
    this.resize.disconnect()
    this.defs?.ownerSVGElement?.remove()
    this.defs = null
  }
}

let running: Glass | null = null

/** Turn the glass runtime on or off. Safe to call on every theme change, and a no-op on the server. */
export function syncGlass(on: boolean, options: Partial<GlassOptions> = {}) {
  if (typeof document === 'undefined' || typeof ResizeObserver === 'undefined') return
  const reduced = window.matchMedia?.('(prefers-reduced-transparency: reduce)').matches
  if (on && !reduced) running ??= new Glass({ ...GLASS_DEFAULTS, ...options })
  else { running?.stop(); running = null }
}
