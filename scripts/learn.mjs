import {build} from 'esbuild'
import {execFileSync} from 'node:child_process'
import {readFile,writeFile} from 'node:fs/promises'
const result=await build({entryPoints:['learn/App.jsx'],bundle:true,minify:true,write:false,define:{'process.env.NODE_ENV':'"production"'}})
const css=execFileSync(process.execPath,['node_modules/tailwindcss/lib/cli.js','-i','learn/style.css','--content','learn/App.jsx','--minify'],{encoding:'utf8'})
await writeFile('public/learn.html','<!doctype html><html lang="mn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nexus · Монгол ахуй</title><style>'+css+'</style></head><body><div id="root"></div><script>'+result.outputFiles[0].text.replaceAll('</script','<\\/script')+'</script></body></html>')
