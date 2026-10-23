import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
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
  ],
})
