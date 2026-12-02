import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const base = '/extension-studio/'
const root = fileURLToPath(new URL('./docs/', import.meta.url))
const types = { '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8', '.png':'image/png',
  '.xml':'application/xml', '.js':'text/javascript; charset=utf-8', '.zip':'application/zip' }
createServer(async(req,res) => {
  const path = new URL(req.url, 'http://127.0.0.1').pathname
  const candidate = resolve(join(root,path.slice(base.length),path.endsWith('/') ? 'index.html' : ''))
  if (path.startsWith(base) && candidate.startsWith(root)) {
    try {
      const value = await readFile(candidate)
      res.writeHead(200,{'Content-Type':types[extname(candidate)] ?? 'application/octet-stream'})
      res.end(value)
      return
    } catch {}
  }
  res.writeHead(404,{'Content-Type':types['.html']})
  res.end(await readFile(join(root,'404.html')))
}).listen(4167,'127.0.0.1', () => process.stdout.write('Local http://127.0.0.1:4167/extension-studio/\n'))
