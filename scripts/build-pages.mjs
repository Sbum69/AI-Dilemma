// Copia a página de apresentação (pagina-projeto/) para docs/, ao lado do jogo (docs/jogo/).
// O GitHub Pages serve a pasta docs/ do ramo main.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs'

if (!existsSync('docs/jogo/index.html')) {
  console.error('Falta docs/jogo/ — corre primeiro "vite build".')
  process.exit(1)
}
mkdirSync('docs', { recursive: true })
cpSync('pagina-projeto', 'docs', { recursive: true })
writeFileSync('docs/.nojekyll', '') // evita o processamento Jekyll (pastas com _ e assets)
console.log('✓ docs/ pronto: página de apresentação + jogo em docs/jogo/')
