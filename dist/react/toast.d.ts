/**
 * Where toasts appear: once, in the root layout, inside ThemeProvider. Then call toast() from anywhere (see src/toast.ts).
 *
 *   <ThemeProvider …><AppShell …>{children}</AppShell><ToastHost /></ThemeProvider>
 *
 * Bottom right, bottom centre on phones, three at most. Pointing at them or tabbing into them stops their clocks;
 * Escape closes the newest. Replaces sonner, react-hot-toast and the apps' own toast contexts.
 */
export declare function ToastHost(): import("react").JSX.Element;
