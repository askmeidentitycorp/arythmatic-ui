// What ThemeProvider and AppShell take from the app: its own theme names, its words, its writing direction.
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { mount } from '@vue/test-utils'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { h, nextTick } from 'vue'
import { ThemeProvider as VueThemeProvider, useTheme as useVueTheme } from '../src'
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
