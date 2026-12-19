import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Проекты лежат готовыми сборками в public/projects/<имя>/.
// Хостинг сам отдаёт их index.html, а dev/preview-серверу Vite нужно подсказать:
// любой адрес внутри проекта, кроме файлов, открывает его index.html.
function serveProjects() {
  const rewrite = (req, _res, next) => {
    const match = req.url?.match(/^\/projects\/([^/?#]+)(\/[^?#]*)?/)
    if (match && !/\.[a-z0-9]+$/i.test(match[2] || '')) {
      req.url = `/projects/${match[1]}/index.html`
    }
    next()
  }
  return {
    name: 'serve-projects',
    configureServer: (server) => { server.middlewares.use(rewrite) },
    configurePreviewServer: (server) => { server.middlewares.use(rewrite) },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), serveProjects()],
  // Чтобы сайт открывался и на старых телефонах
  build: {
    target: ['chrome64', 'safari12', 'firefox67'],
    cssTarget: ['chrome64', 'safari12', 'firefox67'],
  },
})
