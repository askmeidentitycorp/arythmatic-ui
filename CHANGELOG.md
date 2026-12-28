# Changelog

Every change apps can see, newest first. Versions follow [semver](https://semver.org); before 1.0 a minor version
may break, and the entry says so with `BREAKING:`.

## Unreleased

## 0.3.0

- BREAKING: the variables whose names Tailwind 4 also uses get an `ary-` prefix, so `react.css` beside Tailwind no longer resizes Tailwind's utilities (`text-sm` was 13 px instead of 14): `--text-xs`…`--text-4xl` → `--ary-text-*`, `--leading-tight`/`-normal` → `--ary-leading-*`, `--ease-out`/`-in-out` → `--ary-ease-*`, and `--radius-sm`, `--shadow-sm`, `--font-mono` → `--ary-radius-sm`, `--ary-shadow-sm`, `--ary-font-mono`. An app that reads one of those in its own CSS renames it.
- BREAKING (React): `@arythmatic/ui/react` also needs `@radix-ui/react-dropdown-menu` (DropdownMenu and RowActionsMenu sit on it). The date pickers are in `@arythmatic/ui/react/dates` and need `react-day-picker@9` and `@radix-ui/react-popover`.
- Navigation and data: React `DataTable` sorts and pages, `Pagination` (and the page helpers), `DropdownMenu`, `Breadcrumb`, `Badge`, `DatePicker` and `DateRangePicker`, and a `CommandPalette` for Vue and React. Ant's pagination, breadcrumb, menus, dates, badges and sorters match the library; the count badge is the filled red, readable in every look. All of it reads `messages`.
- Date boxes read days typed in a locale's own digits (٢٤/١٢/٢٠٢٦), and always show the Gregorian calendar the values are in.
- Escape closes the innermost layer first: a Popover inside a Modal or Drawer, an Ant date picker inside a Vue Drawer. A React tooltip no longer opens when a script puts focus back on its button.
- Vue `ThemeProvider` mends Ant markup that screen readers trip on and no prop reaches (`antA11y.ts`): the table's sort arrows, the pager's page-size select and the small pager's page box. Apps without `ThemeProvider` can call `watchAnt()` themselves.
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
- BREAKING (React): `@arythmatic/ui/react` and `/react/editor` import `@radix-ui/react-tooltip`; install it. jsdom tests that focus an `IconButton` need a `ResizeObserver` stub.
- Feedback for Vue and React: `toast()` with one `ToastHost`, `Spinner`, `SkeletonText`/`Table`/`Cards`/`List`, `Banner`, React `Alert` and `Tooltip` (`IconButton` shows its name; `noTooltip` turns it off). Ant's alert, tooltip, spin and skeleton match. `StatusPill` tones `info`, `live`, `scheduled`, `soon`. All of it is in `/core` too, and reads `messages`.
- DataTable's Select all box is a native indeterminate checkbox, which screen readers announce correctly.
- BREAKING (React): `Modal` is on Radix Dialog, and React apps install `@radix-ui/react-dialog`, `-tabs`, `-checkbox`, `-switch` and `-radio-group` (optional peers). New props: `description`, `size`, `labelledBy`, `ariaLabel`, `initialFocusRef`, `closeOnBackdrop`; `title` is optional.
- `Drawer` for Vue and React (a bottom sheet on phones), React `Tabs`, `Checkbox`, `Switch`, `RadioGroup`, Vue `Field` and `SelectField` that name Ant's controls. Ant's checkbox, radio and switch match; the indeterminate box is filled so its mark reads in dark looks. `Popover` follows its trigger on scroll.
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
