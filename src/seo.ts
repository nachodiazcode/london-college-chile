export const SITE_ORIGIN = 'https://colegiolondon.cl'

export type SeoPage = {
  route: string
  path: string
  title: string
  description: string
  crumb: string
  index: boolean
}

export const SEO_PAGES: SeoPage[] = [
  {
    route: 'home',
    path: '/',
    crumb: 'Inicio',
    index: true,
    title: 'Colegio London — Centro Educacional en La Florida',
    description:
      'Colegio London es un centro educacional 100% gratuito y reconocido por el MINEDUC en La Florida. Pre Básica (NT1 y NT2), Enseñanza Básica, Media Técnico-Profesional y jornada vespertina.',
  },
  {
    route: 'corporacion',
    path: '/corporacion',
    crumb: 'Corporación',
    index: true,
    title: 'Corporación y Dirección — Colegio London',
    description:
      'Corporación educacional y dirección del Colegio London en La Florida. Más de 30 años de formación humanista y laica en San José de la Estrella #603.',
  },
  {
    route: 'admision',
    path: '/admision',
    crumb: 'Admisión',
    index: true,
    title: 'Admisión 2027 — Colegio London en La Florida',
    description:
      'Admisión 2027 abierta. Pre Básica (NT1 y NT2), Enseñanza Básica, modalidades de Gastronomía, Recursos Humanos y Contabilidad, y jornada vespertina. Educación 100% gratuita.',
  },
  {
    route: 'sellos',
    path: '/sellos',
    crumb: 'Sellos',
    index: true,
    title: 'Sellos educativos (PEI) — Colegio London',
    description:
      'Sellos del Proyecto Educativo Institucional del Colegio London: comunidad acogedora, excelencia académica y acompañamiento de cada trayectoria escolar.',
  },
  {
    route: 'pie',
    path: '/pie',
    crumb: 'PIE',
    index: true,
    title: 'Programa de Integración Escolar (PIE) — Colegio London',
    description:
      'El Programa de Integración Escolar del Colegio London acompaña a los estudiantes desde Pre Básica hasta IV Medio, con educación inclusiva.',
  },
  {
    route: 'comunidad',
    path: '/comunidad',
    crumb: 'Comunidad',
    index: true,
    title: 'Comunidad y portales — Colegio London',
    description:
      'Portales y accesos de la comunidad del Colegio London en La Florida: apoderados, estudiantes, UTP y convivencia escolar.',
  },
  {
    route: 'galeria',
    path: '/galeria',
    crumb: 'Galería',
    index: true,
    title: 'Galería de imágenes — Colegio London',
    description:
      'Fotografías de la vida escolar, las modalidades técnico-profesionales, la infraestructura y el deporte del Colegio London en La Florida.',
  },
  {
    route: 'contacto',
    path: '/contacto',
    crumb: 'Contacto',
    index: true,
    title: 'Contacto y ubicación — Colegio London',
    description:
      'San José de la Estrella #603, La Florida. Teléfono +56 2 2282 3235 y contacto@londoncollege.cl. Lunes a jueves 08:00 a 17:30 y viernes 08:00 a 14:00.',
  },
]

const PRIVATE_PAGES: Record<string, SeoPage> = {
  tutorial: {
    route: 'tutorial',
    path: '/tutorial',
    crumb: 'Tutorial',
    index: false,
    title: 'Tutorial del tema — Colegio London',
    description: 'Manual interno para editar el tema del Colegio London.',
  },
  guidelines: {
    route: 'guidelines',
    path: '/guidelines',
    crumb: 'Guía',
    index: false,
    title: 'Guía de identidad — Colegio London',
    description: 'Guía interna de identidad del Colegio London.',
  },
  wireframe: {
    route: 'wireframe',
    path: '/wireframe',
    crumb: 'Wireframe',
    index: false,
    title: 'Wireframe — Colegio London',
    description: 'Vista interna de estructura del sitio Colegio London.',
  },
  personalizar: {
    route: 'personalizar',
    path: '/personalizar',
    crumb: 'Personalizar',
    index: false,
    title: 'Acceso editor — Colegio London',
    description: 'Acceso interno para editar el sitio del Colegio London.',
  },
  documentacion: {
    route: 'documentacion',
    path: '/documentacion',
    crumb: 'Documentación',
    index: false,
    title: 'Documentación del sitio — Colegio London',
    description: 'Documentación, diseño y desarrollo del sitio del Colegio London en La Florida.',
  },
}

export const SEO_HIDDEN_PAGES: SeoPage[] = Object.values(PRIVATE_PAGES)

export function pageUrl(path: string) {
  if (path === '/') return `${SITE_ORIGIN}/`
  return `${SITE_ORIGIN}${path}`
}

export function seoForPath(path: string): SeoPage | undefined {
  const lower = path.toLowerCase()
  const clean = lower.length > 1 && lower.endsWith('/') ? lower.slice(0, -1) : lower || '/'
  return [...SEO_PAGES, ...SEO_HIDDEN_PAGES].find(page => page.path === clean)
}

export function seoForRoute(route: string): SeoPage {
  return SEO_PAGES.find(page => page.route === route) ?? PRIVATE_PAGES[route] ?? SEO_PAGES[0]
}

function organization() {
  return {
    '@type': 'EducationalOrganization',
    '@id': `${SITE_ORIGIN}/#colegio`,
    name: 'Colegio London',
    alternateName: 'Centro Educacional Colegio London',
    url: `${SITE_ORIGIN}/`,
    telephone: '+56222823235',
    email: 'contacto@londoncollege.cl',
    image: `${SITE_ORIGIN}/logo-shield-prestige.png`,
    sameAs: [
      'https://www.instagram.com/londoncollege_oficial/',
      'https://www.tiktok.com/@londoncollege_oficial',
      'https://www.youtube.com/@londoncollege_oficial',
    ],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'San José de la Estrella 603',
      addressLocality: 'La Florida',
      addressRegion: 'Región Metropolitana',
      addressCountry: 'CL',
    },
  }
}

export function structuredData(page: SeoPage) {
  const graph: object[] = [
    organization(),
    {
      '@type': 'WebPage',
      '@id': `${pageUrl(page.path)}#webpage`,
      url: pageUrl(page.path),
      name: page.title,
      description: page.description,
      inLanguage: 'es-CL',
      isPartOf: { '@id': `${SITE_ORIGIN}/#colegio` },
    },
  ]
  if (page.path !== '/') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: page.crumb, item: pageUrl(page.path) },
      ],
    })
  }
  return { '@context': 'https://schema.org', '@graph': graph }
}

function esc(value: string) {
  return value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

function escText(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function replaceTag(html: string, pattern: RegExp, tag: string) {
  if (pattern.test(html)) return html.replace(pattern, tag)
  return html.replace('</head>', `    ${tag}\n  </head>`)
}

export function stampSeoHtml(html: string, page: SeoPage) {
  const url = pageUrl(page.path)
  const json = JSON.stringify(structuredData(page)).replace(/</g, '\\u003c')
  const robots = page.index ? 'index,follow' : 'noindex,nofollow'
  let next = html
  next = replaceTag(next, /<title>[\s\S]*?<\/title>/, `<title>${esc(page.title)}</title>`)
  next = replaceTag(
    next,
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${esc(page.description)}" />`,
  )
  next = replaceTag(
    next,
    /<meta name="robots" content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="${robots}" />`,
  )
  next = replaceTag(next, /<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${esc(url)}" />`)
  next = replaceTag(next, /<meta property="og:title" content="[^"]*"\s*\/?>/, `<meta property="og:title" content="${esc(page.title)}" />`)
  next = replaceTag(
    next,
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${esc(page.description)}" />`,
  )
  next = replaceTag(next, /<meta property="og:url" content="[^"]*"\s*\/?>/, `<meta property="og:url" content="${esc(url)}" />`)
  next = replaceTag(
    next,
    /<script type="application\/ld\+json" id="lc-seo-json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json" id="lc-seo-json">${json}</script>`,
  )
  const fallback = `<noscript data-lc-seo-fallback><main><h1>${escText(page.title)}</h1><p>${escText(page.description)}</p></main></noscript>`
  if (next.includes('data-lc-seo-fallback')) {
    next = next.replace(/<noscript data-lc-seo-fallback>[\s\S]*?<\/noscript>/, fallback)
  } else {
    next = next.replace('</body>', `    ${fallback}\n  </body>`)
  }
  return next
}

export function sitemapXml() {
  const urls = SEO_PAGES.filter(page => page.index)
    .map(page => `  <url><loc>${pageUrl(page.path)}</loc></url>`)
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
}

export function robotsTxt() {
  return `User-agent: *\nAllow: /\nDisallow: /tutorial\nDisallow: /guidelines\nDisallow: /wireframe\nDisallow: /personalizar\nDisallow: /documentacion\nDisallow: /wp-admin\nDisallow: /wp-login\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`
}
