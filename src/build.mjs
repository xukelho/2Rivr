import { build } from 'esbuild'
import { cp, mkdir, readFile, writeFile } from 'node:fs/promises'

// GitHub Pages serves the root of main under /2Rivr/. Keep URLs relative
// so the same files work on a custom domain and on local preview servers.
await build({
  entryPoints: ['src/valley.js'],
  outfile: 'valley/scene.js',
  bundle: true,
  format: 'iife',
  minify: true,
})

const valley = await readFile('valley/index.html', 'utf8')
const home = valley
  .replaceAll('../assets/', 'assets/')
  .replace('href="valley.css"', 'href="valley/valley.css"')
  .replace('src="tour.js"', 'src="valley/tour.js"')
  .replace('src="scene.js"', 'src="valley/scene.js"')
await writeFile('index.html', home)

const redirects = {
  en: './?lang=en',
  contactos: './#contact',
  blog: './',
  sobre: './',
  servicos: './',
  portefolio: './',
  'solucoes-informaticas': './',
  'marketing-digital': './',
}
const files = ['index.html', 'assets', 'valley', '.nojekyll']
for (const [name, url] of Object.entries(redirects)) {
  const file = name + '.html'
  await writeFile(file, `<!doctype html>
<html lang="${name === 'en' ? 'en' : 'pt-PT'}">
<meta charset="utf-8">
<title>2Rivr</title>
<meta http-equiv="refresh" content="0;url=${url}">
<a href="${url}">2Rivr</a>
</html>
`)
  files.push(file)
}
const output = process.argv.includes('--offline') ? ['dist', 'offline'] : ['dist']
for (const dir of output) {
  await mkdir(dir, {recursive:true})
  for (const file of files) await cp(file, dir + '/' + file, {recursive:true})
}
