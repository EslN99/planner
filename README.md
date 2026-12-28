# Meu Diário

Planner e diário de hábitos em português, com capa de livro, mural livre, finanças e acompanhamento do ciclo.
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
| `estilo.css` | Visual, temas claro e escuro |
| `dados.js` | Paletas, áreas, rituais prontos e ilustrações |
| `vida.js` | Gráficos, movimento e ideias do dia |
| `planner.js` | Agenda, tarefas, mercado e leitura de frases |
| `gestao.js` | Finanças, saúde, casa, estudos e listas |
| `ciclo.js` | Registro e previsões do ciclo |
| `movimento.js` | Animações do ciclo |
| `canvas.js` | Mural livre e exportação em PNG e PDF |
| `resumo.js` | Resumo do dia e imagem para o Instagram |
| `crescer.js` | Rituais por fase, Google Agenda e retrospectiva |
| `app.js` | Estado, telas, salvamento e ações |
| `supabase/migrations` | Tabelas do Planner com RLS, ainda sem uso no app |

## Limites desta versão

- Os dados ficam só no navegador de quem usa. Não há login nem sincronização.
- A leitura de frases usa regras simples. A IA e o ditado só funcionam dentro do Claude.
- Lembretes aparecem apenas com o app aberto.
- As previsões do ciclo são estimativas e não servem como método contraceptivo.
