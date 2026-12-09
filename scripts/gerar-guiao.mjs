// Gera a documentação narrativa a partir do story.json (fonte única de verdade):
//   documentacao/04-guiao-narrativo.md
//   documentacao/05-insignias-desafios-e-finais.md
// Correr com: npm run guiao
import { readFileSync, writeFileSync } from 'node:fs'

const s = JSON.parse(readFileSync('src/data/story.json', 'utf8'))
const NOMES = { integridade: 'Integridade', tempo: 'Tempo', reputacao: 'Reputação', xp: 'XP', boss: 'Influência do boss' }
const fx = (e = {}) => {
  const out = Object.entries(e)
    .filter(([k]) => NOMES[k])
    .map(([k, v]) => `${NOMES[k]} ${v > 0 ? '+' : ''}${v}`)
  if (e.badge) out.push(`🏅 ${s.insignias[e.badge].nome}`)
  if (e.set) out.push(`marca: ${Object.keys(e.set).join(', ')}`)
  if (e.count) out.push(`contador: ${[].concat(e.count).join(', ')}`)
  return out.join(' · ')
}
const dest = (n) => (Array.isArray(n) ? n.map((r) => (r.if ? `${r.to} (se ${r.if})` : r.to)).join(' / ') : n)
const aviso = '> ⚠️ Ficheiro gerado automaticamente a partir de `src/data/story.json` com `npm run guiao`. Não editar à mão — edita o JSON e volta a gerar.\n'

// ---------- 04 · Guião narrativo ----------
let g = `# 04 · Guião narrativo completo\n\n${aviso}\n`
g += `## Introdução\n\n${s.intro}\n\n**Narrador (abertura):** _${s.narradorIntro}_\n\n`
g += `## Onboarding\n\n${s.onboarding.map((o, i) => `${i + 1}. **${o.titulo}** — ${o.texto}`).join('\n')}\n\n`
let cap = 0
for (const [id, no] of Object.entries(s.nodes)) {
  if (no.cap !== cap) {
    cap = no.cap
    const d = s.desafios[cap - 1]
    g += `---\n\n## Capítulo ${cap} — ${s.capitulos[cap - 1]} (${d.local})\n\n`
    g += `- **Objetivo do desafio:** ${d.objetivo}\n- **Desbloqueio:** ${d.desbloqueio}\n- **Condição de vitória:** ${d.vitoria}\n- **Recompensa:** ${d.recompensa}\n\n`
  }
  g += `### ${id} · ${no.title}${no.capStart ? ' _(início do capítulo)_' : ''}${no.capEnd ? ' _(fim do capítulo)_' : ''}\n\n`
  g += `**Narrador:** _${no.narracao}_\n\n**Situação:** ${no.text}\n\n`
  g += `| Opção | Texto do botão | Próximo nó | Efeitos | Feedback / consequência |\n|---|---|---|---|---|\n`
  no.choices.forEach((c, i) => {
    const l = c.recusa ? '∅ (recusa)' : String.fromCharCode(65 + i)
    g += `| ${l} | ${c.label} | ${dest(c.next)} | ${fx(c.effects)} | ${c.why} |\n`
  })
  g += '\n'
}
g += `---\n\n## Mensagens de motivação\n\n`
for (const [k, v] of Object.entries(s.motivacao)) g += `- **${k}:** ${[].concat(v).map((t) => `«${t}»`).join(' / ')}\n`
writeFileSync('documentacao/04-guiao-narrativo.md', g)

// ---------- 05 · Insígnias, desafios e finais ----------
let b = `# 05 · Insígnias, desafios e finais\n\n${aviso}\n`
b += `## Insígnias (${Object.keys(s.insignias).length})\n\n| Insígnia | Ícone | Critério de desbloqueio | Texto descritivo (conquista) | Regra no código |\n|---|---|---|---|---|\n`
for (const [id, i] of Object.entries(s.insignias)) {
  b += `| **${i.nome}** (\`${id}\`) | ${i.icone} · ${i.cor} | ${i.criterio} | ${i.descricao} | \`${JSON.stringify(i.regra)}\` |\n`
}
b += `\n## Desafios por capítulo\n\n| Cap. | Boss | Local | Objetivo | Critério de desbloqueio | Vitória | Recompensa |\n|---|---|---|---|---|---|---|\n`
for (const d of s.desafios) b += `| ${d.cap} | ${d.boss} | ${d.local} | ${d.objetivo} | ${d.desbloqueio} | ${d.vitoria} | ${d.recompensa} |\n`
b += `\n## Patentes (níveis)\n\n| Patente | XP mínimo | Descrição |\n|---|---|---|\n`
for (const p of s.patentes) b += `| ${p.nome} | ${p.xp} | ${p.descricao} |\n`
b += `\n## Finais\n\nAvaliados por esta ordem no fim do Capítulo 4 (o primeiro que se verificar é o final do jogador):\n\n`
Object.entries(s.finais).forEach(([nome, f], i) => {
  b += `### ${i + 1}. ${nome} — _${f.tipo}_\n\n- **Condição:** ${f.condicao}\n- **Texto:** ${f.texto}\n- **Epílogo do narrador:** _${f.epilogo}_\n- **Mensagem de motivação:** ${f.motivacao}\n\n`
})
writeFileSync('documentacao/05-insignias-desafios-e-finais.md', b)
console.log('✓ Gerados: documentacao/04-guiao-narrativo.md e documentacao/05-insignias-desafios-e-finais.md')
