// Generated from src/tokens/tokens.json by scripts/build-tokens.mjs. Don't edit: change the JSON, then `npm run tokens`.

/** Each look's Ant Design values, for antTokens(). */
export const antLooks = {
  normal: {
    light: { primary: "#ffaa00", link: "#8a5a00", layout: "#ffffff", container: "#ffffff", elevated: "#ffffff", border: "#e4e0d6", border2: "#eeebe4", text: "#29221c", text2: "#5c5346", placeholder: "#757067", error: "#c93136", rowHover: "#fbfaf6", track: "#f2f0eb", radius: 10, radiusLG: 16 },
    dark: { primary: "#ffaa00", link: "#ffc860", layout: "#171513", container: "#211d19", elevated: "#2a241f", border: "#3a332b", border2: "#2f2923", text: "#ebe5da", text2: "#c2b9aa", placeholder: "#a39a8b", error: "#ff6b70", rowHover: "#27221d", track: "#322b24", radius: 10, radiusLG: 16 }
  },
  clay: {
    light: { primary: "#ffaa00", link: "#8a5a00", layout: "#f0efeb", container: "#f7f6f2", elevated: "#fbfaf7", border: "#dedbd3", border2: "#e8e6e0", text: "#29221c", text2: "#5c5346", placeholder: "#757067", error: "#c93136", rowHover: "#f3f1ec", track: "#e8e6e0", radius: 14, radiusLG: 24 },
    dark: { primary: "#ffaa00", link: "#ffc860", layout: "#1c1916", container: "#26211c", elevated: "#2f2923", border: "#3b342c", border2: "#322b24", text: "#ebe5da", text2: "#c2b9aa", placeholder: "#a39a8b", error: "#ff6b70", rowHover: "#2b2520", track: "#1f1b17", radius: 14, radiusLG: 24 }
  },
  glass: {
    light: { primary: "#ffaa00", link: "#8a5a00", layout: "#f3f2ee", container: "rgba(255, 255, 255, .62)", elevated: "#ffffff", border: "rgba(41, 34, 28, .13)", border2: "rgba(41, 34, 28, .08)", text: "#29221c", text2: "#544b3f", placeholder: "#757067", error: "#c93136", rowHover: "rgba(255, 255, 255, .55)", track: "rgba(41, 34, 28, .07)", radius: 12, radiusLG: 20 },
    dark: { primary: "#ffaa00", link: "#ffc860", layout: "#120f0c", container: "rgba(41, 34, 28, .5)", elevated: "#221d18", border: "rgba(255, 255, 255, .12)", border2: "rgba(255, 255, 255, .07)", text: "#ece6db", text2: "#c8bfb0", placeholder: "#a39a8b", error: "#ff6b70", rowHover: "rgba(255, 255, 255, .05)", track: "rgba(255, 255, 255, .08)", radius: 12, radiusLG: 20 }
  }
}

/** Ant derives its alert and message backgrounds from these, so they are mid-tone fills, not text colours. */
export const antShared = { font: "'Stack Sans Text', system-ui, -apple-system, 'Segoe UI', sans-serif", warning: "#e8a33d", success: "#1c8559", controlHeight: 36, fontSize: 14, cardPadding: 20 }

/** Series colours in their fixed order: amber, blue, clay red, green, violet. They tell apart with every common kind of colour blindness and hold 3:1 on the card, in light and dark; neighbours are what was checked, so don't reorder them. ECharts draws on a canvas, so the CSS variables can't reach it: axis text, tooltip and card colours come from Normal's tokens. */
export const chartColors = {
  light: [ "#c98600", "#2f6fc4", "#d0553a", "#178f6c", "#8a55b5" ],
  dark: [ "#d08a00", "#3987e5", "#d95f45", "#25a07a", "#a074d0" ]
}

/** Axis text, grid, tooltip and card colours for charts, from Normal's tokens. */
export const chartInk = {
  light: { muted: "#5c5346", surface: "#ffffff", text: "#29221c", grid: "rgba(41, 34, 28, .08)" },
  dark: { muted: "#c2b9aa", surface: "#211d19", text: "#ebe5da", grid: "rgba(255, 255, 255, .08)" }
}

/** Avatar colours (personColor): all dark enough for white text, in both modes. */
export const peopleColors = [ "#3b6a8f", "#2b7a4b", "#946000", "#a8455a", "#7d4f7a", "#2a7570", "#b4501d", "#4f4840" ]
