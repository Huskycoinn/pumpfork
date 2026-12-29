import { readFileSync } from 'node:fs'

// En local : sert les instantanés de public/mock/ sous /api/*.
// En production sur Vercel, ce sont les "rewrites" de vercel.json qui le font.
const read = (f) => readFileSync(new URL(`./public/mock/${f}`, import.meta.url))

const mock = () => ({
  name: 'mock-api',
  configureServer(s) {
    s.middlewares.use((req, res, next) => {
      const m = /^\/api\/(config|flywheel|coin-image|coin|forks)(\?|$)/.exec(req.url || '')
      if (!m) return next()
      const image = m[1] === 'coin-image'
      res.setHeader('content-type', image ? 'image/jpeg' : 'application/json; charset=utf-8')
      res.end(read(image ? 'coin-image.jpg' : `${m[1]}.json`))
    })
  },
})

export default { plugins: [mock()], server: { allowedHosts: true } }
