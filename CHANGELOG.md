# Changelog

Every change apps can see, newest first. Versions follow [semver](https://semver.org); before 1.0 a minor version
may break, and the entry says so with `BREAKING:`.

## Unreleased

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
