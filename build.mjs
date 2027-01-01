import { mkdirSync } from 'node:fs'
mkdirSync('dist/server', {recursive:true})
await import('./platform.mjs')
