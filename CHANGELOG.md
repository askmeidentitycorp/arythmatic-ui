# Changelog

Every change apps can see, newest first. Versions follow [semver](https://semver.org); before 1.0 a minor version
may break, and the entry says so with `BREAKING:`.

## Unreleased

- BREAKING: `style.css` no longer styles the page itself (body, headings, selection, placeholders, reduced motion). Import `@arythmatic/ui/base.css` for those page defaults; `scoped.css` is new for apps that want only the library and Ant.
- BREAKING: `--tile-bg` is removed (nothing read it).
- One colour source, `src/tokens/tokens.json`; `npm run tokens` writes `tokens.css` and Ant's values. New `--surface-raised`, `--radius-control` and `--line-input` (3:1 field borders; Ant fields only, buttons keep the light edge). Muted text is 4.5:1 in Clay and Glass.
- One visible focus ring (`--focus-ring`) on every library element and Ant control.
- Each app's own theme names (`ThemeAttrs`: `darkClass`, `lightClass`, `themeAttr`, `styleAttr`, `normalName`), and `solid` is read as Normal.
- Translations and direction: `messages` and `direction` on `ThemeProvider`, `provideMessages`/`useLabels`/`provideDirection`, React `MessagesProvider`.
- `setAccent(color)` and `accent` on `ThemeProvider` for a tenant's own colour; a colour it can't read keeps amber.
- `@arythmatic/ui/core` (no Ant, no vue-router) and `/shell` entries; `svgIcon` is exported.
- The AppShell drawer traps focus on phones, and leaves keys to a dialog or popover opened from it.
- Vue `confirmDanger` takes `cancelText`, and DataTable's actions header follows `messages`. `applyDirection()`: going back from `rtl` clears `dir`.
- Glass marks controls with `data-ary-glass`, so hover and route changes no longer drop the rim.
- Spacing, type, layer and motion scales (`--space-*`, `--text-*`, `--z-*`, `--dur-*`, `--ease-*`) and a `--focus-ring` token at 3:1 or more on light and dark.
- CI on every PR: type check, tests, build, `dist/` in step with `src/`, an axe check and screenshots of every playground page in all six looks, compared with `main`. Tagged versions publish to GitHub Packages.

## 0.2.0

- Clay uses the Figma Meetings screens' own values, on controls (buttons, icon buttons, avatars, the selected tab or nav item) instead of cards. New tokens `--fx-raised`, `--fx-raised-accent`, `--fx-avatar`.
- Glass: frost and a lit curved rim in every browser; Chrome, Edge and the desktop app also bend what is behind (`glass.ts`, started by `ThemeProvider`). Glass looks get background art.
- BREAKING (looks only): Clay cards are flat now, so CRM looks different for people who chose Clay or Glass.

## 0.1.1

- The app frame's styles no longer reach page content.

## 0.1.0

- First version: theme tokens and fonts, three looks in light and dark, and Vue and React components for the app frame, list pages, cards, charts and the editor.
