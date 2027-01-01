import {createServer} from 'node:http'
import {DatabaseSync} from 'node:sqlite'
import app from './dist/server/index.js'

const db = new DatabaseSync(':memory:')
const env = {DB: {prepare(sql) {
  const statement = db.prepare(sql)
  return {run: () => statement.run(), bind: (...args) => ({run: () => statement.run(...args)})}
}}}
const origin = 'http://127.0.0.1:8787'
createServer(async (req, res) => {
  try {
    if (req.headers.host !== '127.0.0.1:8787') {res.writeHead(400).end(); return}
    const body = []
    let size = 0
    for await (const chunk of req) {
      if ((size += chunk.length) > 4096) {res.writeHead(413).end(); return}
      body.push(chunk)
    }
    const request = new Request(origin + req.url, {
      method:req.method, headers:req.headers, body:size ? Buffer.concat(body) : undefined
    })
    const response = await app.fetch(request,env)
    const headers = Object.fromEntries(response.headers)
    let content = Buffer.from(await response.arrayBuffer())
    if (headers['content-type']?.includes('text/html')) {
      content = Buffer.from(content.toString().replace(/<(nav|header)>/i, m=>'<div style="color:#fff;background:#633;padding:8px">Local preview · In-memory data only · 本地预览，答卷仅存于内存</div>'+m))
    }
    res.writeHead(response.status,headers).end(content)
  } catch {res.writeHead(500).end('Local preview error')}
}).listen(8787,'127.0.0.1',()=>console.log(origin+'/lab/en'))

