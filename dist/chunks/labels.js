import { reactive } from "vue";
import { w as words } from "./words.js";
const labels = reactive({ ...words });
export {
  labels as l
};
