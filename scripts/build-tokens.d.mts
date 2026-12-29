// Types for tests/tokens.test.ts, which reads tokens.json through the build script.
type Line = string | Record<string, string>
export interface TokensJson {
  $comment: string[]
  shared: Line[]
  looks: Record<string, { $comment: string; tokens: Line[] }>
  scales: Line[]
  ant: { look: Record<string, string>; shared: Record<string, string> }
  chart: { series: Record<'light' | 'dark', string[]>; ink: Record<string, string>; grid: Record<'light' | 'dark', string> }
  people: { colors: string[] }
  accent: { text: Record<'dark' | 'light', string>; grounds: string[] }
}
export const JSON_PATH: string
export const CSS_PATH: string
export const TS_PATH: string
export const STYLES: ('normal' | 'clay' | 'glass')[]
export const MODES: ('light' | 'dark')[]
export const SELECTORS: Record<string, string>
export function readJson(): TokensJson
export function over(top: string, bottom: string): string
export function lookVars(json: TokensJson, style: string, mode: string): Record<string, string>
export function resolvedVars(json: TokensJson, style: string, mode: string): Record<string, string>
export function generatedData(json: TokensJson): Record<string, unknown>
export function renderCss(json: TokensJson): string
export function renderTs(json: TokensJson): string
export function outputs(json?: TokensJson): Record<string, string>
