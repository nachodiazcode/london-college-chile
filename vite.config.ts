import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { SEO_HIDDEN_PAGES, SEO_PAGES, robotsTxt, sitemapXml, stampSeoHtml } from './src/seo.ts'

function localEditorCreds() {
  try {
    const text = readFileSync(new URL('./wordpress/LOCAL-ADMIN.txt', import.meta.url), 'utf8')
    return {
      user: text.match(/Usuario:\s*(\S+)/)?.[1] || '',
      password: text.match(/Contraseña:\s*(\S+)/)?.[1] || '',
    }
  } catch {
    return { user: '', password: '' }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'lc-seo-pages',
      apply: 'build',
      closeBundle() {
        const dist = join(process.cwd(), 'dist')
        const shell = readFileSync(join(dist, 'index.html'), 'utf8')
        for (const page of [...SEO_PAGES, ...SEO_HIDDEN_PAGES]) {
          const html = stampSeoHtml(shell, page)
          const file = page.path === '/' ? join(dist, 'index.html') : join(dist, page.path.slice(1), 'index.html')
          mkdirSync(dirname(file), { recursive: true })
          writeFileSync(file, html)
        }
        writeFileSync(join(dist, 'sitemap.xml'), sitemapXml())
        writeFileSync(join(dist, 'robots.txt'), robotsTxt())
        const docsDir = join(dist, 'docs')
        mkdirSync(docsDir, { recursive: true })
        copyFileSync(join(process.cwd(), 'docs', 'colegio-london.md'), join(docsDir, 'colegio-london.md'))
      },
    },
    {
      name: 'lc-chat-dev',
      configureServer(server) {
        server.middlewares.use('/api/chat', (req, res) => {
          if (req.method !== 'POST') {
            res.statusCode = 405
            res.end()
            return
          }
          const chunks: Buffer[] = []
          req.on('data', chunk => chunks.push(Buffer.from(chunk)))
          req.on('end', async () => {
            try {
              // chat.mjs is plain JavaScript. A sibling .d.mts would be published as its own function.
              // @ts-expect-error no declaration file beside the Netlify function
              const loaded = (await import('./netlify/functions/chat.mjs')) as {
                answerChat: (body: unknown) => Promise<{ answer?: string }>
              }
              const body = JSON.parse(Buffer.concat(chunks).toString() || '{}')
              const result = await loaded.answerChat(body)
              res.setHeader('content-type', 'application/json')
              res.end(JSON.stringify(result))
            } catch {
              res.statusCode = 500
              res.setHeader('content-type', 'application/json')
              res.end(JSON.stringify({ answer: '' }))
            }
          })
        })
      },
    },
    {
      name: 'lc-editor-login-dev',
      configureServer(server) {
        server.middlewares.use('/api/editor-login', (req, res) => {
          if (req.method !== 'POST') {
            res.statusCode = 405
            res.setHeader('content-type', 'application/json')
            res.end(JSON.stringify({ ok: false, error: 'method' }))
            return
          }
          const chunks: Buffer[] = []
          req.on('data', chunk => chunks.push(Buffer.from(chunk)))
          req.on('end', async () => {
            try {
              // editor-login.mjs is plain JavaScript. A sibling .d.mts would be published as its own function.
              // @ts-expect-error no declaration file beside the Netlify function
              const loaded = (await import('./netlify/functions/editor-login.mjs')) as {
                verifyEditorLogin: (
                  user: unknown,
                  password: unknown,
                  expectedUser: string,
                  expectedPassword: string,
                ) => { ok: boolean; error?: string }
              }
              const body = JSON.parse(Buffer.concat(chunks).toString() || '{}') as {
                user?: unknown
                password?: unknown
              }
              const creds = localEditorCreds()
              const result = loaded.verifyEditorLogin(body.user, body.password, creds.user, creds.password)
              res.statusCode = result.ok ? 200 : result.error === 'not_configured' ? 503 : 401
              res.setHeader('content-type', 'application/json')
              res.setHeader('cache-control', 'no-store')
              res.end(JSON.stringify(result))
            } catch {
              res.statusCode = 500
              res.setHeader('content-type', 'application/json')
              res.end(JSON.stringify({ ok: false, error: 'invalid' }))
            }
          })
        })
      },
    },
  ],
})
