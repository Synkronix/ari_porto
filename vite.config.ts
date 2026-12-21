import react from '@vitejs/plugin-react'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { defineConfig, type Plugin } from 'vite'

function handleAdminRoute(
  req: IncomingMessage,
  res: ServerResponse,
  next: (err?: unknown) => void,
) {
  const url = req.url
  if (!url) {
    next()
    return
  }

  const queryIndex = url.indexOf('?')
  const pathname = queryIndex === -1 ? url : url.slice(0, queryIndex)
  const search = queryIndex === -1 ? '' : url.slice(queryIndex)

  if (pathname === '/admin') {
    res.statusCode = 302
    res.setHeader('Location', `/admin/${search}`)
    res.end()
    return
  }

  if (pathname === '/admin/') {
    req.url = `/admin/index.html${search}`
    next()
    return
  }

  next()
}

function adminRoute(): Plugin {
  return {
    name: 'admin-route',
    configureServer(server) {
      server.middlewares.use(handleAdminRoute)
    },
    configurePreviewServer(server) {
      server.middlewares.use(handleAdminRoute)
    },
  }
}

export default defineConfig({
  plugins: [react(), adminRoute()],
})
