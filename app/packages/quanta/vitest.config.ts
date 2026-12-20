import { defineConfig } from 'vitest/config'
import { fileURLToPath } from 'node:url'

const iconsShim = fileURLToPath(new URL('../../src/lib/quanta-material-icons.ts', import.meta.url))

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'codegen',
          environment: 'node',
          include: ['scripts/**/*.test.ts'],
        },
      },
      {
        test: {
          name: 'runtime',
          environment: 'happy-dom',
          include: ['src/runtime/**/*.test.ts'],
        },
      },
      {
        // Component tests need an SVG element, without coupling the test runner
        // to the app's SVGR/Vite version. Production uses the real glyphs.
        plugins: [{
          name: 'test-svg-components',
          enforce: 'pre',
          resolveId(id) {
            if (id.startsWith('@material-symbols/') && id.endsWith('.svg?react')) return '\0test-svg-component'
          },
          load(id) {
            if (id === '\0test-svg-component') return `import { createElement } from 'react';
export default function TestSvg(props) { return createElement('svg', props) }`
          },
        }],
        resolve: {
          alias: [{ find: /^@higgsfield-ai\/icons(\/.*)?$/, replacement: iconsShim }],
        },
        test: {
          name: 'components',
          environment: 'happy-dom',
          include: ['src/components/**/*.test.tsx'],
          setupFiles: ['./src/test/setup-components.ts'],
          alias: {
            'use-sync-external-store/shim/with-selector':
              'use-sync-external-store/shim/with-selector.js',
            'use-sync-external-store/shim': 'use-sync-external-store/shim/index.js',
            'use-sync-external-store/with-selector': 'use-sync-external-store/with-selector.js',
          },
          server: {
            deps: {
              inline: [/use-sync-external-store/, /@base-ui\/react/],
            },
          },
        },
      },
    ],
  },
})
