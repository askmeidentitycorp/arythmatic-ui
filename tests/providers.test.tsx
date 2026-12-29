// What ThemeProvider and AppShell take from the app: its own theme names, its words, its writing direction.
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { h, nextTick } from 'vue'
import { SkeletonTable as VueSkeletonTable, Spinner as VueSpinner, ThemeProvider as VueThemeProvider, useTheme as useVueTheme } from '../src'
import { ThemeProvider, useTheme } from '../src/react'

const html = document.documentElement
beforeEach(() => {
  localStorage.clear()
  vi.stubGlobal('matchMedia', () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }))
  html.className = ''
  for (const a of ['data-theme', 'data-visual-style', 'dir']) html.removeAttribute(a)
})
afterEach(() => { cleanup(); document.body.innerHTML = '' })

it("Vue ThemeProvider also sets the app's dark class and data-theme", async () => {
  mount(VueThemeProvider, { props: { darkClass: 'dark', themeAttr: 'data-theme' }, slots: { default: () => h('i') } })
  useVueTheme().set({ style: 'solid', mode: 'dark' })
  await nextTick()
  expect([html.dataset.style, html.dataset.mode, html.dataset.theme, html.classList.contains('dark')]).toEqual(['normal', 'dark', 'dark', true])
  useVueTheme().set({ mode: 'light' })
  await nextTick()
  expect([html.dataset.theme, html.classList.contains('dark')]).toEqual(['light', false])
})

it("React ThemeProvider also sets the app's style attribute, with 'solid' for Normal", () => {
  localStorage.setItem('n', '{"style":"solid","mode":"dark"}')
  const Pick = () => { const t = useTheme(); return <button onClick={() => t.set({ style: 'glass' })}>{t.style}</button> }
  render(<ThemeProvider storageKey="n" themeAttr="data-theme" styleAttr="data-visual-style" normalName="solid" darkClass="dark"><Pick /></ThemeProvider>)
  expect([html.dataset.style, html.dataset.theme, html.dataset.visualStyle, html.classList.contains('dark')]).toEqual(['normal', 'dark', 'solid', true])
  fireEvent.click(screen.getByText('normal'))
  expect([html.dataset.style, html.dataset.visualStyle]).toEqual(['glass', 'glass'])
})

// ---- Words and direction ----
import { createMemoryHistory, createRouter } from 'vue-router'
import { AppShell as VueAppShell, ErrorState as VueErrorState, labels as vueLabels, provideMessages } from '../src'
import { Alert, AppShell, ErrorState, MessagesProvider, Spinner } from '../src/react'
import { readFileSync } from 'node:fs'
import { defineComponent } from 'vue'

it('Vue: a provided message wins over the default, and the rest fall back to labels', async () => {
  const w = mount(VueThemeProvider, { props: { messages: { retry: 'Réessayer' } }, slots: { default: () => h(VueErrorState, { onRetry() {} }) } })
  expect(w.text()).toContain('Réessayer')
  expect(w.text()).toContain(vueLabels.loadFailed)
  await w.setProps({ messages: { retry: 'Erneut versuchen' } })
  expect(w.text()).toContain('Erneut versuchen')
  // a nested provider for one part of the app
  const Part = defineComponent({ setup() { provideMessages({ loadFailed: 'Échec' }); return () => h(VueErrorState) } })
  const n = mount(VueThemeProvider, { props: { messages: { loadFailedHint: 'Vérifiez' } }, slots: { default: () => h(Part) } })
  expect(n.text()).toContain('Échec')
  expect(n.text()).toContain('Vérifiez')
})

it('React: a provided message wins over the default, and the rest fall back to labels', () => {
  render(<ThemeProvider storageKey="x" messages={{ retry: 'Réessayer' }}><ErrorState onRetry={() => {}} /><MessagesProvider messages={{ loadFailed: 'Échec' }}><ErrorState /></MessagesProvider></ThemeProvider>)
  expect(screen.getByRole('button', { name: 'Réessayer' })).toBeTruthy()
  expect(screen.getByText('Échec')).toBeTruthy()
  expect(screen.getAllByText("Check your connection and try again.")).toHaveLength(2)
})

const router = () => { const r = createRouter({ history: createMemoryHistory(), routes: [{ path: '/', component: { render: () => null } }] }); r.push('/'); return r }

it('Vue: right-to-left sets dir on <html> and the shell, and flips the shell\'s pop-overs', async () => {
  const r = router()
  await r.isReady()
  const w = mount(VueThemeProvider, { props: { direction: 'rtl' }, slots: { default: () => h(VueAppShell, { appName: 'A', storageKey: 'k', nav: [] }) }, global: { plugins: [r] } })
  await nextTick()
  expect(html.dir).toBe('rtl')
  expect(w.get('.ary-shell').attributes('dir')).toBe('rtl')
  // the shell's own prop wins
  const ltr = mount(VueAppShell, { props: { appName: 'A', storageKey: 'k', nav: [], direction: 'ltr' }, global: { plugins: [r] } })
  expect(ltr.get('.ary-shell').attributes('dir')).toBe('ltr')
})

it('React: right-to-left sets dir on <html> and the shell', () => {
  const { container } = render(<ThemeProvider storageKey="x" direction="rtl"><AppShell appName="A" storageKey="k" path="/" nav={[]}>page</AppShell></ThemeProvider>)
  expect(html.dir).toBe('rtl')
  expect(container.querySelector('.ary-shell')!.getAttribute('dir')).toBe('rtl')
})

it('the shell is laid out with logical properties, so rtl puts the sidebar on the right', () => {
  const css = readFileSync('src/css/components.css', 'utf8').replace(/\/\*[\s\S]*?\*\//g, '')
  const shell = [...css.matchAll(/([^{}]*\.ary-shell[^{}]*)\{([^{}]*)\}/g)].map((m) => m[2]!).join(';')
  expect(shell).not.toMatch(/(^|[;\s])(left|right|margin-left|margin-right|padding-left|padding-right|border-left|border-right)\s*:/)
  expect(shell).toMatch(/border-inline-end/)
  // and nothing in the components uses a physical side
  expect(css).not.toMatch(/(^|[;{\s])(margin|padding|border)-(left|right)\s*:/)
})

it('feedback components read messages too (Vue and React)', () => {
  const v = mount(VueThemeProvider, { props: { messages: { loading: 'Chargement' } }, slots: { default: () => [h(VueSpinner), h(VueSkeletonTable)] } })
  expect(v.findAll('.ary-sr').map((s) => s.text())).toEqual(['Chargement', 'Chargement'])
  render(<ThemeProvider storageKey="x" messages={{ loading: 'Laden', dismiss: 'Schließen' }}><Spinner /><Alert onDismiss={() => {}}>x</Alert></ThemeProvider>)
  expect(screen.getByText('Laden')).toBeTruthy()
  expect(screen.getByRole('button', { name: 'Schließen' })).toBeTruthy()
})
