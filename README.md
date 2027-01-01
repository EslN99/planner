# Daily Planner

Planner em português, com capa em tela cheia, painel do dia, agenda, hábitos, diário, metas, finanças e bem estar.
Feito em HTML, CSS e JavaScript puros. Não precisa de build.

## Rodar no computador

```bash
python3 -m http.server 8000
```

Depois, abra `http://localhost:8000`.

## Publicar no GitHub Pages

1. Abra **Settings > Pages**.
2. Em **Source**, escolha **Deploy from a branch**.
3. Escolha `main` e a pasta `/ (root)`. Salve.

O endereço será `https://esln99.github.io/planner/`.

## Arquivos

| Arquivo | O que tem |
| --- | --- |
| `index.html` | Estrutura da página |
| `estilo.css` | Base visual, temas claro e escuro |
| `painel.css` | Visual do Daily Planner: capa, menu, faixas e tela Hoje |
| `painel.js` | Capa, menu, tela Hoje, diário, metas, revisão, alimentação, autocuidado e leitura |
| `google.js` | Google Agenda direto no site. Precisa do ID do cliente em `G_ID` |
| `letras.js` | Letras da capa em vetor |
| `fontes/` | Fontes dos títulos e licenças |
| `fotos/` | Fotos das faixas e textura de couro |
| `dados.js` | Paletas, áreas, rituais prontos e ilustrações |
| `vida.js` | Gráficos, movimento e ideias do dia |
| `planner.js` | Agenda, tarefas, mercado e leitura de frases |
| `gestao.js` | Finanças, saúde, casa, estudos e listas |
| `ciclo.js` | Registro e previsões do ciclo |
| `canvas.js` | Mural livre e exportação em PNG e PDF |
| `resumo.js` | Resumo do dia e imagem para o Instagram |
| `crescer.js` | Rituais por fase, Google Agenda e retrospectiva |
| `mais.js`, `mais.css` | Humor, vida com Deus, macros, cartões, dívidas e análise |
| `versiculos.js` | Bíblia Livre, CC BY 3.0 BR |
| `taco.json` | Tabela TACO (NEPA, Unicamp) |
| `lib/` | ZXing, leitor de código de barras |
| `app.js` | Estado, telas, salvamento e ações |
| `supabase/migrations` | Tabelas do Planner com RLS, ainda sem uso no app |

## Limites desta versão

- Os dados ficam só no navegador de quem usa. Não há login nem sincronização.
- A leitura de frases usa regras simples. A IA e o ditado só funcionam dentro do Claude.
- Lembretes aparecem apenas com o app aberto.
- As previsões do ciclo são estimativas e não servem como método contraceptivo.
