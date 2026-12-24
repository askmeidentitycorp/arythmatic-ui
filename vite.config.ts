import { cpSync, readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { transformWithEsbuild } from 'vite'
import { defineConfig } from 'vitest/config'

const at = (p: string) => fileURLToPath(new URL(p, import.meta.url))
const css = (name: string) => readFileSync(at(`./src/css/${name}.css`), 'utf8')
const minify = async (code: string) => (await transformWithEsbuild(code, 'x.css', { loader: 'css', minify: true })).code

export default defineConfig({
  plugins: [
    vue(),
    {
      name: 'stylesheets', apply: 'build',
      // style.css for Vue, react.css without the page and Ant rules, and the fonts both start with. The font files stay files: Vite would inline them.
      async closeBundle() {
        const fonts = '@import "./fonts.css";\n'
        writeFileSync(at('./dist/style.css'), fonts + await minify(css('tokens') + css('ant') + css('components')))
        writeFileSync(at('./dist/react.css'), fonts + await minify(css('tokens') + css('components')))
        for (const f of ['tokens.css', 'fonts.css', 'fonts']) cpSync(at(`./src/css/${f}`), at(`./dist/${f}`), { recursive: true })
      },
    },
  ],
  build: {
    outDir: at('./dist'),
    emptyOutDir: true,
    minify: false,
    lib: {
      entry: { index: at('./src/index.ts'), chart: at('./src/chart.ts'), editor: at('./src/editor.ts'), theme: at('./src/theme.ts'),
        'react/index': at('./src/react/index.tsx'), 'react/chart': at('./src/react/chart.tsx'), 'react/editor': at('./src/react/editor.tsx'),
        'react/dates': at('./src/react/dates.tsx') },
      formats: ['es'],
    },
    rollupOptions: {
      external: [/^vue$/, /^vue-router$/, /^ant-design-vue/, /^react(-dom)?($|\/)/, /^echarts/, /^@tiptap\//, /^@radix-ui\//, /^react-day-picker/, /^date-fns/],
      output: {
        chunkFileNames: 'chunks/[name].js',
        // Next.js: these run in the browser. theme.js and the shared chunks stay usable on the server.
        banner: (c) => (c.name.startsWith('react/') || c.moduleIds.some((id) => id.includes('/src/react/')) ? "'use client';" : ''),
      },
    },
  },
  test: { environment: 'jsdom', root: at('.') },
})
