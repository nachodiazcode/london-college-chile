import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { randomBytes } from 'node:crypto'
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
        const creds = localEditorCreds()
        process.env.EDITOR_USER ||= creds.user
        process.env.EDITOR_PASSWORD ||= creds.password
        server.middlewares.use('/api/editor-login', (req, res) => {
          const chunks: Buffer[] = []
          req.on('data', chunk => chunks.push(Buffer.from(chunk)))
          req.on('end', async () => {
            try {
              // @ts-expect-error plain JavaScript server function
              const loaded = await import('./netlify/functions/editor-login.mjs')
              const method = req.method || 'GET'
              const request = new Request(`http://${req.headers.host}/api/editor-login`, {
                method,
                headers: new Headers(Object.entries(req.headers).flatMap(([k, v]) => v ? [[k, Array.isArray(v) ? v.join(', ') : v]] : [])),
                ...(['GET', 'HEAD'].includes(method) ? {} : { body: Buffer.concat(chunks).toString() }),
              })
              const response: Response = await loaded.default(request)
              res.statusCode = response.status
              response.headers.forEach((v, k) => res.setHeader(k, v))
              res.end(await response.text())
            } catch {
              res.statusCode = 500
              res.end(JSON.stringify({ ok: false, error: 'invalid' }))
            }
          })
        })
        const devStoreDir = join(process.cwd(), '.netlify', 'local-dev')
        const devContentFile = join(devStoreDir, 'content.json')
        const devMediaDir = join(devStoreDir, 'media')
        const localContentStore = () => ({
          getWithMetadata: async () => {
            if (!existsSync(devContentFile)) return null
            return JSON.parse(readFileSync(devContentFile, 'utf8')) as { data: unknown; etag: string }
          },
          setJSON: async (_key: string, data: unknown, options: { onlyIfNew?: boolean; onlyIfMatch?: string }) => {
            const current = existsSync(devContentFile)
              ? (JSON.parse(readFileSync(devContentFile, 'utf8')) as { data: unknown; etag: string })
              : null
            if ((options.onlyIfNew && current) || (options.onlyIfMatch && options.onlyIfMatch !== current?.etag)) {
              return { modified: false }
            }
            const etag = randomBytes(12).toString('hex')
            mkdirSync(devStoreDir, { recursive: true })
            writeFileSync(devContentFile, JSON.stringify({ data, etag }))
            return { modified: true, etag }
          },
        })
        const localMediaStore = () => ({
          getWithMetadata: async (key: string) => {
            const target = join(devMediaDir, key)
            if (!existsSync(target)) return null
            const buf = readFileSync(target)
            return {
              data: buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength),
              etag: `"${key}"`,
              metadata: {},
            }
          },
          set: async (key: string, data: ArrayBuffer) => {
            mkdirSync(devMediaDir, { recursive: true })
            writeFileSync(join(devMediaDir, key), Buffer.from(data))
            return { modified: true, etag: `"${key}"` }
          },
        })
        server.middlewares.use('/api/site-content', (req, res) => {
          const chunks: Buffer[] = []
          req.on('data', chunk => chunks.push(Buffer.from(chunk)))
          req.on('end', async () => {
            try {
              // @ts-expect-error plain JavaScript server function
              const loaded = await import('./netlify/functions/site-content.mjs')
              const method = req.method || 'GET'
              const request = new Request(`http://${req.headers.host}/api/site-content`, {
                method,
                headers: new Headers(Object.entries(req.headers).flatMap(([k, v]) => v ? [[k, Array.isArray(v) ? v.join(', ') : v]] : [])),
                ...(['GET', 'HEAD'].includes(method) ? {} : { body: Buffer.concat(chunks).toString() }),
              })
              const response: Response = await loaded.handleContent(request, localContentStore)
              res.statusCode = response.status
              response.headers.forEach((v, k) => res.setHeader(k, v))
              res.end(await response.text())
            } catch {
              res.statusCode = 503
              res.setHeader('content-type', 'application/json')
              res.end(JSON.stringify({ error: 'unavailable' }))
            }
          })
        })
        server.middlewares.use('/api/media', (req, res) => {
          const chunks: Buffer[] = []
          req.on('data', chunk => chunks.push(Buffer.from(chunk)))
          req.on('end', async () => {
            try {
              // @ts-expect-error plain JavaScript server function
              const loaded = await import('./netlify/functions/media.mjs')
              const method = req.method || 'GET'
              const bodyBuf = Buffer.concat(chunks)
              const request = new Request(`http://${req.headers.host}/api/media${req.url || ''}`, {
                method,
                headers: new Headers(Object.entries(req.headers).flatMap(([k, v]) => v ? [[k, Array.isArray(v) ? v.join(', ') : v]] : [])),
                ...(['GET', 'HEAD'].includes(method) ? {} : { body: bodyBuf }),
              })
              const response: Response = await loaded.handleMedia(request, localMediaStore)
              res.statusCode = response.status
              response.headers.forEach((v, k) => res.setHeader(k, v))
              res.end(Buffer.from(await response.arrayBuffer()))
            } catch {
              res.statusCode = 503
              res.setHeader('content-type', 'application/json')
              res.end(JSON.stringify({ error: 'unavailable' }))
            }
          })
        })
      },
    },
  ],
})
