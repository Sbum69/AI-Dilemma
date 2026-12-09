# 09 · GitHub, equipa e GitHub Pages

## Estrutura do repositório

```
AI-Dilemma/
├─ .github/workflows/
│  ├─ deploy.yml        # push para main → compila e atualiza docs/ (GitHub Pages)
│  └─ ci.yml            # push para dev/feature/* e pull requests → build + validação do story.json
├─ docs/                # ⚙️ GERADO — site publicado no GitHub Pages (não editar à mão)
│  ├─ index.html        #    página de apresentação do projeto
│  └─ jogo/             #    protótipo compilado (Vite)
├─ documentacao/        # 📚 documentação do projeto (identidade, wireframes, guiões, playtesting…)
├─ narrativa/twine/     # 🌿 versão Twine (SugarCube 2) da narrativa
├─ pagina-projeto/      # código-fonte da página de apresentação (copiado para docs/)
├─ public/              # ficheiros estáticos do jogo (favicon)
├─ scripts/             # build-pages, gerar-guiao, validar-story
├─ src/
│  ├─ assets/art/       # ilustrações
│  ├─ components/       # StatBars, Portrait, BadgeIcon, Relatorio, Modal
│  ├─ data/story.json   # 📖 toda a narrativa (nós, escolhas, efeitos, insígnias, finais)
│  ├─ stores/game.js    # 🧠 estado global (Pinia): métricas, insígnias, relatório, finais
│  ├─ App.vue           # ecrãs: capa, onboarding, cena, modais, final
│  └─ style.css         # identidade visual (tokens CSS)
├─ CONTRIBUTING.md      # regras de branches, commits e pull requests
├─ USO-DE-IA.md         # declaração do uso de IA
└─ README.md
```

## Ramos (branches)

| Ramo | Para quê | Regras |
|---|---|---|
| `main` | Versão estável e publicada (GitHub Pages) | Só recebe *merge* de `dev` através de pull request, com 1 aprovação. Sem *pushes* diretos. |
| `dev` | Integração do trabalho da equipa | Recebe PRs dos ramos de funcionalidade. O build tem de passar (CI). |
| `feature/<membro>-<tema>` | Uma funcionalidade por ramo | Ex.: `feature/ana-relatorio`, `feature/rui-story-cap3` |
| `fix/<tema>` | Correções | Ex.: `fix/modal-telemovel` |
| `docs/<tema>` | Só documentação | Ex.: `docs/playtesting-resultados` |

Fluxo: `feature/*` → PR para `dev` → testar → PR de `dev` para `main` → deploy automático.

## Passos manuais (dono do repositório)

Estes passos têm de ser feitos na interface do GitHub pelo dono do repositório (`Sbum69`):

1. **Adicionar os 4 membros:** *Settings → Collaborators → Add people* (username de cada elemento, com a função **Write**).
2. **Proteger `main` e `dev` (regras já preparadas):** *Settings → Rules → Rulesets → New ruleset → **Import a ruleset*** e importar:
   - `.github/rulesets/proteger-main.json` — PR obrigatório com 1 aprovação, check `build` obrigatório, sem *force push* nem eliminação. **Exceções (bypass):** administradores e a app **GitHub Actions**, para que o deploy automático consiga atualizar `docs/`.
   - `.github/rulesets/proteger-dev.json` — PR obrigatório (sem aprovação mínima), check `build` obrigatório, sem *force push* nem eliminação.
3. Se o import não estiver disponível, criar as mesmas regras à mão em *Settings → Rules → Rulesets* (não usar a «branch protection» clássica em `main`: essa bloquearia o push do workflow de deploy).
4. **Confirmar o Pages:** *Settings → Pages → Source: Deploy from a branch → `main` / `/docs`*. Esta já é a configuração atual.
5. **Permissões do workflow:** *Settings → Actions → General → Workflow permissions → Read and write*, para que o `deploy.yml` consiga atualizar `docs/`.

## GitHub Pages

- **Página do projeto:** https://sbum69.github.io/AI-Dilemma/
- **Protótipo jogável:** https://sbum69.github.io/AI-Dilemma/jogo/
- O `vite.config.js` usa `base: './'` (caminhos relativos), por isso o jogo funciona em qualquer subpasta, sem erros de rotas. A app não usa o *router*, logo não há rotas que deem 404 ao recarregar.
- O `docs/.nojekyll` impede o GitHub de processar o site com Jekyll.

### Publicar uma nova versão

Automático: basta fazer *merge* para `main`. Manualmente:

```bash
npm run build:pages   # compila o jogo para docs/jogo e copia a página de apresentação
git add docs && git commit -m "Pages: atualizar build" && git push
```

### Alternativa: publicar com GitHub Actions

Se preferirem o modo «GitHub Actions» do Pages (*Settings → Pages → Source: GitHub Actions*), troquem o passo «Guardar docs/» do `deploy.yml` por `actions/upload-pages-artifact` (com `path: docs`) + `actions/deploy-pages`.

## Convenção de commits

Mensagens em português, no imperativo, com prefixo:

`feat:` nova funcionalidade · `fix:` correção · `story:` narrativa/JSON · `style:` CSS/UI · `docs:` documentação · `chore:` configuração.

Exemplo: `story: acrescentar opção de recusa ao N05`.
