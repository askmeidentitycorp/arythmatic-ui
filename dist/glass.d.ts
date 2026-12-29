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
    frost: number;
    /** 0-1: how strongly the rim bends what is behind. */
    refraction: number;
    /** px from the edge that the curved rim reaches. */
    depth: number;
    /** Figma's dispersion. Kept for the record; not drawn (see Glass.filter). */
    dispersion: number;
    /** Degrees, Figma's convention: -45 is light from the top left. */
    lightAngle: number;
    /** 0-1: strength of the specular rim. */
    lightIntensity: number;
}
export declare const GLASS_DEFAULTS: GlassOptions;
/** What gets glass: controls, as in the Figma design, plus anything marked .ary-glass (a highlighted card, say). */
export declare const GLASS_SELECTOR: string;
/**
 * The rim's displacement in px, from the outer edge (index 0) to where the flat top starts (last index).
 * Pure, so it is tested on its own.
 */
export declare function rimDisplacement(bezel: number, { depth, refraction }: Pick<GlassOptions, 'depth' | 'refraction'>): Float32Array<ArrayBuffer>;
interface Maps {
    displacement: string;
    specular: string;
    scale: number;
}
/** The displacement and specular images for one size, as data URLs. Needs a canvas (browser only). */
export declare function glassMaps(w: number, h: number, r: number, o?: GlassOptions, dpr?: number): Maps;
/** Turn the glass runtime on or off. Safe to call on every theme change, and a no-op on the server. */
export declare function syncGlass(on: boolean, options?: Partial<GlassOptions>): void;
export {};
