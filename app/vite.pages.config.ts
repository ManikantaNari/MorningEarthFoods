import { defineConfig } from 'vite'

export default defineConfig({
  base: '/MorningEarthFoods/',
  plugins: [
    {
      name: 'pages-root-links',
      enforce: 'pre',
      transform(code, id) {
        if (!/\/src\/(components|lib)\/.*\.[jt]sx?$/.test(id)) return
        // The storefront uses root-relative URLs on its server deployment.
        // Prefix these literals for the GitHub Pages project site.
        return code.replace(/(['"])\/(assets\/|products\/|benefits|certificates|#|(?=\1))/g,
          (_match, quote: string, path: string) => quote + '/MorningEarthFoods/' + path)
      },
    },
  ],
  esbuild: { jsx: 'automatic' },
  build: { outDir: 'dist-pages', rollupOptions: { input: 'pages.html' } },
})
