import process from 'node:process'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

// Cloudflare preview builds (any branch other than the production branch) stay out of search results
// unless PUBLIC_INDEXABLE is set explicitly in the build environment.
const branch = process.env.WORKERS_CI_BRANCH ?? process.env.CF_PAGES_BRANCH
const productionBranch = process.env.PRODUCTION_BRANCH ?? 'main'
if (branch && branch !== productionBranch && process.env.PUBLIC_INDEXABLE === undefined)
  process.env.PUBLIC_INDEXABLE = 'false'

export default defineConfig({
  site: 'https://landerhuys.be',
  output: 'static',
  // Serve pages at /contact rather than /contact/, matching canonical URLs, the sitemap and internal links.
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
})
