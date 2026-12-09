// Valida a coerência do story.json: destinos existentes, insígnias definidas e nós alcançáveis.
import { readFileSync } from 'node:fs'

const story = JSON.parse(readFileSync('src/data/story.json', 'utf8'))
const erros = []
const ids = new Set(Object.keys(story.nodes))
const alcancados = new Set(['N01'])
const destinos = (next) => (Array.isArray(next) ? next.map((r) => r.to) : [next])

for (const [id, no] of Object.entries(story.nodes)) {
  if (!no.choices?.length) erros.push(`${id}: sem escolhas`)
  if (!no.choices.some((c) => c.recusa)) erros.push(`${id}: falta a opção «Nenhuma destas opções»`)
  for (const c of no.choices) {
    for (const d of destinos(c.next)) {
      if (d !== 'FIM' && !ids.has(d)) erros.push(`${id}: destino inexistente ${d}`)
      alcancados.add(d)
    }
    const b = c.effects?.badge
    if (b && !story.insignias[b]) erros.push(`${id}: insígnia inexistente ${b}`)
  }
}
for (const id of ids) if (!alcancados.has(id)) erros.push(`${id}: nó inalcançável`)
for (const [id, b] of Object.entries(story.insignias)) {
  for (const k of ['nome', 'descricao', 'criterio', 'icone']) if (!b[k]) erros.push(`insígnia ${id}: falta ${k}`)
}

if (erros.length) {
  console.error('✗ story.json com problemas:\n- ' + erros.join('\n- '))
  process.exit(1)
}
console.log(`✓ story.json válido: ${ids.size} nós, ${Object.keys(story.insignias).length} insígnias, ${Object.keys(story.finais).length} finais.`)
