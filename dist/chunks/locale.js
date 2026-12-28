import { reactive, inject, provide, computed, toValue } from "vue";
import { w as words } from "./words.js";
const labels = reactive({ ...words });
const MESSAGES = /* @__PURE__ */ Symbol("ary.messages");
const DIRECTION = /* @__PURE__ */ Symbol("ary.direction");
function provideMessages(messages) {
  const parent = inject(MESSAGES, null);
  provide(MESSAGES, computed(() => ({ ...parent?.value, ...toValue(messages) })));
}
function useLabels() {
  const given = inject(MESSAGES, null);
  return new Proxy(labels, { get: (all, key) => given?.value?.[key] ?? Reflect.get(all, key) });
}
function provideDirection(direction) {
  const parent = inject(DIRECTION, null);
  provide(DIRECTION, computed(() => toValue(direction) ?? parent?.value));
}
const useDirection = () => inject(DIRECTION, computed(() => void 0));
export {
  provideMessages as a,
  useLabels as b,
  labels as l,
  provideDirection as p,
  useDirection as u
};
