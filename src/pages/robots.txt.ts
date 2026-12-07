import type { APIRoute } from 'astro'
import { indexable } from '../data/seo'

export const GET: APIRoute = ({ site }) => {
  const rules = indexable
    ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`
    : 'User-agent: *\nDisallow: /\n'
  return new Response(rules, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
