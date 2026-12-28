export interface DangerConfirm {
    title: string;
    /** What will happen, in a sentence. */
    content?: string;
    /** The verb, e.g. "Delete user"; never a bare "OK". */
    okText: string;
    /** The Cancel button; RowActionsMenu passes its own translated word. */
    cancelText?: string;
}
/**
 * The one confirmation for every destructive action: a centred modal, a red button named after the action, focus on Cancel.
 * If `onConfirm` returns a promise the button spins until it settles. Report errors inside `onConfirm`; the modal closes either way.
 */
export declare function confirmDanger({ onConfirm, ...options }: DangerConfirm & {
    onConfirm: () => unknown;
}): void;
