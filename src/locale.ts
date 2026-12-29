import { computed, inject, provide, toValue, type ComputedRef, type InjectionKey, type MaybeRefOrGetter } from 'vue'
import { labels } from './labels'
import type { Direction, Labels } from './words'

const MESSAGES: InjectionKey<ComputedRef<Partial<Labels>>> = Symbol('ary.messages')
const DIRECTION: InjectionKey<ComputedRef<Direction | undefined>> = Symbol('ary.direction')

/**
 * The words the components below say, in the app's language. ThemeProvider's `messages` prop does this for the whole
 * app; call it in a component of your own for one part. What isn't given falls back to `labels`.
 *
 *   provideMessages(() => ({ retry: t('common.retry'), search: t('common.search') }))
 */
export function provideMessages(messages: MaybeRefOrGetter<Partial<Labels> | undefined>) {
  const parent = inject(MESSAGES, null)
  provide(MESSAGES, computed(() => ({ ...parent?.value, ...toValue(messages) })))
}

/** The words for this component: what a provider gave, else the global `labels`. Reactive, like `labels`. */
export function useLabels(): Readonly<Labels> {
  const given = inject(MESSAGES, null)
  return new Proxy(labels, { get: (all, key) => (given?.value as Record<PropertyKey, string> | undefined)?.[key] ?? Reflect.get(all, key) })
}

/** The writing direction for the components below (ThemeProvider's `direction` prop). */
export function provideDirection(direction: MaybeRefOrGetter<Direction | undefined>) {
  const parent = inject(DIRECTION, null)
  provide(DIRECTION, computed(() => toValue(direction) ?? parent?.value))
}
export const useDirection = () => inject(DIRECTION, computed(() => undefined))
