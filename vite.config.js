import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { runChat } from './api/_chatCore.js'

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', (c) => chunks.push(c))
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function apiChatDevPlugin(envForApi) {
  return {
    name: 'api-chat-dev',
    enforce: 'pre',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = (req.url || '').split('?')[0]
        if (url !== '/api/chat' || req.method !== 'POST') {
          next()
          return
        }
        try {
          const raw = await readRequestBody(req)
          const body = raw ? JSON.parse(raw) : {}
          const result = await runChat(body, envForApi)
          res.statusCode = result.ok ? 200 : result.status
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(
            JSON.stringify(
              result.ok ? { content: result.content } : { error: result.error },
            ),
          )
        } catch (e) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(JSON.stringify({ error: e?.message || 'Server error' }))
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const envForApi = { ...process.env, ...env }
  return {
    plugins: [react(), apiChatDevPlugin(envForApi)],
    server: {
      port: 5173,
      strictPort: true,
      // Cursor / 部分 macOS 环境下原生 fs watch 不可靠，轮询确保改 formulaCards.js 能热更新
      watch: { usePolling: true, interval: 300 },
    },
  }
})
