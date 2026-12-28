import { type ComputedRef, type MaybeRefOrGetter } from 'vue';
import type { Direction, Labels } from './words';
/**
 * The words the components below say, in the app's language. ThemeProvider's `messages` prop does this for the whole
 * app; call it in a component of your own for one part. What isn't given falls back to `labels`.
 *
 *   provideMessages(() => ({ retry: t('common.retry'), search: t('common.search') }))
 */
export declare function provideMessages(messages: MaybeRefOrGetter<Partial<Labels> | undefined>): void;
/** The words for this component: what a provider gave, else the global `labels`. Reactive, like `labels`. */
export declare function useLabels(): Readonly<Labels>;
/** The writing direction for the components below (ThemeProvider's `direction` prop). */
export declare function provideDirection(direction: MaybeRefOrGetter<Direction | undefined>): void;
export declare const useDirection: () => ComputedRef<Direction | undefined>;
