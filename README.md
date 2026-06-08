# Mentes Conectadas — Site do livro (IA e neurodesenvolvimento infantil)

Site institucional + gincana interativa para um livro sobre inteligência artificial
e o desenvolvimento cognitivo das crianças. Tema visual: **blackberry velvet**
(plum/berry escuro, aveludado).

## Como rodar

Não precisa de build nem servidor. Basta abrir **`index.html`** no navegador.

Opcional (servidor local, recomendado para o ranking funcionar bem):

```powershell
# Python
python -m http.server 8000
# depois acesse http://localhost:8000
```

## Páginas

| Arquivo | Página |
|---|---|
| `index.html` | Home / Landing page |
| `sobre-livro.html` | Sobre o Livro (sinopse, temas, autora) |
| `quiz.html` | Gincana — início → pergunta → resultado (8 questões, timer, medalhas) |
| `ranking.html` | Ranking da gincana (leaderboard) |
| `artigos.html` | Artigos científicos |
| `blog.html` | Blog / novidades + newsletter |
| `depoimentos.html` | Depoimentos |
| `faq.html` | Perguntas frequentes (acordeão) |
| `imprensa.html` | Mídia / kit de imprensa |
| `onde-comprar.html` | Onde comprar (livrarias, formatos, ISBN) |
| `contato.html` | Formulário de contato (LGPD) |
| `privacidade.html` | Política de privacidade |

## Estrutura

```
css/styles.css   → design system (tema blackberry velvet, todos os componentes)
js/layout.js     → header + footer compartilhados (injetados em cada página) + scroll reveal
js/quiz.js       → lógica da gincana, timer, feedback e ranking (localStorage)
```

## Observações

- **Gincana / ranking:** as pontuações são salvas no `localStorage` do navegador
  (sem backend). O `ranking.html` combina dados de exemplo com suas pontuações.
- **Formulários** (contato, newsletter): demonstrativos — exibem confirmação,
  mas não enviam dados a um servidor. Para produção, conectar a um endpoint/serviço.
- **Conteúdo** (título "Mentes Conectadas", autora "Dra. Helena Vasconcelos", ISBN,
  preços, links de livrarias) é fictício/placeholder — substitua pelos dados reais.
- Fontes via Google Fonts (Sora + Inter), com fallback de sistema caso esteja offline.
