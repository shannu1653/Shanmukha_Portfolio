import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import puppeteer from 'puppeteer'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const DIST_DIR = path.join(ROOT_DIR, 'dist')
const SITE_URL = 'https://shanmukha-portfolio-three.vercel.app'

const ROUTES = [
  { route: '/', outFile: 'index.html', isNotFound: false },
  { route: '/about', outFile: 'about/index.html', isNotFound: false },
  { route: '/projects', outFile: 'projects/index.html', isNotFound: false },
  { route: '/skills', outFile: 'skills/index.html', isNotFound: false },
  { route: '/resume', outFile: 'resume/index.html', isNotFound: false },
  { route: '/certificates', outFile: 'certificates/index.html', isNotFound: false },
  { route: '/gallery', outFile: 'gallery/index.html', isNotFound: false },
  { route: '/blog', outFile: 'blog/index.html', isNotFound: false },
  { route: '/contact', outFile: 'contact/index.html', isNotFound: false },
  { route: '/404', outFile: '404.html', isNotFound: true },
]

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.pdf': 'application/pdf',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
}

function startStaticServer(templateHtml) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqUrl = new URL(req.url, 'http://127.0.0.1')
      const pathname = decodeURIComponent(reqUrl.pathname)
      const safePath = path.normalize(pathname).replace(/^(\.\.[/\\])+/, '')
      const candidate = path.join(DIST_DIR, safePath)

      if (pathname !== '/' && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        const ext = path.extname(candidate).toLowerCase()
        res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' })
        fs.createReadStream(candidate).pipe(res)
        return
      }

      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
      res.end(templateHtml)
    })

    server.listen(0, '127.0.0.1', () => {
      resolve({ server, port: server.address().port })
    })
  })
}

async function launchBrowser() {
  if (process.platform === 'linux') {
    const chromium = (await import('@sparticuz/chromium')).default
    const executablePath = await chromium.executablePath()
    return puppeteer.launch({
      args: await puppeteer.defaultArgs({ args: chromium.args, headless: 'shell' }),
      defaultViewport: { width: 1280, height: 900 },
      executablePath,
      headless: 'shell',
    })
  }

  const executablePath = process.env.CHROME_PATH || (await puppeteer.executablePath())
  return puppeteer.launch({
    executablePath,
    headless: true,
    defaultViewport: { width: 1280, height: 900 },
    args: ['--no-sandbox', '--disable-dev-shm-usage'],
  })
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

async function prerender() {
  const indexPath = path.join(DIST_DIR, 'index.html')
  if (!fs.existsSync(indexPath)) {
    throw new Error('dist/index.html not found. Run vite build before prerendering.')
  }

  // Keep the clean Vite SPA HTML shell in memory before writing prerendered files
  const templateHtml = fs.readFileSync(indexPath, 'utf8')
  const { server, port } = await startStaticServer(templateHtml)
  const baseUrl = `http://127.0.0.1:${port}`

  let browser
  try {
    browser = await launchBrowser()
    const page = await browser.newPage()
    await page.setViewport({ width: 1280, height: 900, deviceScaleFactor: 1 })
    await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])

    for (const { route, outFile, isNotFound } of ROUTES) {
      const expectedCanonical = route === '/' ? `${SITE_URL}/` : `${SITE_URL}${route}`
      await page.goto(`${baseUrl}${route}`, { waitUntil: 'domcontentloaded' })

      await page.waitForFunction(
        ({ canonical, notFound }) => {
          const root = document.getElementById('root')
          const h1 = document.querySelector('h1')
          const robots = document.querySelector('meta[name="robots"]')?.getAttribute('content')
          const canonicalHref = document.querySelector('link[rel="canonical"]')?.getAttribute('href')
          const ogUrl = document.querySelector('meta[property="og:url"]')?.getAttribute('content')
          const splash = document.querySelector('.ea-splash')
          const h1Visible = h1 ? Number.parseFloat(getComputedStyle(h1).opacity) >= 0.99 : false

          if (!root || root.children.length === 0 || !h1 || !h1.textContent.trim() || !h1Visible || splash) {
            return false
          }

          if (notFound) {
            return robots === 'noindex, nofollow' && !canonicalHref && !ogUrl
          }

          return robots === 'index, follow' && canonicalHref === canonical && ogUrl === canonical
        },
        { timeout: 10000 },
        { canonical: expectedCanonical, notFound: isNotFound }
      )

      await sleep(300)

      const html = await page.evaluate(() => `<!doctype html>\n${document.documentElement.outerHTML}`)
      if (!html || !html.includes('<div id="root">')) {
        throw new Error(`Invalid serialized HTML for route ${route}`)
      }

      const outPath = path.join(DIST_DIR, outFile)
      fs.mkdirSync(path.dirname(outPath), { recursive: true })
      fs.writeFileSync(outPath, html, 'utf8')
      console.log(`Prerendered ${route} -> ${path.relative(ROOT_DIR, outPath)}`)
    }
  } finally {
    if (browser) await browser.close()
    server.close()
  }
}

prerender().catch((err) => {
  console.error(err)
  process.exit(1)
})
