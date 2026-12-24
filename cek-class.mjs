import fs from 'node:fs'
const [, , htmlPath, ...vueFiles] = process.argv
if (!htmlPath || !vueFiles.length) { console.log('Pakai: node cek-class.mjs <code.html> <file1.vue> <file2.vue> ...'); process.exit(1) }
const html = fs.readFileSync(htmlPath, 'utf8')
const body = html.slice(html.search(/<body/i))
const vue = vueFiles.map(f => fs.readFileSync(f, 'utf8')).join('\n')
const design = new Set()
for (const m of body.matchAll(/class="([^"]*)"/g)) m[1].split(/\s+/).filter(Boolean).forEach(t => design.add(t))
const have = new Set(vue.split(/[\s"'\x60<>=]+/).filter(Boolean))
const missing = [...design].filter(t => !have.has(t))
const pct = design.size ? Math.round((1 - missing.length / design.size) * 100) : 0
console.log('Token class desain :', design.size)
console.log('Ada di kode Vue    :', design.size - missing.length, '(' + pct + '%)')
console.log('Tidak ditemukan    :', missing.length)
if (missing.length) console.log(missing.join('\n'))
