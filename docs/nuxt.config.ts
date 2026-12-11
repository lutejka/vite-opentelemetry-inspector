export default defineNuxtConfig({
  app: {
    // GitHub Pages serves the site from /<repo>/. The docs deploy workflow
    // sets `DOCS_BASE_URL`; local dev serves from the root.
    baseURL: process.env.DOCS_BASE_URL ?? '/',
  },
  site: {
    name: 'vite-opentelemetry-inspector',
    // Origin only — the base path lives in `app.baseURL` (nuxt-site-config
    // expects `url` to be the origin, not origin+path). Feeds sitemap + SEO.
    // The docs deploy workflow sets `DOCS_SITE_URL` for the Pages build.
    url: process.env.DOCS_SITE_URL ?? 'https://lutejka.github.io',
  },
})
