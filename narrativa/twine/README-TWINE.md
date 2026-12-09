# Narrativa Twine — Academic Integrity: The AI Dilemma

Este projeto inclui a narrativa ramificada em formato Twee 3, preparada para **Twine + SugarCube 2**.

## Importar no Twine
1. Abrir o Twine (aplicação ou https://twinery.org/).
2. Criar uma história nova ou escolher **Import From File**.
3. Selecionar `academic-integrity.twee`.
4. Confirmar que o formato da história é **SugarCube 2** (a versão indicada no StoryData é 2.37.3).
5. Abrir a história no mapa para visualizar os nós e as ligações.
6. Usar **Test** para percorrer os ramos e **Publish to File** para exportar HTML.

## Conteúdo
- Prólogo e quatro capítulos: A Pressa, A Alucinação, O Plágio Disfarçado e A Opacidade.
- Decisões com consequências imediatas nas variáveis XP, Integridade, Tempo, Reputação e influência do boss.
- Consequências narrativas que regressam em capítulos posteriores.
- Diálogos com Miguel e Professora Helena.
- Opção «D — Nenhuma destas opções» nos quatro dilemas principais.
- Quatro finais condicionados pelo percurso do jogador (incluindo o final alternativo «Segunda Oportunidade»).
- Recomeço para explorar caminhos alternativos.

## Integração com Vue
O `.twee` é a fonte narrativa editável no Twine. O protótipo Vue utiliza `src/data/story.json` (a versão Twine é mais longa em prosa; o JSON é a versão jogável e a fonte de verdade para a app); importar ou editar o `.twee` não atualiza automaticamente esse JSON. Para utilizar a narrativa Twine dentro da aplicação Vue, exportar a história como HTML e fazer uma etapa de integração/conversão, ou manter um processo de sincronização entre os nós do Twine e o modelo JSON consumido pelo Vue.
