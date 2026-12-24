# Arythmatic UI

The shared look of every Arythmatic app: colours, fonts, light and dark, the three styles (Normal, Clay, Glass), and the components most screens are made of, for Vue and for React. It goes with [`@arythmatic/icons`](https://github.com/askmeidentitycorp/arythmatic-icons).

See everything: `npm install && npm run dev`, then `/` for Vue and `/react.html` for React.

| Import | What | Needs |
|---|---|---|
| `@arythmatic/ui` | The Vue components, plus everything in `theme` | Vue 3.5, Ant Design Vue 4, vue-router 4 or 5 |
| `@arythmatic/ui/chart`, `/editor` | Vue `Chart`, `RichTextEditor` | ECharts; Tiptap 3 |
| `@arythmatic/ui/style.css` | For Vue: fonts, tokens, page defaults, Ant Design fixes, component styles | |
| `@arythmatic/ui/react` | The React components, plus everything in `theme` | React 19, `@radix-ui/react-tooltip` |
| `@arythmatic/ui/react/chart`, `/react/editor` | React `Chart`, `RichTextEditor` | ECharts; Tiptap 3 |
| `@arythmatic/ui/react.css` | For React: fonts, tokens, component styles. No page defaults, so it sits beside Tailwind | |
| `@arythmatic/ui/theme` | Read, save and apply a person's look; `antTheme()` for Ant's ConfigProvider | Nothing: any app |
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
      var el = document.documentElement
      el.dataset.style = ['clay', 'glass'].indexOf(t.style) >= 0 ? t.style : 'normal'
      el.dataset.mode = dark ? 'dark' : 'light'
      el.style.colorScheme = dark ? 'dark' : 'light'
    } catch (e) {}
  })()
</script>
```

`useTheme()` gives `style`, `mode`, `dark` and `set({ mode: 'dark' })`, the same as the CRM's old Pinia store.

## Set up a React app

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

Names and looks match the Vue ones. React has no Ant Design here, so it also gets `Button`, `TextField`, `TextArea`, `SelectField`, `Modal`, `Popover` and a plain `DataTable`, plus `Tooltip` and `Alert`.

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
| Helpers | `money`, `relativeTime`, `exactDateTime`, `initials`, `humanize`, `tagTone`, `actionsColumn` |
| CSS classes | `ary-page`, `ary-surface`, `ary-chip`, `ary-date-chip` (`late`, `ok`), `ary-delta` (`up`, `down`, `flat`), `ary-ref`, `ary-muted`, `ary-small`, `ary-ellipsis`, `ary-sr` |

In Vue, for everything else (buttons, forms, modals, dates) use Ant Design Vue directly: `ThemeProvider` and `style.css` already give it the look. Don't wrap an Ant component only to restyle it.

**Other languages:** the few words the components say themselves are in `labels`. Set them with `Object.assign(labels, { retry: t('common.retry') })`, again when the language changes.

**Charts:** `npm install echarts`. Two measures on different scales are two charts, never two axes; parts of a whole are a `DistBar`, not a pie. At most five series, always in the same order.

**Feedback** (see each file's opening comment; the Feedback page in `npm run dev` shows every state):

- **Toast**: `toast.success('Invoice sent', { action: { label: 'Undo', onClick } })`, also `.info`, `.warning`, `.error`, `.loading`, `.promise(p, { loading, success, error })`, `.dismiss(id?)`. A string second argument is the description, as the LMS store has it. Put one `<ToastHost />` at the app's root; the same store serves Vue and React. For something that just happened and passes. Not for a field's error (say it at the field), a choice the person must make (a modal) or a state of the account (a Banner). Replaces the LMS `toast.store`, Ant's `message` and `notification`, and the React apps' toast libraries.
- **Spinner**: a short wait in a small place. Vue: `<a-spin>` already looks like it (style.css); `Spinner` is for inline spots and has the same markup as React's. Waiting for a table, cards or a list? Use its skeleton: it shows the shape that is coming.
- **Skeletons**: `SkeletonTable` (DataTable shows it on its own for the first load), `SkeletonCards` (CardGrid and EntityCard), `SkeletonList`, `SkeletonText`. Only for the first load; a reload keeps what is there. Replaces the apps' own grey boxes and `a-skeleton` blocks shaped by hand (Ant's `a-skeleton` is restyled too).
- **Tooltip**: a few words on hover, keyboard focus or long press. `IconButton` shows its name as one; `noTooltip` turns that off. Vue uses `<a-tooltip>` (restyled); React gets `Tooltip` on Radix. Never the only place something is said.
- **Alert and Banner**: `info`, `success`, `warning`, `error`. An alert is about one part of a page and stays until fixed: Vue uses `<a-alert show-icon>` (restyled), React `Alert`. A `Banner` is about the whole app or account, full width at the top, one at a time; it replaces the LMS `TrialBanner` and `BillingStatusBanner` shells. Errors are read out at once.
- **StatusPill** has `info` and Meetings' `live` (a pulsing red dot, still for reduced motion), `scheduled`, `soon`. Meetings' map: in_progress and live to `live`, waiting to `soon`, ended to `neutral`, cancelled to `danger`.

**Editor:** `npm install @tiptap/vue-3 @tiptap/pm @tiptap/core @tiptap/starter-kit @tiptap/extension-image @tiptap/extensions` (`@tiptap/react` for React). It gives HTML; clean it on the server before showing it to others. Formatting it has no button for (colours, alignment, tables) is dropped when old text is opened, so check your saved content before switching to it.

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

## Changing it

1. Edit `src/`. A colour lives in `src/css/tokens.css` and, for Ant, in `antTokens()`; a test fails if the two disagree or text gets too faint.
2. Look at it with `npm run dev` in all three styles, light and dark, and at phone width.
3. `npm test && npm run build`, then commit `src/` and `dist/` together (apps install `dist/` straight from the tag) and tag a new version.
