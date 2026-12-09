# Como contribuir (equipa)

1. Atualiza o `dev`: `git checkout dev && git pull`
2. Cria um ramo: `git checkout -b feature/<o-teu-nome>-<tema>`
3. Trabalha e faz commits pequenos (`feat:`, `fix:`, `story:`, `style:`, `docs:`, `chore:`).
4. Antes de enviar:
   ```bash
   npm run build                       # tem de compilar sem erros
   node scripts/validar-story.mjs      # se mexeste no story.json
   npm run guiao                       # se mexeste no story.json (atualiza a documentação narrativa)
   ```
5. `git push -u origin feature/...` e abre um **Pull Request para `dev`**. Pede revisão a um colega.
6. Quando o `dev` estiver estável, um elemento abre o PR `dev → main`. O deploy para o GitHub Pages é automático.

**Não editar à mão:** `docs/` (é gerado pelo build), `documentacao/04-guiao-narrativo.md` e `documentacao/05-insignias-desafios-e-finais.md` (são gerados a partir do `story.json`).

Mais detalhes em [documentacao/09-github-e-pages.md](documentacao/09-github-e-pages.md).
