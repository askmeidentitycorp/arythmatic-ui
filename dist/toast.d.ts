/**
 * Toasts: a short note that something just happened ("Invoice sent"), in a corner, gone on its own.
 * Framework-free: one list, drawn by the Vue or the React <ToastHost />. Put one host at the root of the app,
 * then call toast() from anywhere: a store, a request helper, a component.
 *
 *   toast.success('Invoice sent', { action: { label: 'Undo', onClick: unsend } })
 *   toast.error("Couldn't save", 'The server didn't answer.')      a description as the second argument, as the LMS store has it
 *   toast.promise(save(), { loading: 'Saving…', success: 'Saved', error: (e) => errorReason(e) })
 *
 * Not for something the person must act on before going on (a modal), a problem with one field (say it at the field),
 * or a state of the whole page, such as a trial running out (a Banner).
 */
export type ToastTone = 'info' | 'success' | 'warning' | 'error' | 'loading';
export interface ToastAction {
    label: string;
    onClick: () => unknown;
}
export interface ToastOptions {
    tone?: ToastTone;
    /** A second line: the reason, or what happens next */
    description?: string;
    /** One button, such as Undo. The toast closes when it is pressed. */
    action?: ToastAction;
    /** ms on screen; 0 stays until closed. Errors and toasts with an action stay longer. */
    duration?: number;
    /** Reuse an id to change a toast in place: a "Saving…" that becomes "Saved". */
    id?: string;
}
export interface ToastItem {
    id: string;
    message: string;
    tone: ToastTone;
    description?: string;
    action?: ToastAction;
    duration: number;
}
/** What a host draws, and what it reads out: the newest toast's words, polite or, for errors, at once. */
export interface ToastState {
    items: ToastItem[];
    polite: string;
    alert: string;
}
/** More than this many at once is noise: older ones wait, with their clocks stopped, until there is room. */
export declare const TOAST_LIMIT = 3;
declare function show(message: string, options?: ToastOptions): string;
/** Closes one toast, or all of them. */
declare function dismiss(id?: string): void;
type More = string | Omit<ToastOptions, 'tone'>;
export interface PromiseMessages<T> {
    loading: string;
    success: string | ((value: T) => string);
    error: string | ((error: unknown) => string);
}
/** "Saving…" until the promise settles, then "Saved" or the error, in the same place. Returns the promise. */
declare function promise<T>(p: Promise<T>, m: PromiseMessages<T>): Promise<T>;
export declare const toast: typeof show & {
    info: (message: string, more?: More) => string;
    success: (message: string, more?: More) => string;
    warning: (message: string, more?: More) => string;
    error: (message: string, more?: More) => string;
    /** Stays until you change it by its id, or close it */
    loading: (message: string, more?: More) => string;
    promise: typeof promise;
    dismiss: typeof dismiss;
};
export declare const getToastState: () => ToastState;
/** The server never has toasts. */
export declare const getServerToastState: () => ToastState;
export declare function subscribeToasts(listener: () => void): () => void;
/** Stops every clock while `reason` holds ('hover', 'focus'); resumeToasts(reason) lets them run again. */
export declare function pauseToasts(reason: string): void;
export declare function resumeToasts(reason: string): void;
/**
 * Escape closes the newest toast. Not when a dialog or menu is open: that Escape is theirs.
 * The hosts listen on the document while they are mounted.
 */
export declare function toastKeydown(e: KeyboardEvent): void;
export {};
