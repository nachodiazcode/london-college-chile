import { pageUrl, SITE_ORIGIN, seoForPath, seoForRoute, structuredData } from './seo'

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

export function applyDocumentSeo(route: string) {
  const page = seoForPath(window.location.pathname) ?? seoForRoute(route)
  document.title = page.title
  document.documentElement.lang = 'es'
  upsertMeta('name', 'description', page.description)
  upsertMeta('name', 'robots', page.index ? 'index,follow' : 'noindex,nofollow')
  upsertMeta('property', 'og:title', page.title)
  upsertMeta('property', 'og:description', page.description)
  upsertMeta('property', 'og:url', pageUrl(page.path))
  upsertMeta('property', 'og:type', 'website')
  upsertMeta('property', 'og:locale', 'es_CL')
  upsertMeta('property', 'og:image', `${SITE_ORIGIN}/logo-shield-prestige.png`)
  upsertLink('canonical', pageUrl(page.path))
  const json = JSON.stringify(structuredData(page)).replace(/</g, '\\u003c')
  let script = document.getElementById('lc-seo-json')
  if (!script) {
    script = document.createElement('script')
    script.id = 'lc-seo-json'
    script.setAttribute('type', 'application/ld+json')
    document.head.appendChild(script)
  }
  script.textContent = json
}
