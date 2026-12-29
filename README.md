# Arythmatic UI

The shared look of every Arythmatic app: colours, fonts, light and dark, the three styles (Normal, Clay, Glass), and the components most screens are made of, for Vue and for React. It goes with [`@arythmatic/icons`](https://github.com/askmeidentitycorp/arythmatic-icons).

See everything: `npm install && npm run dev`, then `/` for Vue and `/react.html` for React.

| Import | What | Needs |
|---|---|---|
| `@arythmatic/ui` | The Vue components, plus everything in `theme` | Vue 3.5, Ant Design Vue 4, vue-router 4 or 5 |
| `@arythmatic/ui/core` | The same without what needs Ant or the router: `theme`, `labels` and `useLabels`, the helpers, `svgIcon`, and `PageHeader`, `StatCards`, `StatusTabs`, `CardGrid`, `DistBar`, `EmptyState`, `StatusPill`, `PersonAvatar`, `ProgressCell`, `MoneyCell`, `RelativeTime` | Vue 3.5 |
| `@arythmatic/ui/shell` | `AppShell` on its own | Vue 3.5, Ant Design Vue 4, vue-router |
| `@arythmatic/ui/chart`, `/editor` | Vue `Chart`, `RichTextEditor` | ECharts; Tiptap 3 |
| `@arythmatic/ui/style.css` | For Vue: fonts, tokens, page defaults (`base.css`), Ant Design fixes, component styles | |
| `@arythmatic/ui/scoped.css` | `style.css` without the page defaults: changes nothing outside `.ary-*` and `.ant-*` | |
| `@arythmatic/ui/base.css` | Only the page defaults (see below) | |
| `@arythmatic/ui/react` | The React components, plus everything in `theme` | React 19 and seven Radix packages (see below); `/react/dates` also needs `react-day-picker` 9 and `@radix-ui/react-popover` |
| `@arythmatic/ui/react/chart`, `/react/editor` | React `Chart`, `RichTextEditor` | ECharts; Tiptap 3, plus the Radix packages above (the editor's toolbar uses the React components) |
| `@arythmatic/ui/react.css` | For React: fonts, tokens, component styles. No page defaults, so it sits beside Tailwind (no variable shares a Tailwind 4 theme name; the ones that would are `--ary-text-*`, `--ary-leading-*`, `--ary-ease-*`) | |
| `@arythmatic/ui/theme` | Read, save and apply a person's look (with the app's own theme names); `setAccent()` for a tenant's colour; `antTheme()` for Ant's ConfigProvider | Nothing: any app |
| `@arythmatic/ui/tokens.css`, `/fonts.css` | Only the CSS variables; only the fonts | Nothing: any app |

## Set up a Vue app

```bash
npm install https://codeload.github.com/askmeidentitycorp/arythmatic-ui/tar.gz/refs/tags/v0.1.1
```

```ts
// main.ts
import 'ant-design-vue/dist/reset.css'
import '@arythmatic/ui/style.css' // after Ant's reset, before your own CSS
import { setupTheme } from '@arythmatic/ui'

setupTheme('crm.theme') // your app's localStorage key; keep the one you have so people keep their choice
```

```vue
<!-- App.vue. `fixed` keeps pages your customers see on Normal, light. -->
<ThemeProvider :fixed="isPublicPage"><router-view /></ThemeProvider>
```

The fonts come with the CSS: remove any Google Fonts links. In `index.html`, apply the saved look before first paint, or dark-mode users see a white flash:

```html
<script>
  (function () {
    if (/^\/(i|q|f|pay)\//.test(location.pathname)) return // your public pages, same as `fixed`
    try {
      var t = JSON.parse(localStorage.getItem('crm.theme') || '{}') // same key as setupTheme
      var dark = t.mode === 'dark' || (t.mode === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)
      var style = ['clay', 'glass'].indexOf(t.style) >= 0 ? t.style : 'normal' // 'solid' and anything else is Normal
      var el = document.documentElement
      el.dataset.style = style
      el.dataset.mode = dark ? 'dark' : 'light'
      el.style.colorScheme = dark ? 'dark' : 'light'
      // Only if you pass ThemeProvider your app's own names (see "Your app's theme names"); keep the lines you use:
      // el.classList.toggle('dark', dark)                                           // darkClass="dark"
      // el.classList.toggle('light', !dark)                                         // lightClass="light"
      // el.setAttribute('data-theme', dark ? 'dark' : 'light')                      // themeAttr="data-theme"
      // el.setAttribute('data-visual-style', style === 'normal' ? 'solid' : style) // styleAttr="data-visual-style" normalName="solid"
    } catch (e) {}
  })()
</script>
```

`useTheme()` gives `style`, `mode`, `dark` and `set({ mode: 'dark' })`, the same as the CRM's old Pinia store.

### Your app's theme names

The library keys its looks off `<html data-style data-mode>`. An app whose own CSS reads other names keeps them while it moves over: `ThemeProvider` (Vue and React) and `applyTheme(style, dark, attrs)` also set them. `'solid'` is taken as `'normal'` wherever a style comes in (saved choices, `defaults`, `set()`).

| App | Its names | Pass |
|---|---|---|
| Learner | `class="dark"` / `class="light"` on `<html>` | `darkClass="dark" lightClass="light"` |
| Connect | `data-theme="light\|dark"` | `themeAttr="data-theme"` |
| Notes | `class="dark"`, `data-theme`, `data-visual-style="solid\|clay\|glass"` | `darkClass="dark" themeAttr="data-theme" styleAttr="data-visual-style" normalName="solid"` |
| Meetings | `data-theme`, `data-visual-style="solid\|clay\|glass"` | `themeAttr="data-theme" styleAttr="data-visual-style" normalName="solid"` |

(Learner also puts the class on `<body>`; the provider sets `<html>` only.) Add the matching lines to the no-flash script above.

### Page defaults (`base.css`)

`base.css` is the only part of the library that styles the app's own elements: the body's font, size, colours and the Glass background, headings in the display font, the amber text selection, placeholder colour, form controls in the page font, and, for people who ask for reduced motion, no transitions or animations anywhere. `style.css` includes it, so Vue apps look as they did. An app with its own page styles uses `scoped.css` instead (and can still add `base.css` on its own). `react.css` leaves it out; add `import '@arythmatic/ui/base.css'` if you want it. Everything else is scoped to `.ary-*` and `.ant-*`, and reduced motion there only stops the library's and Ant's own transitions; a test checks a plain page looks the same with and without the library's CSS.

### A tenant's own colour (`setAccent`)

Learner and Connect brand each tenant. `setAccent('#2563eb')` (from `@arythmatic/ui/theme`, or either entry) puts the tenant's colour in place of amber in every look, light and dark: it sets `--primary` and works out `--primary-2`, `--primary-3`, `--primary-soft`, `--primary-line`, `--primary-glow`, `--on-primary` (dark or white, whichever reads 4.5:1 or better on it) and `--primary-ink` (accent-coloured text, darkened or lightened until it is 4.5:1 on every surface), and points `--focus-ring` at the ink. A colour nothing reads on (a mid grey) is nudged just far enough that text does. `setAccent(null)` goes back to amber; `accentTokens(color)` gives the values without touching the page. In Vue, pass it to `ThemeProvider`'s `accent` instead, so Ant's buttons and links follow (`antTheme(style, dark, ant, accent)` if you build Ant's theme yourself); React's `ThemeProvider` takes `accent` too.

## Set up a React app

```bash
npm install @radix-ui/react-dialog @radix-ui/react-tabs @radix-ui/react-checkbox @radix-ui/react-switch @radix-ui/react-radio-group @radix-ui/react-tooltip @radix-ui/react-dropdown-menu
# and for @arythmatic/ui/react/dates
npm install react-day-picker@9 @radix-ui/react-popover
```

```tsx
// app/layout.tsx (Next.js)
import '@arythmatic/ui/react.css'
import { AppFrame } from './AppFrame'

// AppFrame.tsx
'use client'
import { AppShell, ThemeProvider } from '@arythmatic/ui/react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export const AppFrame = ({ children }) => (
  <ThemeProvider storageKey="notes.theme" link={Link}>
    <AppShell appName="Arythmatic Notes" storageKey="notes.collapsed" path={usePathname()} nav={nav} user={user}>{children}</AppShell>
  </ThemeProvider>
)
```

Put the same no-flash script in the layout's `<head>`, and `suppressHydrationWarning` on `<html>`. The page background and text colour are yours to set: `background: var(--bg); color: var(--text); font-family: var(--font)`.

Names and looks match the Vue ones. React has no Ant Design here, so it also gets `Button`, `TextField`, `TextArea`, `SelectField`, `Modal`, `Drawer`, `Tabs`, `Checkbox`, `Switch`, `RadioGroup`, `Popover`, `Tooltip`, `Alert` and a plain `DataTable`. The dialogs and choices are built on Radix, for the keyboard and screen-reader work; in jsdom tests, stub `ResizeObserver`.

## Components

Each file in `src/components` opens with an example.

| For | Components |
|---|---|
| The app | `ThemeProvider`, `AppShell`, `AppearancePicker`, `ArythmaticLogo` |
| A page | `PageHeader`, `StatCards`, `StatusTabs`, `FilterBar`, `FilterChip`, `BulkActionBar`, `DataTable`, `EmptyState`, `ErrorState` |
| Cards | `CardGrid`, `EntityCard` (a course, a batch, a file) |
| Numbers | `Chart` (bars, lines), `DistBar` (parts of a whole) |
| Text | `RichTextEditor` |
| A table cell | `StatusPill`, `PersonCell`, `PersonAvatar`, `ProgressCell`, `MoneyCell`, `RelativeTime`, `RowActionsMenu` |
| Actions | `IconButton`, `confirmDanger()` |
| Feedback | `toast()` with `ToastHost`, `Banner`, `Spinner`, `SkeletonText`, `SkeletonTable`, `SkeletonCards`, `SkeletonList`; React also `Tooltip`, `Alert` |
| Helpers | `money`, `relativeTime`, `exactDateTime`, `initials`, `humanize`, `tagTone`, `actionsColumn`, `svgIcon` (Vue: an `@arythmatic/icons` SVG as a component Ant lays out like its own) |
| Overlays and forms | `Drawer`, `Field`, `SelectField` (Vue); `Drawer`, `Modal`, `Tabs`, `Checkbox`, `Switch`, `RadioGroup` (React) |
| CSS classes | `ary-page`, `ary-surface`, `ary-chip`, `ary-date-chip` (`late`, `ok`), `ary-delta` (`up`, `down`, `flat`), `ary-ref`, `ary-muted`, `ary-small`, `ary-ellipsis`, `ary-sr` |

In Vue, for everything else (buttons, forms, modals, dates) use Ant Design Vue directly: `ThemeProvider` and `style.css` already give it the look. Don't wrap an Ant component only to restyle it.

**Other languages and right-to-left:** the few words the components say themselves (`retry`, `search`, `openMenu`…, all in `src/words.ts`) come from `ThemeProvider`'s `messages`, falling back to English `labels`:

```vue
<ThemeProvider :messages="{ retry: t('common.retry'), search: t('common.search') }" :direction="locale === 'ar' ? 'rtl' : 'ltr'">
```

```tsx
<ThemeProvider storageKey="notes.theme" messages={messages} direction={dir}>
```

The messages are reactive, so a language switch re-renders them. For one part of the app, `provideMessages(() => ({…}))` in a Vue component or `<MessagesProvider messages={…}>` in React; your own components read the words with `useLabels()`. `Object.assign(labels, {…})` still works as the app-wide fallback. `direction="rtl"` sets `dir` on `<html>`, gives Ant's ConfigProvider the direction, and mirrors `AppShell` (the sidebar and its drawer sit on the right; `AppShell` also takes its own `direction`). The components' CSS uses logical properties (`margin-inline-start`, `inset-inline-start`), so build yours the same way. Ant's own texts (date pickers, pagination) still come from Ant's `locale` on your own ConfigProvider.

**Charts:** `npm install echarts`. Two measures on different scales are two charts, never two axes; parts of a whole are a `DistBar`, not a pie. At most five series, always in the same order.

**Feedback** (see each file's opening comment; the Feedback page in `npm run dev` shows every state):

- **Toast**: `toast.success('Invoice sent', { action: { label: 'Undo', onClick } })`, also `.info`, `.warning`, `.error`, `.loading`, `.promise(p, { loading, success, error })`, `.dismiss(id?)`. A string second argument is the description, as the LMS store has it. Put one `<ToastHost />` at the app's root; the same store serves Vue and React. For something that just happened and passes. Not for a field's error (say it at the field), a choice the person must make (a modal) or a state of the account (a Banner). Replaces the LMS `toast.store`, Ant's `message` and `notification`, and the React apps' toast libraries.
- **Spinner**: a short wait in a small place. Vue: `<a-spin>` already looks like it (style.css); `Spinner` is for inline spots and has the same markup as React's. Waiting for a table, cards or a list? Use its skeleton: it shows the shape that is coming.
- **Skeletons**: `SkeletonTable` (DataTable shows it on its own for the first load), `SkeletonCards` (CardGrid and EntityCard), `SkeletonList`, `SkeletonText`. Only for the first load; a reload keeps what is there. Replaces the apps' own grey boxes and `a-skeleton` blocks shaped by hand (Ant's `a-skeleton` is restyled too).
- **Tooltip**: a few words on hover, keyboard focus or long press. `IconButton` shows its name as one; `noTooltip` turns that off. Vue uses `<a-tooltip>` (restyled); React gets `Tooltip` on Radix. Never the only place something is said.
- **Alert and Banner**: `info`, `success`, `warning`, `error`. An alert is about one part of a page and stays until fixed: Vue uses `<a-alert show-icon>` (restyled), React `Alert`. A `Banner` is about the whole app or account, full width at the top, one at a time; it replaces the LMS `TrialBanner` and `BillingStatusBanner` shells. Errors are read out at once.
- **StatusPill** has `info` and Meetings' `live` (a pulsing red dot, still for reduced motion), `scheduled`, `soon`. Meetings' map: in_progress and live to `live`, waiting to `soon`, ended to `neutral`, cancelled to `danger`.

**Editor:** `npm install @tiptap/vue-3 @tiptap/pm @tiptap/core @tiptap/starter-kit @tiptap/extension-image @tiptap/extensions` (`@tiptap/react` for React). It gives HTML; clean it on the server before showing it to others. Formatting it has no button for (colours, alignment, tables) is dropped when old text is opened, so check your saved content before switching to it.

## Overlays and forms

**Drawer** (Vue and React): a panel over the page from the right, left or bottom, for a record's details, a filter set or a short form beside the list it changes. `size` small, middle or large; on phones a side drawer comes up as a bottom sheet (`phoneSheet={false}` keeps it at the side). It is a named dialog: Tab stays inside, Escape closes the top one wherever focus is, and focus goes back to what opened it. Not for a question that needs an answer first (a modal), nor for the app's navigation (AppShell has its own). Vue's wraps Ant's `a-drawer`, which has no dialog role, no focus trap and no focus return; use it in place of `a-drawer` (the LMS dashboard has 27 files of them). React's replaces Notes' `AIChatDrawer` and `MobileDrawer` panels.

**Modal** (React): on Radix Dialog now, with the same props as before plus `description`, `size`, `initialFocusRef`, `labelledBy`, `ariaLabel` and `closeOnBackdrop` from Connect's `components/shared/Modal.tsx`, which it replaces, as it does Notes' `components/ui/Modal.tsx`. Focus starts on the first field (or `data-first`, or `initialFocusRef`), never on the ✕.

**Field and SelectField** (Vue): a label, a hint, an error and `required` for one Ant control. Ant's Select, Switch and DatePicker have no name outside `<a-form-item name>`, which fails axe's critical checks; inside a Field they are named and described. `<Field label="Notify me" v-slot="f"><a-switch v-bind="f" v-model:checked="on" /></Field>`; for a select, `<SelectField v-model:value="plan" label="Plan" :options="plans" />`, which also fixes what Ant's combobox says while closed. In an `a-form` with `name` on each item, Ant labels them already; Field is for everything else.

**Tabs** (React): pills over panels, "Details, Activity, Files". To filter one list, use `StatusTabs`, which has no panels. Vue keeps Ant's `a-tabs`.

**Checkbox, Switch, RadioGroup** (React): labelled, with `hint`, `error` and `disabled`. Amber when on, with a dark mark; the off edge is `--muted`, 3:1 on every surface. A Switch acts at once; in a form saved with a button, use a Checkbox. More than about six options, a `SelectField`. Vue keeps Ant's, restyled to match.
## Navigation and data

React needs `npm install @radix-ui/react-dropdown-menu` for `@arythmatic/ui/react` (DropdownMenu and RowActionsMenu sit on it), and `npm install react-day-picker@9 @radix-ui/react-popover` for the date pickers, which come from `@arythmatic/ui/react/dates`. Vue needs nothing new.

| Component | Use it for | Not for | Replaces |
|---|---|---|---|
| `DataTable` (React) `sort`, `pageSize` | Sorting: give a column `sort: (a, b) => …` and the table sorts; `sort: true` with `sort`/`onSortChange` and the server sorts. Pages: `pageSize`; add `total`, `page`, `onPageChange` when the server pages. Headers are buttons with `aria-sort`. | Lists of cards: `Pagination` under a `CardGrid` | Sorting and page buttons each React app writes around its table |
| `Pagination` (React) | Pages under any list: "1–20 of 128", previous and next, numbers with gaps, a page-size menu. "Page 3 of 7" on phones. | Infinite feeds; under 2 pages (it still shows "1–8 of 8") | Hand-built pagers in the React apps |
| `DropdownMenu` (React) | A button's menu: groups with headings, separators, ticks (`type: 'checkbox'`, stays open), submenus, shortcuts, red rows last. Keyboard and typeahead from Radix. | Choosing a value in a form: `SelectField`. A row's ⋮: `RowActionsMenu`, which is now this menu with its old props | Hand-built menus: `Popover` + `MenuItems`, the learner dashboard's `DropdownMenu` in `HomePage.tsx` |
| `DatePicker`, `DateRangePicker` (React) | A day, typed (in the reader's order, or 2026-12-24) or picked; `min`, `max`, `isDisabled`. Alt+↓ opens the calendar; arrows, Page Up and Page Down move. | Date and time together; a year or a month on its own | `<input type="date">` fields in the React apps |
| `Breadcrumb` (React) | Where a page sits, in `PageHeader`'s `breadcrumb`. The last item is the page (`aria-current`); on phones the middle folds into "…". | A single back link: use a link | The learner dashboard's breadcrumb markup in `app/docs/[category]/page.tsx` and `CourseDetails.tsx` |
| `Badge` (React) | A count or dot on an icon or button: `max` gives "99+"; `label` is what a screen reader hears. Tones `danger` (default), `brand`, `neutral`, `success`. | A row's state: `StatusPill`. Counts in tabs and the sidebar: they draw their own | Counts drawn with `ary-chip` or app CSS |
| `CommandPalette` (Vue and React) | Ctrl+K (Cmd+K on a Mac) to jump or act: `commands` with `group`, `keywords`, `description`, `shortcut`, `icon`, `disabled`; `recentKey` remembers the last five; `:filter="false"` with `loading` and `query` for server results. `hotkey` changes or (null) removes the shortcut. Mount it once in the frame. | Searching a list's own rows: `FilterBar` | Meetings' `CommandPalette.vue` and the LMS dashboard's `SearchCommand.vue` with its store |

In Vue, the date picker, menus, pagination, breadcrumb and badge are Ant's (`a-date-picker`, `a-dropdown`, `a-pagination`, `a-breadcrumb`, `a-badge`); `style.css` now gives them the React ones' look: round days, amber-filled current page and picked day, chevrons between crumbs.

## Design rules

- **Use the variables, never raw colours.** That is what makes all six looks work.
- **Amber `#ffaa00` is a fill.** Text on it is dark (`--on-primary`); amber-coloured text is `--primary-ink`.
- **Neutrals are warm,** never blue-grey.
- **Round shapes:** buttons, chips, tabs and filter inputs are pills; cards use `--radius`.
- **Type:** Stack Sans Text for UI, Stack Sans Headline (`--font-display`) for headings and big numbers, IBM Plex Mono (`ary-ref`) for IDs.
- **Text is at least 4.5:1** on its background. `--faint` is decoration only.
- **No dots or dashes between facts** ("Live · 6 weeks"). `meta` spaces them; in a sentence, use a comma.
- **Icon-only buttons have a name.** `IconButton` insists on it.
- **Clay and Glass sit on controls, not cards.** Buttons, icon buttons, avatars and the selected tab or nav item carry the effect (`--fx-raised`, `--fx-raised-accent`, `--fx-avatar`); cards stay flat. Add `ary-glass` to the one card that should be glass too (a highlighted meeting, say). The values are the Figma Meetings screens' own.
- **Glass bends only in Chromium.** `ThemeProvider` starts `glass.ts` when the style is Glass: every browser gets the frost and the lit rim, and Chrome, Edge and the desktop app also bend what is behind. Glass needs something behind it, so its looks set `--bg-art`; keep the page background `var(--bg)` with `background-image: var(--bg-art)`.
- **Photo avatars get Clay's shadow but not Glass's rim**: the rim is a background layer, and a photo covers it. Initials avatars get both.
- **Glass needs `data:` images.** The rim and the bend are drawn as `data:image/png` maps, so an app with a Content-Security-Policy must allow `img-src data:`; without it Glass falls back to the plain frost.

## Changing it

1. Edit `src/`. **Colours live in one place, `src/tokens/tokens.json`** (one block per look, plus the shared scales; `$comment` lines become the CSS comments). `npm run tokens` writes `src/css/tokens.css` and `src/tokens/generated.ts` (Ant's values, chart and avatar colours) from it, and `npm run build` does it first. Never edit those two files by hand: a test fails if they don't match the JSON, if a hex colour is typed into the TypeScript, or if text gets too faint.
2. Look at it with `npm run dev` in all three styles, light and dark, and at phone width.
3. `npm test && npm run build`, then commit `src/` and `dist/` together (apps install `dist/` straight from the tag). `npm run pages` checks every playground page in all six looks with axe and saves screenshots in `shots/`.
4. Add a line under **Unreleased** in `CHANGELOG.md`. Start it with `BREAKING:` if apps must change code.
5. Open a PR to `main`; nothing goes to `main` directly. CI runs the type check, tests, build, a check that `dist/` was rebuilt, and the page check, and attaches before-and-after screenshots of every look ("visual-diff").

**Releasing:** bump `version` in `package.json`, move the Unreleased notes under the new version in `CHANGELOG.md`, merge, then tag `vX.Y.Z` on `main`. The Release workflow publishes it to GitHub Packages as `@askmeidentitycorp/arythmatic-ui` and makes a GitHub release. Versions follow semver; before 1.0 a minor version may break, and says so in the changelog.

**Asking for something:** open an issue (component request or bug). A component a second app needs moves into the library rather than being copied.
