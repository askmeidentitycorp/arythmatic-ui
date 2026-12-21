import { reactive } from "vue";
import { readTheme, saveTheme } from "../theme.js";
const mq = typeof window !== "undefined" && window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
let key = "ary.theme";
const theme = reactive({
  style: "normal",
  mode: "light",
  systemDark: !!mq?.matches,
  get dark() {
    return this.mode === "system" ? this.systemDark : this.mode === "dark";
  },
  set(p) {
    Object.assign(theme, p);
    saveTheme(key, theme);
  }
});
mq?.addEventListener("change", (e) => {
  theme.systemDark = e.matches;
});
function setupTheme(storageKey, defaults) {
  key = storageKey;
  Object.assign(theme, readTheme(key, defaults));
}
const useTheme = () => theme;
export {
  setupTheme as s,
  useTheme as u
};
